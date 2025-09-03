import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, TextInput, Modal } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { usePromptHistory } from '../contexts/PromptHistoryContext';
import { MusicPromptData } from '../types';
import IconFallback from './IconFallback';

interface GeneratedPromptProps {
  prompt: string;
  formData?: MusicPromptData;
  onCopy?: () => void;
}

export default function GeneratedPrompt({ prompt, formData, onCopy }: GeneratedPromptProps) {
  const { savePrompt } = usePromptHistory();
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(prompt);
      if (onCopy) {
        onCopy();
      } else {
        Alert.alert('Copied!', 'Prompt copied to clipboard');
      }
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      Alert.alert('Error', 'Failed to copy to clipboard');
    }
  };

  const handleSave = () => {
    if (!formData) {
      Alert.alert('Error', 'No form data available to save');
      return;
    }
    setShowSaveModal(true);
  };

  const confirmSave = async () => {
    console.log('🔄 confirmSave called with name:', saveName.trim());
    
    if (!saveName.trim()) {
      console.log('❌ No name provided');
      Alert.alert('Name Required', 'Please enter a name for your prompt.');
      return;
    }

    if (!formData) {
      console.log('❌ No formData available');
      Alert.alert('Error', 'No form data available to save');
      return;
    }

    console.log('🔄 About to save prompt with:', {
      name: saveName.trim(),
      hasFormData: !!formData,
      hasPrompt: !!prompt,
      promptLength: prompt.length
    });

    setIsSaving(true);
    try {
      console.log('🔄 Calling savePrompt...');
      await savePrompt(saveName.trim(), formData, prompt);
      console.log('✅ Save completed successfully');
      Alert.alert('Success', 'Prompt saved to history!');
      setSaveName('');
      setShowSaveModal(false);
    } catch (error) {
      console.error('❌ Error saving prompt:', error);
      Alert.alert('Error', `Failed to save prompt: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Generated Prompt</Text>
      <View style={styles.promptContainer}>
        <Text style={styles.promptText}>{prompt}</Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.copyButton} onPress={handleCopy}>
          <View style={styles.buttonContent}>
            <IconFallback name="content-copy" size={16} color="#ffffff" />
            <Text style={styles.buttonText}>Copy</Text>
          </View>
        </TouchableOpacity>
        
        {formData && (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <View style={styles.buttonContent}>
              <IconFallback name="save" size={16} color="#ffffff" />
              <Text style={styles.buttonText}>Save</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* Save Modal */}
      <Modal
        visible={showSaveModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSaveModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Save Prompt</Text>
            <Text style={styles.modalSubtitle}>Give your prompt a memorable name</Text>
            
            <TextInput
              style={styles.modalInput}
              placeholder="Enter prompt name..."
              placeholderTextColor="#888"
              value={saveName}
              onChangeText={setSaveName}
              autoFocus
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setShowSaveModal(false);
                  setSaveName('');
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton, isSaving && styles.disabledButton]}
                onPress={confirmSave}
                disabled={isSaving}
              >
                <Text style={styles.confirmButtonText}>
                  {isSaving ? 'Saving...' : 'Save'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    marginTop: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
    textAlign: 'center',
  },
  promptContainer: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#444444',
    marginBottom: 15,
  },
  promptText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  copyButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 24,
  },
  modalInput: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#666666',
  },
  confirmButton: {
    backgroundColor: '#2196F3',
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.6,
  },
});

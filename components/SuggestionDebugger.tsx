import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MusicPromptData } from '../types';

interface SuggestionDebuggerProps {
  formData: MusicPromptData;
  onApplySuggestion: (field: keyof MusicPromptData, value: any) => void;
}

export default function SuggestionDebugger({ formData, onApplySuggestion }: SuggestionDebuggerProps) {
  const testMoodSuggestion = () => {
    console.log('🔍 Current mood:', formData.mood);
    console.log('🔍 Adding "Energetic" to mood...');
    
    const currentMoods = formData.mood;
    if (!currentMoods.includes('Energetic')) {
      const newMoods = [...currentMoods, 'Energetic'];
      console.log('🔍 New moods will be:', newMoods);
      onApplySuggestion('mood', newMoods);
    } else {
      console.log('🔍 Energetic already exists');
    }
  };

  const testTempoSuggestion = () => {
    console.log('🔍 Current tempo:', formData.tempo_bpm);
    console.log('🔍 Setting tempo to "128 BPM"...');
    onApplySuggestion('tempo_bpm', '128 BPM');
  };

  const testKeySuggestion = () => {
    console.log('🔍 Current key_scale:', formData.key_scale);
    console.log('🔍 Setting key to "D minor"...');
    onApplySuggestion('key_scale', 'D minor');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Debug Suggestions</Text>
      
      <View style={styles.debugInfo}>
        <Text style={styles.debugText}>Current mood: {JSON.stringify(formData.mood)}</Text>
        <Text style={styles.debugText}>Current tempo: {formData.tempo_bpm || 'empty'}</Text>
        <Text style={styles.debugText}>Current key: {formData.key_scale || 'empty'}</Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={testMoodSuggestion}>
          <Text style={styles.buttonText}>Test Mood: Add &quot;Energetic&quot;</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={testTempoSuggestion}>
          <Text style={styles.buttonText}>Test Tempo: Set &quot;128 BPM&quot;</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={testKeySuggestion}>
          <Text style={styles.buttonText}>Test Key: Set &quot;D minor&quot;</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FF5722',
  },
  title: {
    color: '#FF5722',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  debugInfo: {
    backgroundColor: '#1a1a1a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  debugText: {
    color: '#cccccc',
    fontSize: 12,
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  buttons: {
    flexDirection: 'column',
    gap: 8,
  },
  button: {
    backgroundColor: '#FF5722',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
});

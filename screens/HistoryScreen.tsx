import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Alert,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePromptHistory } from '../contexts/PromptHistoryContext';
import { useTheme } from '../utils/theme';
import { useBasic } from '@basictech/expo';
import IconFallback from '../components/IconFallback';
import PromptModal from '../components/PromptModal';
import * as Clipboard from 'expo-clipboard';

interface HistoryScreenProps {
  onNavigateToPrompt?: () => void;
}

export default function HistoryScreen({ onNavigateToPrompt }: HistoryScreenProps) {
  const { colors } = useTheme();
  const { prompts, deletePrompt, isLoading, loadPrompts } = usePromptHistory();
  const { user, db } = useBasic();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<any>(null);
  const styles = createStyles(colors);

  // Debug logging
  console.log('🔍 HistoryScreen render:', {
    promptsLength: prompts.length,
    isLoading,
    promptsData: prompts.map(p => ({ id: p.id, name: p.name }))
  });

  console.log('🔍 Prompts array details:', {
    prompts: prompts.slice(0, 2), // Show first 2 prompts to avoid too much logging
    promptsType: typeof prompts,
    isArray: Array.isArray(prompts)
  });

  const handleRefresh = async () => {
    console.log('🔄 Manual refresh triggered');
    try {
      await loadPrompts();
      console.log('✅ Manual refresh completed');
    } catch (error) {
      console.error('❌ Manual refresh failed:', error);
    }
  };

  const handleDeletePrompt = (promptId: string, promptName: string) => {
    Alert.alert(
      'Delete Prompt',
      `Are you sure you want to delete "${promptName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deletePrompt(promptId)
        }
      ]
    );
  };

  const handleCopyPrompt = async (prompt: string) => {
    try {
      await Clipboard.setStringAsync(prompt);
      Alert.alert('Copied!', 'Prompt copied to clipboard');
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      Alert.alert('Error', 'Failed to copy prompt');
    }
  };

  const handleViewPrompt = (prompt: any) => {
    console.log('View prompt pressed for:', prompt.name);
    console.log('Prompt data:', prompt);
    
    // Make sure we have the prompt data
    if (!prompt || !prompt.generatedPrompt) {
      Alert.alert('Error', 'No prompt data available');
      return;
    }
    
    // Use custom modal instead of Alert
    setSelectedPrompt(prompt);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedPrompt(null);
  };

  const handleCopyFromModal = async () => {
    if (selectedPrompt?.generatedPrompt) {
      await handleCopyPrompt(selectedPrompt.generatedPrompt);
      handleCloseModal();
    }
  };

  const renderPrompt = ({ item, index }: { item: any; index: number }) => {
    // Add safety check
    if (!item) {
      console.log('⚠️ Rendering null/undefined item at index:', index);
      return (
        <View style={{ padding: 20, backgroundColor: 'red' }}>
          <Text style={{ color: 'white' }}>NULL ITEM at index {index}</Text>
        </View>
      );
    }
    
    console.log('🔍 Rendering prompt item:', { index, id: item.id, name: item.name });
    
    return (
      <View style={[styles.promptCard, { borderWidth: 2, borderColor: 'green' }]}>
        <Text style={{ color: 'green', fontWeight: 'bold' }}>RENDER TEST {index}</Text>
        <View style={styles.promptHeader}>
          <View style={styles.promptInfo}>
            <Text style={styles.promptName}>{item.name || 'Untitled'}</Text>
            <Text style={styles.promptDate}>
              {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'No date'}
            </Text>
          </View>
          <View style={styles.promptActions}>
            <TouchableOpacity
              style={[styles.actionButton, styles.viewButton]}
              onPress={() => {
                console.log('Eye button pressed for:', item.name);
                console.log('Item data:', item);
                handleViewPrompt(item);
              }}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <IconFallback name="eye" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleCopyPrompt(item.generatedPrompt)}
              activeOpacity={0.7}
            >
              <IconFallback name="copy" size={20} color={colors.success} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleDeletePrompt(item.id, item.name)}
              activeOpacity={0.7}
            >
              <IconFallback name="delete" size={20} color={colors.error} />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Preview of key settings */}
        <View style={styles.promptPreview}>
          {item.formData?.subject && (
            <Text style={styles.previewText} numberOfLines={1}>
              Subject: {item.formData.subject}
            </Text>
          )}
          {item.formData?.genres_primary && item.formData.genres_primary.length > 0 && (
            <Text style={styles.previewText} numberOfLines={1}>
              Genres: {item.formData.genres_primary.join(', ')}
            </Text>
          )}
          {item.formData?.tempo_bpm && (
            <Text style={styles.previewText}>
              Tempo: {item.formData.tempo_bpm}
            </Text>
          )}
          {item.formData?.energy && (
            <Text style={styles.previewText}>
              Energy: {item.formData.energy}
            </Text>
          )}
        </View>

        {/* Generated prompt preview */}
        <View style={styles.generatedPreview}>
          <Text style={styles.generatedLabel}>Generated Prompt:</Text>
          <Text style={styles.generatedText} numberOfLines={3}>
            {item.generatedPrompt || 'No prompt generated'}
          </Text>
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading your prompts...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Back to Prompter Button */}
      {onNavigateToPrompt && (
        <TouchableOpacity 
          style={styles.backButton}
          onPress={onNavigateToPrompt}
        >
          <Text style={styles.backButtonText}>← Back to Prompter</Text>
        </TouchableOpacity>
      )}

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <IconFallback name="history" size={24} color={colors.text} />
          <Text style={styles.title}>Prompt History</Text>
        </View>
        <Text style={styles.subtitle}>
          {prompts.length} saved prompt{prompts.length !== 1 ? 's' : ''}
        </Text>
        
        {/* Debug Info */}
        <Text style={{ color: colors.text, fontSize: 12, marginTop: 5 }}>
          Debug: {prompts.length} prompts in state, isLoading: {isLoading ? 'true' : 'false'}
        </Text>
        
        {/* Debug user info */}
        <Text style={{ color: colors.text, fontSize: 12, marginTop: 5 }}>
          User: {JSON.stringify({ id: user?.id, email: user?.email })}
        </Text>
        
        {/* Debug Raw Prompts */}
        <TouchableOpacity 
          style={styles.refreshButton}
          onPress={async () => {
            if (db) {
              const rawPrompts = await db.from('prompt_history').getAll();
              console.log('🔍 All raw prompts:', rawPrompts?.map(p => ({
                id: p.id,
                name: p.name,
                user_id: p.user_id
              })));
            }
          }}
        >
          <Text style={styles.refreshButtonText}>🔍 Debug Raw Data</Text>
        </TouchableOpacity>
        
        {/* Debug Refresh Button */}
        <TouchableOpacity 
          style={styles.refreshButton}
          onPress={handleRefresh}
        >
          <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* Prompts List */}
      {prompts.length === 0 ? (
        <View style={styles.emptyState}>
          <Image 
            source={require('../assets/images/ff0f3bfe-d5db-43e6-a3d1-2553a8a65707.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.emptyTitle}>No Saved Prompts</Text>
          <Text style={styles.emptySubtitle}>
            Generate prompts in the Prompter tab to see them here
          </Text>
          {onNavigateToPrompt && (
            <TouchableOpacity 
              style={styles.createFirstButton}
              onPress={onNavigateToPrompt}
            >
              <Text style={styles.createFirstButtonText}>Create Your First Prompt</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <FlatList
          data={prompts}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.promptCard, { backgroundColor: colors.card }]}
              onPress={() => setSelectedPrompt(item)}
            >
              <View style={styles.promptHeader}>
                <Text style={[styles.promptTitle, { color: colors.text }]} numberOfLines={1}>
                  {item.name || 'Untitled Prompt'}
                </Text>
                <Text style={[styles.promptDate, { color: colors.text + '80' }]}>
                  {(() => {
                    try {
                      const date = new Date(item.createdAt);
                      // Check if the year is less than 2000, likely a parsing issue
                      if (date.getFullYear() < 2000) {
                        // Try to parse as MM-DD-YY format and assume 20XX
                        const parts = item.createdAt.split('-');
                        if (parts.length === 3) {
                          const [month, day, year] = parts;
                          const fullYear = parseInt(year) < 50 ? `20${year}` : `19${year}`;
                          const correctedDate = new Date(`${month}/${day}/${fullYear}`);
                          return correctedDate.toLocaleDateString();
                        }
                      }
                      return date.toLocaleDateString();
                    } catch (error) {
                      return item.createdAt; // Fallback to raw string
                    }
                  })()}
                </Text>
              </View>
              
              {item.generatedPrompt && (
                <Text 
                  style={[styles.promptPreview, { color: colors.text + 'CC' }]} 
                  numberOfLines={2}
                >
                  {item.generatedPrompt}
                </Text>
              )}
              
              <View style={styles.promptFooter}>
                <Text style={[styles.promptGenre, { color: colors.primary }]}>
                  {item.formData?.genre || 'No Genre'}
                </Text>
                <Text style={[styles.promptMood, { color: colors.text + '80' }]}>
                  {item.formData?.mood || 'No Mood'}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.promptsList}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Custom Prompt Modal */}
      <PromptModal
        visible={modalVisible}
        onClose={handleCloseModal}
        title={selectedPrompt?.name || 'Untitled Prompt'}
        content={selectedPrompt?.generatedPrompt || ''}
        onCopy={handleCopyFromModal}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  clearButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#FF6B6B',
  },
  clearButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  promptsList: {
    padding: 20,
  },
  promptCard: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  promptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  promptTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  promptDate: {
    fontSize: 12,
    fontWeight: '400',
  },
  promptPreview: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  promptFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promptGenre: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  promptMood: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoImage: {
    width: 120,
    height: 120,
    marginBottom: 30,
    opacity: 0.3,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  createFirstButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  createFirstButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  refreshButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginTop: 10,
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

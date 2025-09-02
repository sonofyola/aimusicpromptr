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
        <View style={{ flex: 1 }}>
          {/* Debug: Show raw count and data structure */}
          <Text style={{ color: 'black', padding: 10, textAlign: 'center', backgroundColor: 'yellow' }}>
            📋 Rendering {prompts.length} prompts - Array: {Array.isArray(prompts) ? 'YES' : 'NO'}
          </Text>
          
          {/* Log the actual data structure */}
          {(() => {
            console.log('🔍 Full prompts data structure:');
            prompts.forEach((prompt, index) => {
              console.log(`Prompt ${index}:`, {
                id: prompt?.id,
                name: prompt?.name,
                hasFormData: !!prompt?.formData,
                hasGeneratedPrompt: !!prompt?.generatedPrompt,
                createdAt: prompt?.createdAt,
                keys: Object.keys(prompt || {}),
                isObject: typeof prompt === 'object',
                isNull: prompt === null,
                isUndefined: prompt === undefined
              });
            });
            return null;
          })()}
          
          {/* Test with hardcoded simple data */}
          <Text style={{ color: 'white', padding: 10, textAlign: 'center', backgroundColor: 'red' }}>
            Test with Simple Data:
          </Text>
          <FlatList
            data={[
              { id: '1', name: 'Test 1' },
              { id: '2', name: 'Test 2' },
              { id: '3', name: 'Test 3' }
            ]}
            renderItem={({ item, index }) => {
              console.log('🧪 Simple test renderItem called:', { index, item });
              return (
                <View style={{ 
                  backgroundColor: 'orange', 
                  padding: 15, 
                  margin: 5, 
                  borderRadius: 5
                }}>
                  <Text style={{ color: 'black', fontWeight: 'bold' }}>
                    SIMPLE TEST {index}: {item.name}
                  </Text>
                </View>
              );
            }}
            keyExtractor={(item) => item.id}
            style={{ maxHeight: 200, backgroundColor: 'lightgray' }}
          />
          
          {/* Test with actual prompts data */}
          <Text style={{ color: 'white', padding: 10, textAlign: 'center', backgroundColor: 'purple' }}>
            Test with Actual Prompts:
          </Text>
          <FlatList
            data={prompts}
            renderItem={({ item, index }) => {
              console.log('🎯 Actual prompts renderItem called:', { 
                index, 
                itemType: typeof item,
                itemId: item?.id,
                itemName: item?.name,
                itemKeys: item ? Object.keys(item) : 'no keys'
              });
              return (
                <View style={{ 
                  backgroundColor: 'lightgreen', 
                  padding: 15, 
                  margin: 5, 
                  borderRadius: 5,
                  borderWidth: 2,
                  borderColor: 'green'
                }}>
                  <Text style={{ color: 'black', fontWeight: 'bold' }}>
                    ACTUAL ITEM {index}: {item?.name || 'NO NAME'}
                  </Text>
                  <Text style={{ color: 'black', fontSize: 12 }}>
                    Type: {typeof item} | ID: {item?.id || 'NO ID'}
                  </Text>
                </View>
              );
            }}
            keyExtractor={(item, index) => {
              const key = item?.id || `fallback-${index}`;
              console.log('🔑 Actual prompts keyExtractor:', { index, key, itemType: typeof item });
              return key;
            }}
            style={{ flex: 1, backgroundColor: 'lightblue' }}
          />
        </View>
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
    backgroundColor: colors.background,
  },
  backButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    margin: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  promptsList: {
    flex: 1,
  },
  promptsContent: {
    padding: 20,
    gap: 16,
  },
  promptCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  promptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  promptInfo: {
    flex: 1,
  },
  promptName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  promptDate: {
    fontSize: 12,
    color: colors.textTertiary,
  },
  promptActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 12,
    borderRadius: 6,
    backgroundColor: colors.background,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewButton: {
    backgroundColor: colors.primary + '20',
    borderWidth: 1,
    borderColor: colors.primary + '40',
  },
  promptPreview: {
    gap: 4,
    marginBottom: 12,
  },
  previewText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  generatedPreview: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  generatedLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 6,
  },
  generatedText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  logoImage: {
    width: 120,
    height: 120,
    marginBottom: 20,
    opacity: 0.8,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  createFirstButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  createFirstButtonText: {
    color: '#ffffff',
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

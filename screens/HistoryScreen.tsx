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
  const { db } = useBasic();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<any>(null);
  const styles = createStyles(colors);

  const handleRefresh = async () => {
    try {
      await loadPrompts();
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
    if (!prompt || !prompt.generatedPrompt) {
      Alert.alert('Error', 'No prompt data available');
      return;
    }
    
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
        
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={styles.refreshButton}
            onPress={handleRefresh}
          >
            <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.refreshButton, { backgroundColor: '#FF9800' }]}
            onPress={async () => {
              if (db) {
                const rawPrompts = await db.from('prompt_history').getAll();
                console.log('🔍 All raw prompts in database:', rawPrompts?.length || 0);
                console.log('🔍 Raw prompts data:', rawPrompts?.map(p => ({
                  id: p.id,
                  name: p.name,
                  user_id: p.user_id,
                  created_at: p.created_at
                })));
                Alert.alert('Debug Info', `Found ${rawPrompts?.length || 0} total prompts in database. Check console for details.`);
              }
            }}
          >
            <Text style={styles.refreshButtonText}>🔍 Debug DB</Text>
          </TouchableOpacity>
        </View>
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
              style={[styles.promptCard, { backgroundColor: colors.surface }]}
              onPress={() => handleViewPrompt(item)}
            >
              <View style={styles.promptHeader}>
                <Text style={[styles.promptTitle, { color: colors.text }]} numberOfLines={1}>
                  {item.name || 'Untitled Prompt'}
                </Text>
                <Text style={[styles.promptDate, { color: colors.text + '80' }]}>
                  {new Date(item.createdAt).toLocaleDateString()}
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
                  {item.formData?.genres_primary?.[0] || 'No Genre'}
                </Text>
                <View style={styles.promptActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleCopyPrompt(item.generatedPrompt)}
                    activeOpacity={0.7}
                  >
                    <IconFallback name="copy" size={16} color={colors.success} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleDeletePrompt(item.id, item.name)}
                    activeOpacity={0.7}
                  >
                    <IconFallback name="delete" size={16} color={colors.error} />
                  </TouchableOpacity>
                </View>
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
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: colors.text,
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: colors.primary,
    margin: 10,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text + '80',
    marginBottom: 10,
  },
  refreshButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    flex: 1,
    marginHorizontal: 4,
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  promptsList: {
    padding: 20,
  },
  promptCard: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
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
  promptActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    padding: 8,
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
    color: colors.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.text + '80',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  createFirstButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  createFirstButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

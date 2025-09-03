import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useBasic } from '@basictech/expo';
import FormField from '../components/FormField';
import PickerField from '../components/PickerField';
import MultiSelectField from '../components/MultiSelectField';
import GeneratedPrompt from '../components/GeneratedPrompt';
import TemplatesModal from '../components/TemplatesModal';
import RandomTrackModal from '../components/RandomTrackModal';
import UsageIndicator from '../components/UsageIndicator';
import PromptHistoryModal from '../components/PromptHistoryModal';
import PromptAnalyzer from '../components/PromptAnalyzer';
import SmartSuggestions from '../components/SmartSuggestions';
import SuggestionDebugger from '../components/SuggestionDebugger';
import FeatureGuide from '../components/FeatureGuide';
import { usePromptHistory } from '../contexts/PromptHistoryContext';
import { formatPrompt } from '../utils/promptFormatter';
import { musicData } from '../utils/musicData';
import { PromptTemplate } from '../utils/promptTemplates';
import { RandomTrackData } from '../utils/randomTrackGenerator';
import { MusicPromptData } from '../types';

interface PromptFormScreenProps {
  onNavigateToSubscription?: () => void;
  onNavigateToBlog?: () => void;
  onShowSupport?: () => void;
}

export default function PromptFormScreen({ 
  onNavigateToSubscription, 
  onNavigateToBlog, 
  onShowSupport 
}: PromptFormScreenProps = {}) {
  const { user } = useBasic();
  const { savePrompt } = usePromptHistory();
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  console.log('PromptFormScreen - onNavigateToSubscription:', !!onNavigateToSubscription); // Debug log

  const [formData, setFormData] = useState<MusicPromptData>({
    subject: '',
    genres_primary: [],
    genres_electronic: [],
    mood: [],
    tempo_bpm: '',
    key_scale: '',
    energy: '',
    beat: [],
    bass: [],
    groove_swing: '',
    vocal_gender: '',
    vocal_delivery: '',
    era: '',
    master_notes: '',
    length: '',
    weirdness_level: '',
    general_freeform: ''
  });
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [templatesVisible, setTemplatesVisible] = useState(false);
  const [randomTrackVisible, setRandomTrackVisible] = useState(false);
  const [historyVisible, setHistoryVisible] = useState(false);
  const [guideVisible, setGuideVisible] = useState(false);

  const updateField = (field: keyof MusicPromptData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generatePrompt = async () => {
    setIsGenerating(true);
    try {
      // Check usage limits using local storage to avoid database UUID issues
      if (user) {
        try {
          // Admin emails get unlimited access
          const ADMIN_EMAILS = ['ibeme8@gmail.com', 'drremotework@gmail.com', 'sonofyola@gmail.com'];
          const isAdmin = user.email && ADMIN_EMAILS.includes(user.email);
          
          if (!isAdmin) {
            // Use local storage for usage tracking
            const today = new Date().toDateString();
            const lastUsageDate = await AsyncStorage.getItem('lastUsageDate');
            const storedUsage = await AsyncStorage.getItem('dailyUsage');
            
            let currentUsage = 0;
            if (lastUsageDate === today) {
              currentUsage = parseInt(storedUsage || '0', 10);
            }
            
            const usageLimit = 10; // Free tier limit
            
            if (currentUsage >= usageLimit) {
              Alert.alert(
                'Usage Limit Reached',
                `You've reached your daily limit of ${usageLimit} prompts. Upgrade to Pro for unlimited access!`,
                [
                  { text: 'OK', style: 'cancel' },
                  { 
                    text: 'Upgrade to Pro', 
                    onPress: () => {
                      onNavigateToSubscription?.();
                    }
                  }
                ]
              );
              setIsGenerating(false);
              return;
            }
          }
        } catch (error) {
          console.error('Error checking usage limits:', error);
        }
      }

      const prompt = formatPrompt(formData);
      setGeneratedPrompt(prompt);
      
      // Increment usage count in local storage
      if (user) {
        try {
          const ADMIN_EMAILS = ['ibeme8@gmail.com', 'drremotework@gmail.com', 'sonofyola@gmail.com'];
          const isAdmin = user.email && ADMIN_EMAILS.includes(user.email);
          
          if (!isAdmin) {
            const today = new Date().toDateString();
            const lastUsageDate = await AsyncStorage.getItem('lastUsageDate');
            const storedUsage = await AsyncStorage.getItem('dailyUsage');
            
            let currentUsage = 0;
            if (lastUsageDate === today) {
              currentUsage = parseInt(storedUsage || '0', 10);
            }
            
            await AsyncStorage.setItem('lastUsageDate', today);
            await AsyncStorage.setItem('dailyUsage', (currentUsage + 1).toString());
          }
          
          // Trigger refresh of usage indicator
          setRefreshTrigger(prev => prev + 1);
        } catch (error) {
          console.error('Error updating usage count:', error);
        }
      }
    } catch (error) {
      console.error('Error generating prompt:', error);
      Alert.alert('Error', 'Failed to generate prompt. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSavePrompt = async (name: string) => {
    console.log('🔄 handleSavePrompt called with name:', name);
    console.log('🔄 Current generatedPrompt:', generatedPrompt ? 'exists' : 'missing');
    console.log('🔄 Current formData keys:', Object.keys(formData));

    if (!generatedPrompt) {
      console.log('❌ No generated prompt to save');
      Alert.alert('No Prompt to Save', 'Please generate a prompt first before saving.');
      return;
    }

    try {
      console.log('🔄 Calling savePrompt from context...');
      await savePrompt(name, formData, generatedPrompt);
      console.log('✅ Save completed successfully');
      Alert.alert('Success', 'Prompt saved to history!');
    } catch (error) {
      console.error('❌ Error saving prompt:', error);
      Alert.alert('Error', 'Failed to save prompt. Please try again.');
    }
  };

  const handleLoadPrompt = (loadedFormData: MusicPromptData) => {
    setFormData(loadedFormData);
    setGeneratedPrompt(''); // Clear generated prompt when loading new form data
  };

  const clearForm = () => {
    setFormData({
      subject: '',
      genres_primary: [],
      genres_electronic: [],
      mood: [],
      tempo_bpm: '',
      key_scale: '',
      energy: '',
      beat: [],
      bass: [],
      groove_swing: '',
      vocal_gender: '',
      vocal_delivery: '',
      era: '',
      master_notes: '',
      length: '',
      weirdness_level: '',
      general_freeform: ''
    });
    setGeneratedPrompt('');
  };

  const handleSelectTemplate = (template: PromptTemplate) => {
    // Merge template data with current form data, ensuring proper types
    setFormData(prev => ({
      ...prev,
      ...template.formData
    }));
    setGeneratedPrompt('');
  };

  const handleUseRandomTrack = (trackData: RandomTrackData) => {
    // Map the random track data to the correct format
    setFormData(prev => ({
      ...prev,
      subject: trackData.theme || prev.subject,
      genres_primary: trackData.genre ? [trackData.genre] : prev.genres_primary,
      mood: trackData.mood ? [trackData.mood] : prev.mood,
      tempo_bpm: trackData.tempo || prev.tempo_bpm,
      energy: trackData.energy || prev.energy,
      length: trackData.trackLength || prev.length,
      weirdness_level: trackData.weirdness || prev.weirdness_level,
      vocal_delivery: trackData.vocals || prev.vocal_delivery,
      bass: trackData.bass ? [trackData.bass] : prev.bass,
      general_freeform: prev.general_freeform // Keep existing freeform text
    }));
    setGeneratedPrompt('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Usage Indicator */}
        <UsageIndicator 
          onUpgradePress={onNavigateToSubscription}
          refreshTrigger={refreshTrigger}
        />

        {/* Prompt Analyzer */}
        <PromptAnalyzer 
          formData={formData}
          onSuggestionApply={updateField}
        />

        {/* Debug Component - Remove this after testing */}
        <SuggestionDebugger 
          formData={formData}
          onApplySuggestion={updateField}
        />

        {/* Smart Suggestions */}
        <SmartSuggestions 
          formData={formData}
          onApplySuggestion={updateField}
        />

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setTemplatesVisible(true)}
          >
            <Text style={styles.actionButtonText}>TEMPLATES</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setRandomTrackVisible(true)}
          >
            <Text style={styles.actionButtonText}>RANDOM</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setHistoryVisible(true)}
          >
            <Text style={styles.actionButtonText}>HISTORY</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionButton, styles.newFeatureButton]} 
            onPress={() => setGuideVisible(true)}
          >
            <Text style={styles.actionButtonText}>AI GUIDE</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <FormField
            label="Subject/Theme"
            value={formData.subject}
            onChangeText={(value) => updateField('subject', value)}
            placeholder="e.g., Love song, Road trip, Cyberpunk city"
          />

          <MultiSelectField
            label="Primary Genres"
            selectedValues={formData.genres_primary}
            options={musicData.genres}
            onSelectionChange={(values) => updateField('genres_primary', values)}
            placeholder="Select primary genres"
          />

          <MultiSelectField
            label="Mood"
            selectedValues={formData.mood}
            options={musicData.moods}
            onSelectionChange={(values) => updateField('mood', values)}
            placeholder="Select mood"
          />

          <PickerField
            label="Tempo (BPM)"
            value={formData.tempo_bpm}
            onValueChange={(value) => updateField('tempo_bpm', value)}
            items={musicData.tempos}
            placeholder="Select tempo"
          />

          <PickerField
            label="Key/Scale"
            value={formData.key_scale}
            onValueChange={(value) => updateField('key_scale', value)}
            items={musicData.keyScales}
            placeholder="Select key/scale"
          />

          <PickerField
            label="Energy Level"
            value={formData.energy}
            onValueChange={(value) => updateField('energy', value)}
            items={musicData.energyLevels}
            placeholder="Select energy level"
          />

          <MultiSelectField
            label="Bass Style"
            selectedValues={formData.bass}
            options={musicData.bassStyles}
            onSelectionChange={(values) => updateField('bass', values)}
            placeholder="Select bass style"
          />

          <MultiSelectField
            label="Vocals"
            selectedValues={formData.genres_electronic}
            options={musicData.vocals}
            onSelectionChange={(values) => updateField('genres_electronic', values)}
            placeholder="Select vocal style"
          />

          <PickerField
            label="Track Length"
            value={formData.length}
            onValueChange={(value) => updateField('length', value)}
            items={musicData.trackLengths}
            placeholder="Select track length"
          />

          <PickerField
            label="Weirdness Level"
            value={formData.weirdness_level}
            onValueChange={(value) => updateField('weirdness_level', value)}
            items={musicData.weirdnessLevels}
            placeholder="Select weirdness level"
          />

          <FormField
            label="General/Freeform"
            value={formData.general_freeform}
            onChangeText={(value) => updateField('general_freeform', value)}
            placeholder="Any additional details or creative direction"
            multiline
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.generateButton]} 
            onPress={generatePrompt}
            disabled={isGenerating}
          >
            <Text style={styles.buttonText}>
              {isGenerating ? 'Generating...' : 'Generate Prompt'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.helpButton]} 
            onPress={onShowSupport}
          >
            <Text style={styles.buttonText}>Help</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.clearButton]} 
            onPress={clearForm}
          >
            <Text style={styles.buttonText}>Clear Form</Text>
          </TouchableOpacity>
        </View>

        {generatedPrompt && (
          <GeneratedPrompt 
            prompt={generatedPrompt}
            formData={formData}
            onCopy={() => Alert.alert('Copied!', 'Prompt copied to clipboard')}
          />
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Perfect for Riffusion, Suno, Udio, MusicGen, and other AI music tools
          </Text>
        </View>
      </ScrollView>

      <TemplatesModal
        visible={templatesVisible}
        onClose={() => setTemplatesVisible(false)}
        onSelectTemplate={handleSelectTemplate}
      />

      <RandomTrackModal
        visible={randomTrackVisible}
        onClose={() => setRandomTrackVisible(false)}
        onUseTrack={handleUseRandomTrack}
      />

      <PromptHistoryModal
        visible={historyVisible}
        onClose={() => setHistoryVisible(false)}
        onLoadPrompt={handleLoadPrompt}
        onSaveCurrentPrompt={handleSavePrompt}
        currentFormData={formData}
        currentGeneratedPrompt={generatedPrompt}
      />

      <FeatureGuide
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  scrollView: {
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
    marginTop: 20,
    gap: 15,
  },
  actionButton: {
    backgroundColor: '#333333',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#555555',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  form: {
    padding: 20,
    paddingTop: 0,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  generateButton: {
    backgroundColor: '#4CAF50',
  },
  clearButton: {
    backgroundColor: '#f44336',
  },
  helpButton: {
    backgroundColor: '#4CAF50',
    borderWidth: 1,
    borderColor: '#45a049',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  titleContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
  },
  newFeatureButton: {
    backgroundColor: '#9C27B0',
    borderColor: '#7B1FA2',
  },
});

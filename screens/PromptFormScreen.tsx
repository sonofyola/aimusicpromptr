import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBasic } from '@basictech/expo';
import FormField from '../components/FormField';
import PickerField from '../components/PickerField';
import MultiSelectField from '../components/MultiSelectField';
import GeneratedPrompt from '../components/GeneratedPrompt';
import TemplatesModal from '../components/TemplatesModal';
import RandomTrackModal from '../components/RandomTrackModal';
import UsageIndicator from '../components/UsageIndicator';
import PromptHistoryModal from '../components/PromptHistoryModal';
import { usePromptHistory } from '../contexts/PromptHistoryContext';
import { formatPrompt } from '../utils/promptFormatter';
import { musicData } from '../utils/musicData';
import { PromptTemplate } from '../utils/promptTemplates';
import { RandomTrackData } from '../utils/randomTrackGenerator';
import { MusicPromptData } from '../types';

interface PromptFormScreenProps {
  onNavigateToSubscription?: () => void;
}

export default function PromptFormScreen({ onNavigateToSubscription }: PromptFormScreenProps) {
  const { user, db } = useBasic();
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

  const updateField = (field: keyof MusicPromptData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generatePrompt = async () => {
    setIsGenerating(true);
    try {
      // Check usage limits first
      if (user && db) {
        try {
          let userData = await db.from('users').get(user.email || user.id);
          
          // Create user record if it doesn't exist
          if (!userData) {
            const newUser = {
              id: user.email || user.id,
              email: user.email || user.id,
              name: user.name || '',
              usage_count: 0,
              usage_limit: 10,
              subscription_status: 'free',
              created_at: new Date().toISOString(),
              last_active: new Date().toISOString()
            };
            await db.from('users').add(newUser);
            userData = newUser;
          }
          
          const usageCount = Number(userData.usage_count) || 0;
          const usageLimit = Number(userData.usage_limit) || 10;
          const subscriptionStatus = String(userData.subscription_status) || 'free';
          
          // Check if user has exceeded limit (unless they're pro with unlimited)
          if (subscriptionStatus !== 'pro' && usageLimit !== -1 && usageCount >= usageLimit) {
            Alert.alert(
              'Usage Limit Reached',
              `You've reached your monthly limit of ${usageLimit} prompts. Upgrade to Pro for unlimited access!`,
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
        } catch (error) {
          console.error('Error checking usage limits:', error);
        }
      }

      const prompt = formatPrompt(formData);
      setGeneratedPrompt(prompt);
      
      // Increment usage count if user is signed in
      if (user && db) {
        try {
          const userData = await db.from('users').get(user.email || user.id);
          const currentUsage = Number(userData?.usage_count) || 0;
          await db.from('users').update(user.email || user.id, {
            usage_count: currentUsage + 1,
            last_active: new Date().toISOString()
          });
          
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
    if (!generatedPrompt) {
      Alert.alert('No Prompt to Save', 'Please generate a prompt first before saving.');
      return;
    }

    try {
      await savePrompt(name, formData, generatedPrompt);
      Alert.alert('Success', 'Prompt saved to history!');
    } catch (error) {
      console.error('Error saving prompt:', error);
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
    setFormData(prev => {
      const newData = { ...prev };
      
      // Map template data to the correct structure
      if (template.formData.subject) newData.subject = template.formData.subject;
      if (template.formData.genres_primary) newData.genres_primary = template.formData.genres_primary;
      if (template.formData.genres_electronic) newData.genres_electronic = template.formData.genres_electronic;
      if (template.formData.mood) newData.mood = template.formData.mood;
      if (template.formData.tempo_bpm) newData.tempo_bpm = template.formData.tempo_bpm;
      if (template.formData.key_scale) newData.key_scale = template.formData.key_scale;
      if (template.formData.energy) newData.energy = template.formData.energy;
      if (template.formData.beat) newData.beat = template.formData.beat;
      if (template.formData.bass) newData.bass = template.formData.bass;
      if (template.formData.groove_swing) newData.groove_swing = template.formData.groove_swing;
      if (template.formData.vocal_gender) newData.vocal_gender = template.formData.vocal_gender;
      if (template.formData.vocal_delivery) newData.vocal_delivery = template.formData.vocal_delivery;
      if (template.formData.era) newData.era = template.formData.era;
      if (template.formData.master_notes) newData.master_notes = template.formData.master_notes;
      if (template.formData.length) newData.length = template.formData.length;
      if (template.formData.weirdness_level) newData.weirdness_level = template.formData.weirdness_level;
      if (template.formData.general_freeform) newData.general_freeform = template.formData.general_freeform;
      
      return newData;
    });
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
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>🎵 AI Music Prompter</Text>
          <Text style={styles.subtitle}>Create professional music prompts for AI tools</Text>
        </View>

        {/* Usage Indicator */}
        <UsageIndicator 
          onUpgradePress={onNavigateToSubscription}
          refreshTrigger={refreshTrigger}
        />

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setTemplatesVisible(true)}
          >
            <Text style={styles.actionButtonText}>📋 Templates</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setRandomTrackVisible(true)}
          >
            <Text style={styles.actionButtonText}>🎲 Random</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setHistoryVisible(true)}
          >
            <Text style={styles.actionButtonText}>📝 History</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <FormField
            label="Subject/Theme"
            value={formData.subject}
            onChangeText={(value) => updateField('subject', value)}
            placeholder="e.g., love, adventure, nostalgia..."
            multiline
          />

          <MultiSelectField
            label="Primary Genres"
            selectedValues={formData.genres_primary}
            onSelectionChange={(values) => updateField('genres_primary', values)}
            options={musicData.genres}
            placeholder="Select primary genres..."
          />

          <MultiSelectField
            label="Electronic Genres"
            selectedValues={formData.genres_electronic}
            onSelectionChange={(values) => updateField('genres_electronic', values)}
            options={musicData.genres.filter(genre => 
              genre.toLowerCase().includes('electronic') || 
              genre.toLowerCase().includes('techno') ||
              genre.toLowerCase().includes('house') ||
              genre.toLowerCase().includes('trance') ||
              genre.toLowerCase().includes('dubstep')
            )}
            placeholder="Select electronic genres..."
          />

          <MultiSelectField
            label="Mood"
            selectedValues={formData.mood}
            onSelectionChange={(values) => updateField('mood', values)}
            options={musicData.moods}
            placeholder="Select moods..."
          />

          <FormField
            label="Tempo (BPM)"
            value={formData.tempo_bpm}
            onChangeText={(value) => updateField('tempo_bpm', value)}
            placeholder="e.g., 120, 140, slow, fast..."
          />

          <PickerField
            label="Key/Scale"
            value={formData.key_scale}
            onValueChange={(value) => updateField('key_scale', value)}
            items={['C Major', 'G Major', 'D Major', 'A Major', 'E Major', 'B Major', 'F# Major', 'C# Major', 'F Major', 'Bb Major', 'Eb Major', 'Ab Major', 'Db Major', 'Gb Major', 'Cb Major', 'A Minor', 'E Minor', 'B Minor', 'F# Minor', 'C# Minor', 'G# Minor', 'D# Minor', 'A# Minor', 'D Minor', 'G Minor', 'C Minor', 'F Minor', 'Bb Minor', 'Eb Minor', 'Ab Minor']}
            placeholder="Select key/scale..."
          />

          <PickerField
            label="Energy Level"
            value={formData.energy}
            onValueChange={(value) => updateField('energy', value)}
            items={musicData.energyLevels}
            placeholder="Select energy level..."
          />

          <MultiSelectField
            label="Beat Style"
            selectedValues={formData.beat}
            onSelectionChange={(values) => updateField('beat', values)}
            options={['4/4', '3/4', '6/8', '2/4', 'syncopated', 'straight', 'swing', 'shuffle', 'latin', 'polyrhythmic']}
            placeholder="Select beat styles..."
          />

          <MultiSelectField
            label="Bass Style"
            selectedValues={formData.bass}
            onSelectionChange={(values) => updateField('bass', values)}
            options={musicData.bassStyles}
            placeholder="Select bass styles..."
          />

          <PickerField
            label="Groove/Swing"
            value={formData.groove_swing}
            onValueChange={(value) => updateField('groove_swing', value)}
            items={['straight', 'swing', 'shuffle', 'latin groove', 'funk groove', 'jazz groove', 'rock groove']}
            placeholder="Select groove style..."
          />

          <PickerField
            label="Vocal Gender"
            value={formData.vocal_gender}
            onValueChange={(value) => updateField('vocal_gender', value)}
            items={['male', 'female', 'mixed', 'choir', 'children', 'elderly']}
            placeholder="Select vocal gender..."
          />

          <PickerField
            label="Vocal Delivery"
            value={formData.vocal_delivery}
            onValueChange={(value) => updateField('vocal_delivery', value)}
            items={musicData.vocals}
            placeholder="Select vocal delivery..."
          />

          <PickerField
            label="Era/Time Period"
            value={formData.era}
            onValueChange={(value) => updateField('era', value)}
            items={['1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s', 'medieval', 'renaissance', 'baroque', 'classical', 'romantic', 'modern', 'contemporary', 'futuristic']}
            placeholder="Select era..."
          />

          <FormField
            label="Master Notes"
            value={formData.master_notes}
            onChangeText={(value) => updateField('master_notes', value)}
            placeholder="Additional production notes..."
            multiline
          />

          <PickerField
            label="Track Length"
            value={formData.length}
            onValueChange={(value) => updateField('length', value)}
            items={musicData.trackLengths}
            placeholder="Select track length..."
          />

          <PickerField
            label="Weirdness Level"
            value={formData.weirdness_level}
            onValueChange={(value) => updateField('weirdness_level', value)}
            items={musicData.weirdnessLevels}
            placeholder="Select weirdness level..."
          />

          <FormField
            label="General Freeform Instructions"
            value={formData.general_freeform}
            onChangeText={(value) => updateField('general_freeform', value)}
            placeholder="Add any specific instructions or details..."
            multiline
            numberOfLines={3}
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
            style={[styles.button, styles.clearButton]} 
            onPress={clearForm}
          >
            <Text style={styles.buttonText}>Clear Form</Text>
          </TouchableOpacity>
        </View>

        {generatedPrompt && (
          <GeneratedPrompt 
            prompt={generatedPrompt}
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
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
    gap: 15,
  },
  actionButton: {
    backgroundColor: '#333333',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#555555',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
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
    marginHorizontal: 5,
  },
  generateButton: {
    backgroundColor: '#4CAF50',
  },
  clearButton: {
    backgroundColor: '#f44336',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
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
});

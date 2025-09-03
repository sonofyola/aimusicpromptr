import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MusicPromptData } from '../types';
import PromptAnalyzer from './PromptAnalyzer';
import SmartSuggestions from './SmartSuggestions';

export default function AIFeaturesDemo() {
  const [demoData, setDemoData] = useState<MusicPromptData>({
    subject: 'Cyberpunk city at night',
    genres_primary: ['Electronic'],
    genres_electronic: [],
    mood: ['Dark'],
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

  const updateDemoField = (field: keyof MusicPromptData, value: any) => {
    setDemoData(prev => ({ ...prev, [field]: value }));
  };

  const resetDemo = () => {
    setDemoData({
      subject: 'Cyberpunk city at night',
      genres_primary: ['Electronic'],
      genres_electronic: [],
      mood: ['Dark'],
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
  };

  const fillMoreFields = () => {
    setDemoData(prev => ({
      ...prev,
      tempo_bpm: '128 BPM',
      energy: 'High',
      bass: ['Deep sub'],
      length: '3-4 minutes',
      weirdness_level: 'Moderate',
      general_freeform: 'Neon lights reflecting on wet streets, pulsing synthesizers'
    }));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Ionicons name="sparkles" size={24} color="#FFD700" />
        <Text style={styles.title}>AI Features Demo</Text>
      </View>

      <Text style={styles.description}>
        Try out the new AI-powered features! Watch how the quality score and suggestions change as you modify the form.
      </Text>

      <View style={styles.demoControls}>
        <TouchableOpacity style={styles.demoButton} onPress={fillMoreFields}>
          <Text style={styles.demoButtonText}>Fill More Fields</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.demoButton, styles.resetButton]} onPress={resetDemo}>
          <Text style={styles.demoButtonText}>Reset Demo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.currentData}>
        <Text style={styles.dataTitle}>Current Demo Data:</Text>
        <Text style={styles.dataText}>Subject: {demoData.subject || 'None'}</Text>
        <Text style={styles.dataText}>Genres: {demoData.genres_primary.join(', ') || 'None'}</Text>
        <Text style={styles.dataText}>Mood: {demoData.mood.join(', ') || 'None'}</Text>
        <Text style={styles.dataText}>Tempo: {demoData.tempo_bpm || 'None'}</Text>
        <Text style={styles.dataText}>Energy: {demoData.energy || 'None'}</Text>
        <Text style={styles.dataText}>Bass: {demoData.bass.join(', ') || 'None'}</Text>
        <Text style={styles.dataText}>Length: {demoData.length || 'None'}</Text>
      </View>

      <PromptAnalyzer 
        formData={demoData}
        onSuggestionApply={updateDemoField}
      />

      <SmartSuggestions 
        formData={demoData}
        onApplySuggestion={updateDemoField}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🎵 These features are now available in the main prompt form!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  description: {
    color: '#cccccc',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  demoControls: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  demoButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#666666',
  },
  demoButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  currentData: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  dataTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  dataText: {
    color: '#cccccc',
    fontSize: 14,
    marginBottom: 4,
  },
  footer: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
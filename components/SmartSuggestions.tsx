import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MusicPromptData } from '../types';
import { generateSmartSuggestions, SmartSuggestion } from '../utils/promptAnalyzer';
import { getSmartSuggestions } from '../utils/smartSuggestions';

interface SmartSuggestionsProps {
  formData: MusicPromptData;
  onApplySuggestion: (field: keyof MusicPromptData, value: any) => void;
}

export default function SmartSuggestions({ formData, onApplySuggestion }: SmartSuggestionsProps) {
  const [aiSuggestions, setAiSuggestions] = useState<SmartSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAI, setShowAI] = useState(false);
  
  // Recalculate rule-based suggestions when formData changes
  const [ruleBased, setRuleBased] = useState(getSmartSuggestions(formData));

  useEffect(() => {
    setRuleBased(getSmartSuggestions(formData));
  }, [formData]);

  const loadAISuggestions = async () => {
    setIsLoading(true);
    try {
      const suggestions = await generateSmartSuggestions(formData);
      setAiSuggestions(suggestions);
      setShowAI(true);
    } catch (error) {
      console.error('Failed to load AI suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const applySuggestion = (field: keyof MusicPromptData, value: string) => {
    console.log('🔄 Applying suggestion:', { field, value, currentValue: formData[field] });
    
    // Handle different field types
    if (field === 'genres_primary' || field === 'mood' || field === 'bass' || field === 'genres_electronic' || field === 'beat') {
      // For array fields, add to existing values
      const currentValues = formData[field] as string[];
      if (!currentValues.includes(value)) {
        const newValues = [...currentValues, value];
        console.log('🔄 Updating array field:', { field, newValues });
        onApplySuggestion(field, newValues);
        
        // Show feedback
        Alert.alert('Applied!', `Added "${value}" to ${field.replace('_', ' ')}`);
      } else {
        console.log('🔄 Value already exists in array:', value);
        Alert.alert('Already Added', `"${value}" is already selected`);
      }
    } else {
      // For string fields, replace value
      console.log('🔄 Updating string field:', { field, value });
      onApplySuggestion(field, value);
      
      // Show feedback
      Alert.alert('Applied!', `Set ${field.replace('_', ' ')} to "${value}"`);
    }
  };

  const hasRuleBasedSuggestions = Object.values(ruleBased).some(arr => arr.length > 0);

  if (!hasRuleBasedSuggestions && aiSuggestions.length === 0 && !showAI) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="bulb" size={20} color="#FFD700" />
        <Text style={styles.title}>Smart Suggestions</Text>
        {!showAI && (
          <TouchableOpacity 
            style={styles.aiButton}
            onPress={loadAISuggestions}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <>
                <Ionicons name="sparkles" size={14} color="#ffffff" />
                <Text style={styles.aiButtonText}>AI</Text>
              </>
            )}
          </TouchableOpacity>
        )}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        {/* Rule-based suggestions */}
        {hasRuleBasedSuggestions && (
          <>
            {ruleBased.bpm.length > 0 && (
              <View style={styles.suggestionGroup}>
                <Text style={styles.groupTitle}>Tempo</Text>
                {ruleBased.bpm.map((bpm, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionChip}
                    onPress={() => applySuggestion('tempo_bpm', bpm)}
                  >
                    <Text style={styles.chipText}>{bpm} BPM</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {ruleBased.bass.length > 0 && (
              <View style={styles.suggestionGroup}>
                <Text style={styles.groupTitle}>Bass</Text>
                {ruleBased.bass.map((bass, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionChip}
                    onPress={() => applySuggestion('bass', bass)}
                  >
                    <Text style={styles.chipText}>{bass}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {ruleBased.keys.length > 0 && (
              <View style={styles.suggestionGroup}>
                <Text style={styles.groupTitle}>Key</Text>
                {ruleBased.keys.map((key, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionChip}
                    onPress={() => applySuggestion('key_scale', key)}
                  >
                    <Text style={styles.chipText}>{key}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </>
        )}

        {/* AI suggestions */}
        {showAI && aiSuggestions.map((suggestion, index) => (
          <View key={index} style={styles.aiSuggestionGroup}>
            <View style={styles.aiGroupHeader}>
              <Ionicons name="sparkles" size={14} color="#FFD700" />
              <Text style={styles.aiGroupTitle}>
                {suggestion.field.replace('_', ' ').toUpperCase()}
              </Text>
            </View>
            <Text style={styles.aiReason}>{suggestion.reason}</Text>
            {suggestion.suggestions.map((value, valueIndex) => (
              <TouchableOpacity
                key={valueIndex}
                style={[styles.suggestionChip, styles.aiChip]}
                onPress={() => applySuggestion(suggestion.field, value)}
              >
                <Text style={styles.chipText}>{value}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  aiButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  aiButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollView: {
    flexDirection: 'row',
  },
  suggestionGroup: {
    marginRight: 16,
    minWidth: 120,
  },
  groupTitle: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  suggestionChip: {
    backgroundColor: '#444444',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#555555',
  },
  aiSuggestionGroup: {
    marginRight: 16,
    minWidth: 140,
    backgroundColor: '#333333',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  aiGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  aiGroupTitle: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  aiReason: {
    color: '#cccccc',
    fontSize: 10,
    marginBottom: 8,
    fontStyle: 'italic',
  },
  aiChip: {
    backgroundColor: '#4CAF50',
    borderColor: '#45a049',
  },
  chipText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});

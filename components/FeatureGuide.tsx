import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface FeatureGuideProps {
  visible: boolean;
  onClose: () => void;
}

export default function FeatureGuide({ visible, onClose }: FeatureGuideProps) {
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>New AI Features Guide</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <View style={styles.featureHeader}>
              <Ionicons name="analytics" size={24} color="#4CAF50" />
              <Text style={styles.featureTitle}>Prompt Analyzer</Text>
            </View>
            <Text style={styles.description}>
              Get instant feedback on your prompt quality with our AI-powered analyzer:
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Real-time quality scoring (0-100%)</Text>
              <Text style={styles.bullet}>• Identifies missing or weak elements</Text>
              <Text style={styles.bullet}>• Click "AI Analysis" for detailed breakdown</Text>
              <Text style={styles.bullet}>• Scores specificity, creativity, clarity & completeness</Text>
              <Text style={styles.bullet}>• Provides actionable improvement suggestions</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.featureHeader}>
              <Ionicons name="bulb" size={24} color="#FFD700" />
              <Text style={styles.featureTitle}>Smart Suggestions</Text>
            </View>
            <Text style={styles.description}>
              Get intelligent recommendations based on your current selections:
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Rule-based suggestions appear automatically</Text>
              <Text style={styles.bullet}>• Tempo recommendations based on genre</Text>
              <Text style={styles.bullet}>• Bass styles that match your music type</Text>
              <Text style={styles.bullet}>• Key suggestions based on mood</Text>
              <Text style={styles.bullet}>• Click "AI" button for personalized AI suggestions</Text>
              <Text style={styles.bullet}>• Tap any suggestion to apply it instantly</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.featureHeader}>
              <Ionicons name="sparkles" size={24} color="#9C27B0" />
              <Text style={styles.featureTitle}>AI-Powered Recommendations</Text>
            </View>
            <Text style={styles.description}>
              Our AI analyzes your form and suggests improvements:
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Contextual suggestions based on your inputs</Text>
              <Text style={styles.bullet}>• Explains why each suggestion helps</Text>
              <Text style={styles.bullet}>• Focuses on empty or improvable fields</Text>
              <Text style={styles.bullet}>• Learns from music production best practices</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.featureHeader}>
              <Ionicons name="trending-up" size={24} color="#FF5722" />
              <Text style={styles.featureTitle}>Tips for Better Results</Text>
            </View>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Fill in at least 5-6 fields for good quality</Text>
              <Text style={styles.bullet}>• Always specify genre and mood</Text>
              <Text style={styles.bullet}>• Add tempo (BPM) for rhythm guidance</Text>
              <Text style={styles.bullet}>• Use the subject field for creative themes</Text>
              <Text style={styles.bullet}>• Apply suggestions that match your vision</Text>
              <Text style={styles.bullet}>• Higher quality scores = better AI music results</Text>
            </View>
          </View>

          <View style={styles.callout}>
            <Ionicons name="information-circle" size={20} color="#2196F3" />
            <Text style={styles.calloutText}>
              These features help you create more effective prompts for AI music tools like Suno, Udio, and Riffusion!
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  title: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  description: {
    color: '#cccccc',
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  bulletPoints: {
    marginLeft: 8,
  },
  bullet: {
    color: '#cccccc',
    fontSize: 14,
    marginBottom: 6,
    lineHeight: 20,
  },
  callout: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    marginTop: 8,
  },
  calloutText: {
    color: '#ffffff',
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
});
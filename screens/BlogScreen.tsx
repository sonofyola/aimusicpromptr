import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { blogPosts } from '../data/blogPosts';

interface BlogScreenProps {
  onNavigateToPrompt?: () => void;
}

export default function BlogScreen({ onNavigateToPrompt }: BlogScreenProps) {
  return (
    <ScrollView style={styles.container}>
      {/* Back to Prompter Button */}
      {onNavigateToPrompt && (
        <TouchableOpacity 
          style={styles.backButton}
          onPress={onNavigateToPrompt}
        >
          <Text style={styles.backButtonText}>← Back to Prompter</Text>
        </TouchableOpacity>
      )}

      <View style={styles.header}>
        <Text style={styles.title}>AI Music Prompter Blog</Text>
        <Text style={styles.subtitle}>Tips, tricks, and insights for better music prompts</Text>
      </View>

      {/* Quick Navigation to Prompter */}
      <TouchableOpacity 
        style={styles.quickNavButton}
        onPress={onNavigateToPrompt}
      >
        <MaterialIcons name="music-note" size={16} color="#ffffff" />
        <Text style={styles.quickNavButtonText}>Go to AI Prompter</Text>
      </TouchableOpacity>
      
      {/* Social Follow Buttons */}
      <View style={styles.followSection}>
        <Text style={styles.followTitle}>Follow us for updates:</Text>
        <View style={styles.followButtons}>
          <TouchableOpacity 
            style={[styles.followButton, styles.twitterButton]}
            onPress={() => Linking.openURL('https://twitter.com/aimusicpromptr')}
          >
            <MaterialIcons name="share" size={16} color="#ffffff" />
            <Text style={styles.followButtonText}>Twitter</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.followButton, styles.facebookButton]}
            onPress={() => Linking.openURL('https://facebook.com/aimusicpromptr')}
          >
            <MaterialIcons name="share" size={16} color="#ffffff" />
            <Text style={styles.followButtonText}>Facebook</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.followButton, styles.linkedinButton]}
            onPress={() => Linking.openURL('https://linkedin.com/company/aimusicpromptr')}
          >
            <MaterialIcons name="business" size={16} color="#ffffff" />
            <Text style={styles.followButtonText}>LinkedIn</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
  header: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 20,
  },
  
  // Social Follow Buttons
  followSection: {
    alignItems: 'center',
    marginTop: 10,
  },
  followTitle: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 12,
  },
  followButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 4,
  },
  followButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  
  // Quick Navigation Button
  quickNavButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 20,
    gap: 6,
  },
  quickNavButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Quick Share Buttons
  quickShareButton: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

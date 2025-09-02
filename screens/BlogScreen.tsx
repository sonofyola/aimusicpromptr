import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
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
      {onNavigateToPrompt && (
        <TouchableOpacity 
          style={styles.quickNavButton}
          onPress={onNavigateToPrompt}
        >
          <MaterialIcons name="music-note" size={16} color="#ffffff" />
          <Text style={styles.quickNavButtonText}>Go to AI Prompter</Text>
        </TouchableOpacity>
      )}
      
      {/* Blog Posts List */}
      <View style={styles.postsContainer}>
        {blogPosts.map((post) => (
          <View key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <Text style={styles.postTitle}>{post.title}</Text>
              <Text style={styles.postMeta}>
                {post.readTime} min read • {new Date(post.publishDate).toLocaleDateString()}
              </Text>
            </View>
            <Text style={styles.postExcerpt}>{post.excerpt}</Text>
            <View style={styles.postTags}>
              {post.tags.slice(0, 3).map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
      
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
    backgroundColor: '#1a1a1a',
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
  
  // Blog Posts
  postsContainer: {
    padding: 16,
  },
  postCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  postHeader: {
    marginBottom: 12,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
    lineHeight: 24,
  },
  postMeta: {
    fontSize: 12,
    color: '#888888',
  },
  postExcerpt: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    marginBottom: 12,
  },
  postTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '500',
  },
  
  // Social Follow Buttons
  followSection: {
    alignItems: 'center',
    marginTop: 10,
    paddingBottom: 30,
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
  twitterButton: {
    backgroundColor: '#1DA1F2',
  },
  facebookButton: {
    backgroundColor: '#4267B2',
  },
  linkedinButton: {
    backgroundColor: '#0077B5',
  },
  
  // Quick Navigation Button
  quickNavButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 20,
    gap: 6,
  },
  quickNavButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});

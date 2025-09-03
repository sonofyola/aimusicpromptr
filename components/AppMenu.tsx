import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IconFallback from './IconFallback';

interface AppMenuProps {
  onClose?: () => void;
  onShowSupport?: () => void;
  onShowPrivacy?: () => void;
  onShowTerms?: () => void;
  onShowAbout?: () => void;
  onShowDisclaimer?: () => void;
  onNavigateToBlog?: () => void;
}

export default function AppMenu({
  onClose,
  onShowSupport,
  onShowPrivacy,
  onShowTerms,
  onShowAbout,
  onShowDisclaimer,
  onNavigateToBlog
}: AppMenuProps) {
  const menuItems = [
    {
      icon: 'menu-book',
      title: 'Blog & Tutorials',
      description: 'Learn AI music generation tips and techniques',
      onPress: onNavigateToBlog,
      color: '#4CAF50'
    },
    {
      icon: 'info',
      title: 'About & Contact',
      description: 'Learn about us and get in touch',
      onPress: onShowAbout,
      color: '#FF9800'
    },
    {
      icon: 'security',
      title: 'Privacy Policy',
      description: 'How we protect your data',
      onPress: onShowPrivacy,
      color: '#9C27B0'
    },
    {
      icon: 'description',
      title: 'Terms of Service',
      description: 'Terms and conditions for using our service',
      onPress: onShowTerms,
      color: '#607D8B'
    },
    {
      icon: 'warning',
      title: 'Disclaimer',
      description: 'Important information about our service',
      onPress: onShowDisclaimer,
      color: '#FF5722'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Menu</Text>
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <IconFallback name="close" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => {
                item.onPress?.();
                onClose?.();
              }}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <IconFallback name={item.icon} size={24} color="#ffffff" />
              </View>
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
              </View>
              <IconFallback name="arrow-forward" size={16} color="#888888" />
            </TouchableOpacity>
          ))}

          {/* Quick Contact - moved here for better positioning */}
          <View style={styles.quickContactInline}>
            <TouchableOpacity 
              style={styles.quickContactButton}
              onPress={() => {
                onShowSupport?.();
                onClose?.();
              }}
            >
              <IconFallback name="help" size={20} color="#ffffff" />
              <View style={styles.quickContactContent}>
                <Text style={styles.quickContactTitle}>Need Quick Help?</Text>
                <Text style={styles.quickContactSubtext}>Contact Support</Text>
              </View>
              <IconFallback name="arrow-forward" size={16} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>AI Music Prompter</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appDescription}>
            The ultimate tool for creating optimized AI music prompts
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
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
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  closeButton: {
    padding: 8,
    backgroundColor: '#333333',
    borderRadius: 20,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 12,
    color: '#888888',
    lineHeight: 16,
  },
  quickContact: {
    backgroundColor: '#2a2a2a',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  quickContactInline: {
    marginTop: 8,
    marginBottom: 0,
  },
  quickContactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  quickContactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
  },
  quickContactContent: {
    flex: 1,
  },
  quickContactSubtext: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  quickContactText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  appInfo: {
    alignItems: 'center',
    padding: 20,
    paddingBottom: 40,
    paddingTop: 20,
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 8,
  },
  appDescription: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 20,
  },
});

import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

interface IconFallbackProps {
  name: string;
  size?: number;
  color?: string;
  fallback?: string;
}

const iconFallbacks: Record<string, string> = {
  'auto-awesome': '✨',
  'history': '📜',
  'logout': '🚪',
  'login': '🔑',
  'shuffle': '🔀',
  'dashboard': '📊',
  'casino': '🎲',
  'music-note': '🎵',
  'content-copy': '📋',
  'check': '✅',
  'check-circle': '✅',
  'checkmark-circle': '✅',
  'warning': '⚠️',
  'hourglass-empty': '⏳',
  'close': 'X',
  'delete': '🗑️',
  'edit': '✏️',
  'save': '💾',
  'refresh': '🔄',
  'refresh-cw': '🔄',
  'settings': '⚙️',
  'search': '🔍',
  'add': '+',
  'remove': '-',
  'arrow-back': '←',
  'arrow-left': '←',
  'arrow-forward': '→',
  'expand-more': '▼',
  'expand-less': '▲',
  'zap': '⚡',
  'flash': '⚡',
  'bolt': '⚡',
  'electric-bolt': '⚡',
  'headphones': '🎧',
  'headset': '🎧',
  'star': '⭐',
  'upgrade': '🚀',
  'verified': '✅',
  'infinity': '∞',
  'all-inclusive': '∞',
  'trending-up': '📈',
  'support': '🎧',
  'cancel': '🔄',
  'download': '📥',
  'get-app': '📥',
  'file-download': '📥',
};

export default function IconFallback({ 
  name, 
  size = 24, 
  color = '#000', 
  fallback 
}: IconFallbackProps) {
  const fallbackIcon = fallback || iconFallbacks[name] || '?';
  
  // Use simple text characters for problematic icons
  const isSimpleText = ['close', 'add', 'remove'].includes(name);
  
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Text style={[
        styles.text, 
        { 
          fontSize: size * 0.8,
          color: isSimpleText ? color : undefined,
          fontWeight: isSimpleText ? 'bold' : 'normal'
        }
      ]}>
        {fallbackIcon}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    textAlign: 'center',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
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
  'close': '✕',
  'delete': '🗑️',
  'edit': '✏️',
  'save': '💾',
  'refresh': '🔄',
  'refresh-cw': '🔄',
  'settings': '⚙️',
  'search': '🔍',
  'add': '➕',
  'remove': '➖',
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
  // Use provided fallback or lookup from our fallback map
  const fallbackIcon = fallback || iconFallbacks[name] || '❓';

  // Don't apply color to emoji - they have their own colors
  return (
    <View style={[styles.fallbackContainer, { width: size, height: size }]}>
      <Text style={[styles.fallbackText, { fontSize: size * 0.8 }]}>
        {fallbackIcon}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallbackContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    textAlign: 'center',
  },
});

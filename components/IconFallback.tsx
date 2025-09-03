import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

interface IconFallbackProps {
  name: string;
  size?: number;
  color?: string;
  fallback?: string;
}

const iconFallbacks: Record<string, string> = {
  'auto-awesome': '*',
  'history': 'H',
  'logout': 'OUT',
  'login': 'IN',
  'shuffle': '~',
  'dashboard': '#',
  'casino': 'D',
  'music-note': '♪',
  'content-copy': '📋',
  'copy': '📋',
  'check': '✓',
  'check-circle': '✓',
  'checkmark-circle': '✓',
  'warning': '!',
  'hourglass-empty': 'T',
  'close': '×',
  'delete': '🗑️',
  'trash': '🗑️',
  'edit': 'E',
  'save': 'S',
  'refresh': 'R',
  'refresh-cw': 'R',
  'settings': 'SET',
  'search': '?',
  'add': '+',
  'remove': '-',
  'arrow-back': '<',
  'arrow-left': '<',
  'arrow-forward': '>',
  'expand-more': 'v',
  'expand-less': '^',
  'zap': 'Z',
  'flash': 'F',
  'bolt': 'B',
  'electric-bolt': 'E',
  'headphones': 'HP',
  'headset': 'HS',
  'star': '*',
  'upgrade': 'UP',
  'verified': '✓',
  'infinity': '∞',
  'all-inclusive': '∞',
  'trending-up': '^',
  'support': 'SUP',
  'cancel': 'X',
  'download': 'DL',
  'get-app': 'GET',
  'file-download': 'DL',
  'play': '>',
  'pause': '||',
  'stop': '[]',
  'volume-up': 'VOL',
  'volume-down': 'vol',
  'volume-off': 'MUTE',
  'favorite': '♥',
  'heart': '♥',
  'share': 'SHR',
  'menu': '≡',
  'more-vert': '⋮',
  'more-horiz': '⋯',
  'info': 'i',
  'help': '?',
  'email': '✉️',
  'mail': '✉️',
  'send': '📤',
  'schedule': '⏰',
  'menu-book': '📖',
  'security': '🔒',
  'description': '📄',
  'home': 'HOME',
  'person': 'USER',
  'account': 'ACC',
  'lock': 'LOCK',
  'unlock': 'OPEN',
  'visibility': 'SHOW',
  'visibility-off': 'HIDE',
  'eye': '◯',
  'thumb-up': '+1',
  'thumb-down': '-1',
};

export default function IconFallback({ 
  name, 
  size = 24, 
  color = '#000', 
  fallback 
}: IconFallbackProps) {
  const fallbackIcon = fallback || iconFallbacks[name] || '?';
  
  // Simple check for emoji icons (clipboard and trash)
  const isEmoji = fallbackIcon === '📋' || fallbackIcon === '🗑️' || fallbackIcon === '✉️' || fallbackIcon === '📤' || fallbackIcon === '⏰' || fallbackIcon === '📖' || fallbackIcon === '🔒' || fallbackIcon === '📄';
  
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Text style={[
        styles.text, 
        { 
          fontSize: isEmoji ? size * 0.8 : size * 0.6,
          color: isEmoji ? undefined : color,
          fontWeight: isEmoji ? 'normal' : 'bold'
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

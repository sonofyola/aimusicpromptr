import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Platform } from 'react-native';
import IconFallback from './IconFallback';

interface BreadcrumbItem {
  name: string;
  url: string;
  onPress?: () => void;
}

interface BreadcrumbSEOProps {
  items: BreadcrumbItem[];
}

export default function BreadcrumbSEO({ items }: BreadcrumbSEOProps) {
  React.useEffect(() => {
    if (Platform.OS === 'web') {
      // Generate structured data for breadcrumbs
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": item.name,
          "item": item.url
        }))
      };

      // Remove existing breadcrumb structured data
      const existingScript = document.querySelector('script[data-breadcrumb="true"]');
      if (existingScript) {
        existingScript.remove();
      }

      // Add new structured data
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-breadcrumb', 'true');
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [items]);

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <IconFallback name="arrow-forward" size={12} color="#888888" style={styles.separator} />
          )}
          {item.onPress ? (
            <TouchableOpacity onPress={item.onPress}>
              <Text style={[styles.item, index === items.length - 1 && styles.currentItem]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ) : (
            <Text style={[styles.item, index === items.length - 1 && styles.currentItem]}>
              {item.name}
            </Text>
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#2a2a2a',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  item: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  currentItem: {
    color: '#ffffff',
  },
  separator: {
    marginHorizontal: 8,
  },
});
import React from 'react';
import { Platform } from 'react-native';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string[];
  author?: string;
  type?: string;
  url?: string;
  image?: string;
  publishDate?: string;
  additionalMeta?: Record<string, string>;
}

export default function SEOHead({
  title,
  description,
  keywords = [],
  author = 'AI Music Prompter Team',
  type = 'website',
  url,
  image,
  publishDate,
  additionalMeta = {}
}: SEOHeadProps) {
  // Only render on web platform
  if (Platform.OS !== 'web') {
    return null;
  }

  React.useEffect(() => {
    // Set document title
    document.title = title;

    // Create or update meta tags
    const updateMetaTag = (name: string, content: string, property?: boolean) => {
      const attribute = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    updateMetaTag('description', description);
    updateMetaTag('author', author);
    updateMetaTag('keywords', keywords.join(', '));
    
    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', type, true);
    
    if (url) {
      updateMetaTag('og:url', url, true);
    }
    
    if (image) {
      updateMetaTag('og:image', image, true);
    }
    
    // Twitter Card tags
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    
    if (image) {
      updateMetaTag('twitter:image', image);
    }
    
    // Article-specific tags
    if (publishDate) {
      updateMetaTag('article:published_time', publishDate, true);
    }
    
    // Additional meta tags
    Object.entries(additionalMeta).forEach(([name, content]) => {
      const isProperty = name.startsWith('og:') || name.startsWith('article:');
      updateMetaTag(name, content, isProperty);
    });

    // Structured data for articles
    if (type === 'article') {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": description,
        "author": {
          "@type": "Organization",
          "name": author
        },
        "publisher": {
          "@type": "Organization",
          "name": "AI Music Prompter",
          "logo": {
            "@type": "ImageObject",
            "url": "https://aimusicpromptr.com/logo.png"
          }
        },
        "datePublished": publishDate,
        "dateModified": publishDate,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": url
        },
        "image": image,
        "keywords": keywords.join(', ')
      };

      // Remove existing structured data
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        existingScript.remove();
      }

      // Add new structured data
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

  }, [title, description, keywords, author, type, url, image, publishDate, additionalMeta]);

  return null;
}

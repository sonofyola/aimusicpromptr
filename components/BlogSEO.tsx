import React from 'react';
import SEOHead from './SEOHead';

interface BlogSEOProps {
  title: string;
  description: string;
  keywords: string[];
  author?: string;
  publishDate?: string;
  url?: string;
  image?: string;
  type?: 'article' | 'website';
}

export default function BlogSEO({
  title,
  description,
  keywords,
  author = 'AI Music Prompter Team',
  publishDate,
  url,
  image,
  type = 'article'
}: BlogSEOProps) {
  // Enhanced keywords for blog content
  const enhancedKeywords = [
    ...keywords,
    'AI music blog',
    'music generation tips',
    'Suno AI tutorials',
    'Udio guides',
    'AI music prompter',
    'music production AI',
    'artificial intelligence music',
    'AI music creation',
    'music technology blog'
  ];

  return (
    <SEOHead
      title={title}
      description={description}
      keywords={enhancedKeywords}
      author={author}
      type={type}
      url={url}
      image={image}
      publishDate={publishDate}
      // Additional blog-specific meta tags
      additionalMeta={{
        'article:author': author,
        'article:published_time': publishDate,
        'article:section': 'AI Music',
        'article:tag': keywords.join(', '),
        'twitter:card': 'summary_large_image',
        'twitter:site': '@aimusicpromptr',
        'twitter:creator': '@aimusicpromptr',
        'og:type': type,
        'og:site_name': 'AI Music Prompter',
        'robots': 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        'googlebot': 'index, follow',
        'bingbot': 'index, follow',
        'canonical': url
      }}
    />
  );
}
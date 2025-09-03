export const generateMetaDescription = (content: string, maxLength: number = 160): string => {
  // Remove markdown formatting
  const cleanContent = content
    .replace(/#{1,6}\s/g, '') // Remove headers
    .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
    .replace(/\*(.*?)\*/g, '$1') // Remove italic
    .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Remove links
    .replace(/\n/g, ' ') // Replace newlines with spaces
    .trim();

  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }

  // Find the last complete sentence within the limit
  const truncated = cleanContent.substring(0, maxLength);
  const lastSentence = truncated.lastIndexOf('.');
  
  if (lastSentence > maxLength * 0.7) {
    return truncated.substring(0, lastSentence + 1);
  }
  
  // If no good sentence break, find last word
  const lastSpace = truncated.lastIndexOf(' ');
  return truncated.substring(0, lastSpace) + '...';
};

export const generateKeywords = (title: string, content: string, tags: string[]): string[] => {
  const keywords = new Set<string>();
  
  // Add tags
  tags.forEach(tag => keywords.add(tag.toLowerCase()));
  
  // Extract keywords from title
  const titleWords = title.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(' ')
    .filter(word => word.length > 3);
  
  titleWords.forEach(word => keywords.add(word));
  
  // Common AI music keywords
  const aiMusicKeywords = [
    'ai music',
    'suno ai',
    'udio',
    'music generation',
    'ai prompts',
    'music production',
    'artificial intelligence',
    'music technology',
    'ai tools',
    'music creation'
  ];
  
  aiMusicKeywords.forEach(keyword => keywords.add(keyword));
  
  return Array.from(keywords).slice(0, 20); // Limit to 20 keywords
};

export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim();
};

export const generateCanonicalUrl = (slug: string): string => {
  return `https://aimusicpromptr.com/blog/${slug}`;
};

export const generateSocialUrls = (title: string, url: string) => {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);
  
  return {
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
  };
};

export const calculateReadTime = (content: string): number => {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};

export const generateBreadcrumbs = (category: string, title: string) => {
  return [
    { name: 'Home', url: 'https://aimusicpromptr.com' },
    { name: 'Blog', url: 'https://aimusicpromptr.com/blog' },
    { name: category, url: `https://aimusicpromptr.com/blog/category/${generateSlug(category)}` },
    { name: title, url: '' } // Current page, no URL
  ];
};
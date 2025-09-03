import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { blogPosts, BlogPost, getFeaturedPosts, getAllCategories, searchPosts } from '../data/blogPosts';
import BlogSEO from '../components/BlogSEO';
import IconFallback from '../components/IconFallback';

interface BlogScreenProps {
  onNavigateToPrompt?: () => void;
}

export default function BlogScreen({ onNavigateToPrompt }: BlogScreenProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const categories = ['All', ...getAllCategories()];
  const featuredPosts = getFeaturedPosts();

  // Filter posts based on category and search
  const getFilteredPosts = () => {
    let posts = blogPosts;
    
    if (selectedCategory !== 'All') {
      posts = posts.filter(post => post.category === selectedCategory);
    }
    
    if (searchQuery.trim()) {
      posts = searchPosts(searchQuery);
    }
    
    return posts.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
  };

  const filteredPosts = getFilteredPosts();

  // Render full article view
  if (selectedPost) {
    return (
      <SafeAreaView style={styles.container}>
        <BlogSEO 
          title={selectedPost.title}
          description={selectedPost.metaDescription}
          keywords={selectedPost.keywords}
          author={selectedPost.author}
          publishDate={selectedPost.publishDate}
          url={selectedPost.url}
          image={selectedPost.image}
        />
        
        <ScrollView style={styles.articleContainer} showsVerticalScrollIndicator={false}>
          {/* Article Header */}
          <View style={styles.articleHeader}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => setSelectedPost(null)}
            >
              <IconFallback name="arrow-back" size={16} color="#ffffff" />
              <Text style={styles.backButtonText}>Back to Blog</Text>
            </TouchableOpacity>

            <View style={styles.articleMeta}>
              <Text style={styles.articleCategory}>{selectedPost.category}</Text>
              <Text style={styles.articleDate}>
                {new Date(selectedPost.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Text>
              <Text style={styles.articleReadTime}>{selectedPost.readTime} min read</Text>
            </View>

            <Text style={styles.articleTitle}>{selectedPost.title}</Text>
            <Text style={styles.articleAuthor}>By {selectedPost.author}</Text>

            {/* Article Tags */}
            <View style={styles.articleTags}>
              {selectedPost.tags.map((tag) => (
                <View key={tag} style={styles.articleTag}>
                  <Text style={styles.articleTagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Article Content */}
          <View style={styles.articleContent}>
            <Text style={styles.articleText}>
              {selectedPost.content.replace(/#{1,6}\s/g, '').replace(/\*\*(.*?)\*\*/g, '$1')}
            </Text>
          </View>

          {/* Social Sharing */}
          <View style={styles.socialSharing}>
            <Text style={styles.socialTitle}>Share this article:</Text>
            <View style={styles.socialButtons}>
              <TouchableOpacity 
                style={[styles.socialButton, styles.twitterButton]}
                onPress={() => Linking.openURL(selectedPost.social.twitter)}
              >
                <IconFallback name="share" size={16} color="#ffffff" />
                <Text style={styles.socialButtonText}>Twitter</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.facebookButton]}
                onPress={() => Linking.openURL(selectedPost.social.facebook)}
              >
                <IconFallback name="share" size={16} color="#ffffff" />
                <Text style={styles.socialButtonText}>Facebook</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.linkedinButton]}
                onPress={() => Linking.openURL(selectedPost.social.linkedin)}
              >
                <IconFallback name="business" size={16} color="#ffffff" />
                <Text style={styles.socialButtonText}>LinkedIn</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Call to Action */}
          <View style={styles.ctaSection}>
            <Text style={styles.ctaTitle}>Ready to create amazing AI music?</Text>
            <Text style={styles.ctaDescription}>
              Use our AI Music Prompter to generate professional prompts for your next musical masterpiece.
            </Text>
            <TouchableOpacity 
              style={styles.ctaButton}
              onPress={() => {
                setSelectedPost(null);
                onNavigateToPrompt?.();
              }}
            >
              <IconFallback name="music-note" size={16} color="#ffffff" />
              <Text style={styles.ctaButtonText}>Try AI Music Prompter</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Render blog list view
  return (
    <SafeAreaView style={styles.container}>
      <BlogSEO 
        title="AI Music Blog - Tips, Tutorials & Guides | AI Music Prompter"
        description="Learn AI music generation with expert tutorials, tips, and guides. Master Suno AI, Udio, and other platforms with our comprehensive blog."
        keywords={['AI music blog', 'Suno AI tutorials', 'Udio guides', 'AI music tips', 'music generation blog']}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <IconFallback name="menu" size={24} color="#4CAF50" />
            <Text style={styles.title}>AI Music Blog</Text>
          </View>
          <Text style={styles.subtitle}>Expert tips, tutorials, and insights for AI music creation</Text>
          
          {/* Quick Navigation */}
          {onNavigateToPrompt && (
            <TouchableOpacity 
              style={styles.quickNavButton}
              onPress={onNavigateToPrompt}
            >
              <IconFallback name="music-note" size={16} color="#ffffff" />
              <Text style={styles.quickNavButtonText}>🎵 Go to AI Prompter</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Search and Filters */}
        <View style={styles.filtersContainer}>
          <TouchableOpacity 
            style={styles.searchToggle}
            onPress={() => setShowSearch(!showSearch)}
          >
            <IconFallback name="search" size={16} color="#ffffff" />
            <Text style={styles.searchToggleText}>Search Articles</Text>
          </TouchableOpacity>

          {showSearch && (
            <TextInput
              style={styles.searchInput}
              placeholder="Search articles..."
              placeholderTextColor="#888888"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          )}

          {/* Category Filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.activeCategoryButton
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[
                  styles.categoryButtonText,
                  selectedCategory === category && styles.activeCategoryButtonText
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Posts */}
        {!searchQuery && selectedCategory === 'All' && (
          <View style={styles.featuredSection}>
            <Text style={styles.sectionTitle}>Featured Articles</Text>
            {featuredPosts.map((post) => (
              <TouchableOpacity
                key={post.id}
                style={styles.featuredPostCard}
                onPress={() => setSelectedPost(post)}
              >
                <View style={styles.featuredPostHeader}>
                  <View style={styles.featuredBadge}>
                    <IconFallback name="star" size={12} color="#ffffff" />
                    <Text style={styles.featuredBadgeText}>Featured</Text>
                  </View>
                  <Text style={styles.featuredPostCategory}>{post.category}</Text>
                </View>
                <Text style={styles.featuredPostTitle}>{post.title}</Text>
                <Text style={styles.featuredPostExcerpt}>{post.excerpt}</Text>
                <View style={styles.featuredPostMeta}>
                  <Text style={styles.featuredPostReadTime}>{post.readTime} min read</Text>
                  <Text style={styles.featuredPostDate}>
                    {new Date(post.publishDate).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.featuredPostTags}>
                  {post.tags.slice(0, 3).map((tag) => (
                    <View key={tag} style={styles.featuredTag}>
                      <Text style={styles.featuredTagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* All Posts */}
        <View style={styles.postsSection}>
          <Text style={styles.sectionTitle}>
            {searchQuery ? `Search Results (${filteredPosts.length})` : 
             selectedCategory === 'All' ? 'All Articles' : `${selectedCategory} Articles`}
          </Text>
          
          {filteredPosts.length === 0 ? (
            <View style={styles.noResults}>
              <IconFallback name="search" size={48} color="#666666" />
              <Text style={styles.noResultsText}>No articles found</Text>
              <Text style={styles.noResultsSubtext}>
                Try adjusting your search or category filter
              </Text>
            </View>
          ) : (
            filteredPosts.map((post) => (
              <TouchableOpacity
                key={post.id}
                style={styles.postCard}
                onPress={() => setSelectedPost(post)}
              >
                <View style={styles.postHeader}>
                  <View style={styles.postMeta}>
                    <Text style={styles.postCategory}>{post.category}</Text>
                    <Text style={styles.postDate}>
                      {new Date(post.publishDate).toLocaleDateString()}
                    </Text>
                    <Text style={styles.postReadTime}>{post.readTime} min read</Text>
                  </View>
                  {post.featured && (
                    <View style={styles.featuredIndicator}>
                      <IconFallback name="star" size={12} color="#FFD700" />
                    </View>
                  )}
                </View>
                
                <Text style={styles.postTitle}>{post.title}</Text>
                <Text style={styles.postExcerpt}>{post.excerpt}</Text>
                
                <View style={styles.postTags}>
                  {post.tags.slice(0, 4).map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.readMoreContainer}>
                  <Text style={styles.readMoreText}>Read full article</Text>
                  <IconFallback name="arrow-forward" size={14} color="#4CAF50" />
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Newsletter Signup */}
        <View style={styles.newsletterSection}>
          <Text style={styles.newsletterTitle}>Stay Updated</Text>
          <Text style={styles.newsletterDescription}>
            Get the latest AI music tips, tutorials, and industry insights delivered to your inbox.
          </Text>
          <TouchableOpacity 
            style={styles.newsletterButton}
            onPress={() => Linking.openURL('mailto:subscribe@aimusicpromptr.com?subject=Newsletter Subscription')}
          >
            <IconFallback name="email" size={16} color="#ffffff" />
            <Text style={styles.newsletterButtonText}>Subscribe to Newsletter</Text>
          </TouchableOpacity>
        </View>

        {/* Social Follow */}
        <View style={styles.followSection}>
          <Text style={styles.followTitle}>Follow us for updates:</Text>
          <View style={styles.followButtons}>
            <TouchableOpacity 
              style={[styles.followButton, styles.twitterButton]}
              onPress={() => Linking.openURL('https://twitter.com/aimusicpromptr')}
            >
              <IconFallback name="share" size={16} color="#ffffff" />
              <Text style={styles.followButtonText}>Twitter</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.followButton, styles.facebookButton]}
              onPress={() => Linking.openURL('https://facebook.com/aimusicpromptr')}
            >
              <IconFallback name="share" size={16} color="#ffffff" />
              <Text style={styles.followButtonText}>Facebook</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.followButton, styles.linkedinButton]}
              onPress={() => Linking.openURL('https://linkedin.com/company/aimusicpromptr')}
            >
              <IconFallback name="business" size={16} color="#ffffff" />
              <Text style={styles.followButtonText}>LinkedIn</Text>
            </TouchableOpacity>
          </View>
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
  scrollView: {
    flex: 1,
  },
  
  // Header Styles
  header: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 20,
  },
  quickNavButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  quickNavButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Filters Styles
  filtersContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  searchToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 12,
    gap: 8,
  },
  searchToggleText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  searchInput: {
    backgroundColor: '#2a2a2a',
    color: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#444444',
  },
  categoryScroll: {
    marginTop: 8,
  },
  categoryButton: {
    backgroundColor: '#333333',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#444444',
  },
  activeCategoryButton: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  categoryButtonText: {
    color: '#cccccc',
    fontSize: 14,
    fontWeight: '500',
  },
  activeCategoryButtonText: {
    color: '#ffffff',
  },

  // Featured Posts Styles
  featuredSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  featuredPostCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  featuredPostHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  featuredBadgeText: {
    color: '#000000',
    fontSize: 10,
    fontWeight: 'bold',
  },
  featuredPostCategory: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  featuredPostTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    lineHeight: 26,
  },
  featuredPostExcerpt: {
    fontSize: 15,
    color: '#cccccc',
    lineHeight: 22,
    marginBottom: 12,
  },
  featuredPostMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  featuredPostReadTime: {
    fontSize: 12,
    color: '#888888',
  },
  featuredPostDate: {
    fontSize: 12,
    color: '#888888',
  },
  featuredPostTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  featuredTag: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  featuredTagText: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '500',
  },

  // Posts Section Styles
  postsSection: {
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  postMeta: {
    flex: 1,
  },
  postCategory: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    marginBottom: 2,
  },
  postDate: {
    fontSize: 11,
    color: '#888888',
    marginBottom: 2,
  },
  postReadTime: {
    fontSize: 11,
    color: '#888888',
  },
  featuredIndicator: {
    marginLeft: 8,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    lineHeight: 24,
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
    marginBottom: 12,
  },
  tag: {
    backgroundColor: '#444444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '500',
  },
  readMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  readMoreText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },

  // No Results Styles
  noResults: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
  },

  // Article View Styles
  articleContainer: {
    flex: 1,
  },
  articleHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 20,
    gap: 8,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  articleMeta: {
    marginBottom: 16,
  },
  articleCategory: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
    marginBottom: 4,
  },
  articleDate: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 2,
  },
  articleReadTime: {
    fontSize: 12,
    color: '#888888',
  },
  articleTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    lineHeight: 32,
    marginBottom: 8,
  },
  articleAuthor: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 16,
  },
  articleTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  articleTag: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  articleTagText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '500',
  },
  articleContent: {
    padding: 20,
  },
  articleText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 26,
  },

  // Social Sharing Styles
  socialSharing: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#333333',
    alignItems: 'center',
  },
  socialTitle: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
    marginBottom: 16,
  },
  socialButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  socialButtonText: {
    color: '#ffffff',
    fontSize: 14,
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

  // CTA Section Styles
  ctaSection: {
    backgroundColor: '#2a2a2a',
    margin: 20,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 12,
  },
  ctaDescription: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  ctaButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Newsletter Styles
  newsletterSection: {
    backgroundColor: '#2a2a2a',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  newsletterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  newsletterDescription: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  newsletterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  newsletterButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Follow Section Styles
  followSection: {
    alignItems: 'center',
    padding: 20,
    paddingBottom: 40,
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
    paddingVertical: 8,
    borderRadius: 6,
    gap: 4,
  },
  followButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
});
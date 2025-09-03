import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IconFallback from './IconFallback';

interface SupportCenterProps {
  onClose?: () => void;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'How do I create better AI music prompts?',
    answer: 'Use specific details about genre, mood, instruments, and tempo. Our AI Music Prompter tool helps you create optimized prompts with professional templates and suggestions.',
    category: 'Prompts'
  },
  {
    id: '2',
    question: 'Which AI music platform should I use?',
    answer: 'Suno AI is great for beginners and general use, while Udio offers higher quality for professionals. Check our blog for detailed comparisons of all major platforms.',
    category: 'Platforms'
  },
  {
    id: '3',
    question: 'Can I use AI-generated music commercially?',
    answer: 'It depends on the platform and your subscription. Most paid plans include commercial rights. Always check the specific terms of your chosen AI music platform.',
    category: 'Legal'
  },
  {
    id: '4',
    question: 'How do I save and organize my prompts?',
    answer: 'Use our prompt history feature to save successful prompts. You can also export prompts and organize them by genre, mood, or project.',
    category: 'Features'
  },
  {
    id: '5',
    question: 'Why isn\'t my prompt working as expected?',
    answer: 'Try being more specific with genre, mood, and technical details. Avoid conflicting instructions and check our prompt optimization guides in the blog section.',
    category: 'Troubleshooting'
  },
  {
    id: '6',
    question: 'How do I contact support?',
    answer: 'You can reach us via email at support@aimusicpromptr.com or use the contact form below. We typically respond within 24 hours during business days.',
    category: 'Support'
  },
  {
    id: '7',
    question: 'Is my data secure and private?',
    answer: 'Yes, we take privacy seriously. We don\'t store your prompts on our servers, and we follow industry-standard security practices. See our Privacy Policy for full details.',
    category: 'Privacy'
  },
  {
    id: '8',
    question: 'Can I request new features?',
    answer: 'Absolutely! We love user feedback. Send feature requests to feedback@aimusicpromptr.com or use the contact form below.',
    category: 'Features'
  }
];

export default function SupportCenter({ onClose }: SupportCenterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const categories = ['All', 'Prompts', 'Platforms', 'Features', 'Legal', 'Troubleshooting', 'Support', 'Privacy'];

  const filteredFAQs = selectedCategory === 'All' 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  const handleContactSubmit = () => {
    const { name, email, subject, message } = contactForm;
    const emailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailtoUrl = `mailto:support@aimusicpromptr.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    Linking.openURL(mailtoUrl);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <IconFallback name="help" size={24} color="#4CAF50" />
            <Text style={styles.title}>Support Center</Text>
          </View>
          {onClose && (
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <IconFallback name="close" size={20} color="#ffffff" />
            </TouchableOpacity>
          )}
        </View>

        {/* Quick Contact Options */}
        <View style={styles.quickContactSection}>
          <Text style={styles.sectionTitle}>Need Help?</Text>
          <View style={styles.contactOptions}>
            <TouchableOpacity 
              style={styles.contactOption}
              onPress={() => Linking.openURL('mailto:support@aimusicpromptr.com')}
            >
              <IconFallback name="email" size={20} color="#4CAF50" />
              <Text style={styles.contactOptionText}>Email Support</Text>
              <Text style={styles.contactOptionSubtext}>support@aimusicpromptr.com</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.contactOption}
              onPress={() => Linking.openURL('https://twitter.com/aimusicpromptr')}
            >
              <IconFallback name="share" size={20} color="#1DA1F2" />
              <Text style={styles.contactOptionText}>Twitter Support</Text>
              <Text style={styles.contactOptionSubtext}>@aimusicpromptr</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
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

          {/* FAQ Items */}
          {filteredFAQs.map((faq) => (
            <View key={faq.id} style={styles.faqItem}>
              <TouchableOpacity
                style={styles.faqQuestion}
                onPress={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
              >
                <Text style={styles.faqQuestionText}>{faq.question}</Text>
                <IconFallback 
                  name={expandedFAQ === faq.id ? "expand-less" : "expand-more"} 
                  size={20} 
                  color="#4CAF50" 
                />
              </TouchableOpacity>
              {expandedFAQ === faq.id && (
                <View style={styles.faqAnswer}>
                  <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Contact Form */}
        <View style={styles.contactFormSection}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <Text style={styles.sectionSubtitle}>
            Can't find what you're looking for? Send us a message and we'll get back to you within 24 hours.
          </Text>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Name *</Text>
            <TextInput
              style={styles.formInput}
              value={contactForm.name}
              onChangeText={(text) => setContactForm({...contactForm, name: text})}
              placeholder="Your name"
              placeholderTextColor="#888888"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Email *</Text>
            <TextInput
              style={styles.formInput}
              value={contactForm.email}
              onChangeText={(text) => setContactForm({...contactForm, email: text})}
              placeholder="your.email@example.com"
              placeholderTextColor="#888888"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Subject *</Text>
            <TextInput
              style={styles.formInput}
              value={contactForm.subject}
              onChangeText={(text) => setContactForm({...contactForm, subject: text})}
              placeholder="Brief description of your issue"
              placeholderTextColor="#888888"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Message *</Text>
            <TextInput
              style={[styles.formInput, styles.messageInput]}
              value={contactForm.message}
              onChangeText={(text) => setContactForm({...contactForm, message: text})}
              placeholder="Please describe your issue or question in detail..."
              placeholderTextColor="#888888"
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleContactSubmit}
          >
            <IconFallback name="send" size={16} color="#ffffff" />
            <Text style={styles.submitButtonText}>Send Message</Text>
          </TouchableOpacity>
        </View>

        {/* Response Time Info */}
        <View style={styles.responseTimeSection}>
          <IconFallback name="schedule" size={20} color="#4CAF50" />
          <Text style={styles.responseTimeText}>
            We typically respond within 24 hours during business days (Monday-Friday, 9 AM - 6 PM EST)
          </Text>
        </View>

        {/* Additional Resources */}
        <View style={styles.resourcesSection}>
          <Text style={styles.sectionTitle}>Additional Resources</Text>
          
          <TouchableOpacity 
            style={styles.resourceItem}
            onPress={() => Linking.openURL('https://aimusicpromptr.com/blog')}
          >
            <IconFallback name="menu-book" size={20} color="#4CAF50" />
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Blog & Tutorials</Text>
              <Text style={styles.resourceDescription}>
                Comprehensive guides and tips for AI music generation
              </Text>
            </View>
            <IconFallback name="arrow-forward" size={16} color="#888888" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.resourceItem}
            onPress={() => Linking.openURL('https://aimusicpromptr.com/privacy')}
          >
            <IconFallback name="security" size={20} color="#4CAF50" />
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Privacy Policy</Text>
              <Text style={styles.resourceDescription}>
                How we protect and handle your data
              </Text>
            </View>
            <IconFallback name="arrow-forward" size={16} color="#888888" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.resourceItem}
            onPress={() => Linking.openURL('https://aimusicpromptr.com/terms')}
          >
            <IconFallback name="description" size={20} color="#4CAF50" />
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Terms of Service</Text>
              <Text style={styles.resourceDescription}>
                Terms and conditions for using our service
              </Text>
            </View>
            <IconFallback name="arrow-forward" size={16} color="#888888" />
          </TouchableOpacity>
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
  
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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

  // Quick Contact
  quickContactSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 16,
    lineHeight: 20,
  },
  contactOptions: {
    gap: 12,
  },
  contactOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  contactOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    flex: 1,
  },
  contactOptionSubtext: {
    fontSize: 12,
    color: '#888888',
  },

  // FAQ Section
  faqSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  categoryScroll: {
    marginBottom: 20,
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
  faqItem: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQuestionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    flex: 1,
    marginRight: 12,
  },
  faqAnswer: {
    padding: 16,
    paddingTop: 0,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  faqAnswerText: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
  },

  // Contact Form
  contactFormSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  formGroup: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  formInput: {
    backgroundColor: '#2a2a2a',
    color: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#444444',
  },
  messageInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
    marginTop: 8,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Response Time
  responseTimeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#2a2a2a',
    margin: 20,
    borderRadius: 12,
    gap: 12,
  },
  responseTimeText: {
    fontSize: 14,
    color: '#cccccc',
    flex: 1,
    lineHeight: 20,
  },

  // Resources
  resourcesSection: {
    padding: 20,
    paddingBottom: 40,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  resourceContent: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  resourceDescription: {
    fontSize: 12,
    color: '#888888',
    lineHeight: 16,
  },
});
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IconFallback from './IconFallback';

interface AboutContactProps {
  onClose?: () => void;
}

export default function AboutContact({ onClose }: AboutContactProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleContactSubmit = () => {
    const { name, email, subject, message } = contactForm;
    const emailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailtoUrl = `mailto:contact@aimusicpromptr.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    Linking.openURL(mailtoUrl);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>About & Contact</Text>
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <IconFallback name="close" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* About Section */}
          <View style={styles.aboutSection}>
            <Text style={styles.sectionTitle}>About AI Music Prompter</Text>
            <Text style={styles.paragraph}>
              AI Music Prompter is the leading tool for creating optimized prompts for AI music generation platforms. 
              We help musicians, producers, content creators, and music enthusiasts unlock the full potential of 
              AI music technology through expertly crafted prompts and comprehensive guidance.
            </Text>

            <Text style={styles.subTitle}>Our Mission</Text>
            <Text style={styles.paragraph}>
              To democratize music creation by making AI music generation accessible, effective, and inspiring for 
              creators of all skill levels. We believe everyone should have the tools to bring their musical ideas to life.
            </Text>

            <Text style={styles.subTitle}>What We Offer</Text>
            <Text style={styles.bulletPoint}>• Professional AI music prompt generation</Text>
            <Text style={styles.bulletPoint}>• Comprehensive tutorials and guides</Text>
            <Text style={styles.bulletPoint}>• Platform-specific optimization (Suno AI, Udio, etc.)</Text>
            <Text style={styles.bulletPoint}>• Genre-specific templates and examples</Text>
            <Text style={styles.bulletPoint}>• Regular updates with latest AI music trends</Text>

            <Text style={styles.subTitle}>Our Team</Text>
            <Text style={styles.paragraph}>
              We are a team of musicians, AI researchers, and technology enthusiasts passionate about the 
              intersection of artificial intelligence and music creation. Our diverse backgrounds in music 
              production, software development, and AI research allow us to provide comprehensive solutions 
              for the AI music community.
            </Text>
          </View>

          {/* Contact Information */}
          <View style={styles.contactInfoSection}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            
            <View style={styles.contactItem}>
              <IconFallback name="email" size={20} color="#4CAF50" />
              <View style={styles.contactDetails}>
                <Text style={styles.contactLabel}>General Inquiries</Text>
                <TouchableOpacity onPress={() => Linking.openURL('mailto:contact@aimusicpromptr.com')}>
                  <Text style={styles.contactValue}>contact@aimusicpromptr.com</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.contactItem}>
              <IconFallback name="support" size={20} color="#4CAF50" />
              <View style={styles.contactDetails}>
                <Text style={styles.contactLabel}>Technical Support</Text>
                <TouchableOpacity onPress={() => Linking.openURL('mailto:support@aimusicpromptr.com')}>
                  <Text style={styles.contactValue}>support@aimusicpromptr.com</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.contactItem}>
              <IconFallback name="business" size={20} color="#4CAF50" />
              <View style={styles.contactDetails}>
                <Text style={styles.contactLabel}>Business & Partnerships</Text>
                <TouchableOpacity onPress={() => Linking.openURL('mailto:business@aimusicpromptr.com')}>
                  <Text style={styles.contactValue}>business@aimusicpromptr.com</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.contactItem}>
              <IconFallback name="feedback" size={20} color="#4CAF50" />
              <View style={styles.contactDetails}>
                <Text style={styles.contactLabel}>Feedback & Suggestions</Text>
                <TouchableOpacity onPress={() => Linking.openURL('mailto:feedback@aimusicpromptr.com')}>
                  <Text style={styles.contactValue}>feedback@aimusicpromptr.com</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Social Media */}
          <View style={styles.socialSection}>
            <Text style={styles.sectionTitle}>Follow Us</Text>
            <View style={styles.socialButtons}>
              <TouchableOpacity 
                style={[styles.socialButton, styles.twitterButton]}
                onPress={() => Linking.openURL('https://twitter.com/aimusicpromptr')}
              >
                <IconFallback name="share" size={20} color="#ffffff" />
                <Text style={styles.socialButtonText}>Twitter</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.facebookButton]}
                onPress={() => Linking.openURL('https://facebook.com/aimusicpromptr')}
              >
                <IconFallback name="share" size={20} color="#ffffff" />
                <Text style={styles.socialButtonText}>Facebook</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.linkedinButton]}
                onPress={() => Linking.openURL('https://linkedin.com/company/aimusicpromptr')}
              >
                <IconFallback name="business" size={20} color="#ffffff" />
                <Text style={styles.socialButtonText}>LinkedIn</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Contact Form */}
          <View style={styles.contactFormSection}>
            <Text style={styles.sectionTitle}>Send Us a Message</Text>
            <Text style={styles.paragraph}>
              Have a question, suggestion, or just want to say hello? We'd love to hear from you!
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
                placeholder="What's this about?"
                placeholderTextColor="#888888"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Message *</Text>
              <TextInput
                style={[styles.formInput, styles.messageInput]}
                value={contactForm.message}
                onChangeText={(text) => setContactForm({...contactForm, message: text})}
                placeholder="Tell us what's on your mind..."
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

          {/* Business Information */}
          <View style={styles.businessInfoSection}>
            <Text style={styles.sectionTitle}>Business Information</Text>
            <Text style={styles.paragraph}>
              AI Music Prompter is committed to providing excellent service and support to our users. 
              We operate with transparency and are always looking to improve our offerings based on user feedback.
            </Text>
            
            <Text style={styles.subTitle}>Response Times</Text>
            <Text style={styles.bulletPoint}>• General inquiries: Within 48 hours</Text>
            <Text style={styles.bulletPoint}>• Technical support: Within 24 hours</Text>
            <Text style={styles.bulletPoint}>• Business inquiries: Within 72 hours</Text>
            <Text style={styles.bulletPoint}>• Urgent issues: Same day (business hours)</Text>

            <Text style={styles.subTitle}>Business Hours</Text>
            <Text style={styles.bulletPoint}>• Monday - Friday: 9:00 AM - 6:00 PM EST</Text>
            <Text style={styles.bulletPoint}>• Weekend support: Limited (urgent issues only)</Text>
            <Text style={styles.bulletPoint}>• Holiday schedule: Posted on our website</Text>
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
  
  // About Section
  aboutSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 16,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    marginBottom: 12,
  },
  bulletPoint: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    marginBottom: 6,
    marginLeft: 8,
  },

  // Contact Info
  contactInfoSection: {
    marginBottom: 32,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  contactDetails: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 14,
    color: '#4CAF50',
    textDecorationLine: 'underline',
  },

  // Social Media
  socialSection: {
    marginBottom: 32,
  },
  socialButtons: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  socialButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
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

  // Contact Form
  contactFormSection: {
    marginBottom: 32,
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

  // Business Info
  businessInfoSection: {
    marginBottom: 40,
  },
});
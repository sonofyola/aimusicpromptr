import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IconFallback from './IconFallback';

interface PrivacyPolicyProps {
  onClose?: () => void;
}

export default function PrivacyPolicy({ onClose }: PrivacyPolicyProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Privacy Policy</Text>
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <IconFallback name="close" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last updated: January 2024</Text>

          <Text style={styles.sectionTitle}>1. Information We Collect</Text>
          <Text style={styles.paragraph}>
            AI Music Prompter ("we," "our," or "us") collects information you provide directly to us, such as when you create prompts, use our services, or contact us for support.
          </Text>
          
          <Text style={styles.subTitle}>Information You Provide:</Text>
          <Text style={styles.bulletPoint}>• Music prompts and preferences you create</Text>
          <Text style={styles.bulletPoint}>• Account information (if you create an account)</Text>
          <Text style={styles.bulletPoint}>• Contact information when you reach out to support</Text>
          <Text style={styles.bulletPoint}>• Feedback and survey responses</Text>

          <Text style={styles.subTitle}>Automatically Collected Information:</Text>
          <Text style={styles.bulletPoint}>• Device information and identifiers</Text>
          <Text style={styles.bulletPoint}>• Usage data and app interactions</Text>
          <Text style={styles.bulletPoint}>• IP address and location data (general location only)</Text>
          <Text style={styles.bulletPoint}>• Cookies and similar tracking technologies</Text>

          <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
          <Text style={styles.paragraph}>
            We use the information we collect to:
          </Text>
          <Text style={styles.bulletPoint}>• Provide and improve our AI music prompt services</Text>
          <Text style={styles.bulletPoint}>• Personalize your experience and save your preferences</Text>
          <Text style={styles.bulletPoint}>• Respond to your questions and provide customer support</Text>
          <Text style={styles.bulletPoint}>• Send you updates about our services (with your consent)</Text>
          <Text style={styles.bulletPoint}>• Analyze usage patterns to improve our app</Text>
          <Text style={styles.bulletPoint}>• Ensure security and prevent fraud</Text>

          <Text style={styles.sectionTitle}>3. Information Sharing and Disclosure</Text>
          <Text style={styles.paragraph}>
            We do not sell, trade, or otherwise transfer your personal information to third parties except as described below:
          </Text>
          
          <Text style={styles.subTitle}>Service Providers:</Text>
          <Text style={styles.paragraph}>
            We may share information with trusted third-party service providers who assist us in operating our app, conducting our business, or serving our users, provided they agree to keep this information confidential.
          </Text>

          <Text style={styles.subTitle}>Legal Requirements:</Text>
          <Text style={styles.paragraph}>
            We may disclose your information if required by law or in response to valid requests by public authorities.
          </Text>

          <Text style={styles.subTitle}>Business Transfers:</Text>
          <Text style={styles.paragraph}>
            In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.
          </Text>

          <Text style={styles.sectionTitle}>4. Data Storage and Security</Text>
          <Text style={styles.paragraph}>
            We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
          </Text>

          <Text style={styles.sectionTitle}>5. Cookies and Tracking Technologies</Text>
          <Text style={styles.paragraph}>
            We use cookies and similar tracking technologies to enhance your experience, analyze usage, and provide personalized content. You can control cookie settings through your browser or device settings.
          </Text>

          <Text style={styles.subTitle}>Types of Cookies We Use:</Text>
          <Text style={styles.bulletPoint}>• Essential cookies for app functionality</Text>
          <Text style={styles.bulletPoint}>• Analytics cookies to understand usage patterns</Text>
          <Text style={styles.bulletPoint}>• Preference cookies to remember your settings</Text>
          <Text style={styles.bulletPoint}>• Advertising cookies (with your consent)</Text>

          <Text style={styles.sectionTitle}>6. Third-Party Services</Text>
          <Text style={styles.paragraph}>
            Our app may contain links to third-party websites or integrate with third-party services (such as AI music platforms). We are not responsible for the privacy practices of these third parties. We encourage you to read their privacy policies.
          </Text>

          <Text style={styles.subTitle}>Third-Party Services We May Use:</Text>
          <Text style={styles.bulletPoint}>• Analytics services (Google Analytics)</Text>
          <Text style={styles.bulletPoint}>• Advertising networks (Google AdSense)</Text>
          <Text style={styles.bulletPoint}>• Cloud storage providers</Text>
          <Text style={styles.bulletPoint}>• Payment processors</Text>

          <Text style={styles.sectionTitle}>7. Your Rights and Choices</Text>
          <Text style={styles.paragraph}>
            Depending on your location, you may have certain rights regarding your personal information:
          </Text>
          <Text style={styles.bulletPoint}>• Access: Request access to your personal information</Text>
          <Text style={styles.bulletPoint}>• Correction: Request correction of inaccurate information</Text>
          <Text style={styles.bulletPoint}>• Deletion: Request deletion of your personal information</Text>
          <Text style={styles.bulletPoint}>• Portability: Request a copy of your data in a portable format</Text>
          <Text style={styles.bulletPoint}>• Opt-out: Unsubscribe from marketing communications</Text>

          <Text style={styles.sectionTitle}>8. Children's Privacy</Text>
          <Text style={styles.paragraph}>
            Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
          </Text>

          <Text style={styles.sectionTitle}>9. International Data Transfers</Text>
          <Text style={styles.paragraph}>
            Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.
          </Text>

          <Text style={styles.sectionTitle}>10. Data Retention</Text>
          <Text style={styles.paragraph}>
            We retain your personal information only as long as necessary to fulfill the purposes outlined in this privacy policy, unless a longer retention period is required or permitted by law.
          </Text>

          <Text style={styles.sectionTitle}>11. Changes to This Privacy Policy</Text>
          <Text style={styles.paragraph}>
            We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date. Your continued use of our service after any changes constitutes acceptance of the new privacy policy.
          </Text>

          <Text style={styles.sectionTitle}>12. Contact Us</Text>
          <Text style={styles.paragraph}>
            If you have any questions about this privacy policy or our privacy practices, please contact us:
          </Text>
          <Text style={styles.bulletPoint}>• Email: privacy@aimusicpromptr.com</Text>
          <Text style={styles.bulletPoint}>• Support: support@aimusicpromptr.com</Text>
          <Text style={styles.bulletPoint}>• Website: https://aimusicpromptr.com/contact</Text>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              This privacy policy is designed to comply with GDPR, CCPA, and other applicable privacy laws. 
              We are committed to protecting your privacy and handling your data responsibly.
            </Text>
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
  lastUpdated: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 24,
    fontStyle: 'italic',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginTop: 24,
    marginBottom: 12,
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
  footer: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
    marginBottom: 40,
  },
  footerText: {
    fontSize: 12,
    color: '#888888',
    lineHeight: 18,
    textAlign: 'center',
  },
});
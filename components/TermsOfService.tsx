import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IconFallback from './IconFallback';

interface TermsOfServiceProps {
  onClose?: () => void;
}

export default function TermsOfService({ onClose }: TermsOfServiceProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Terms of Service</Text>
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <IconFallback name="close" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last updated: January 2024</Text>

          <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
          <Text style={styles.paragraph}>
            By accessing and using AI Music Prompter ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
          </Text>

          <Text style={styles.sectionTitle}>2. Description of Service</Text>
          <Text style={styles.paragraph}>
            AI Music Prompter is a tool that helps users create optimized prompts for AI music generation platforms. We provide templates, suggestions, and guidance to improve your AI music creation experience.
          </Text>

          <Text style={styles.subTitle}>Service Features Include:</Text>
          <Text style={styles.bulletPoint}>• AI music prompt generation and optimization</Text>
          <Text style={styles.bulletPoint}>• Prompt templates and examples</Text>
          <Text style={styles.bulletPoint}>• Educational content and tutorials</Text>
          <Text style={styles.bulletPoint}>• Prompt history and organization tools</Text>

          <Text style={styles.sectionTitle}>3. User Accounts and Registration</Text>
          <Text style={styles.paragraph}>
            You may be required to create an account to access certain features. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.
          </Text>

          <Text style={styles.subTitle}>Account Responsibilities:</Text>
          <Text style={styles.bulletPoint}>• Provide accurate and complete information</Text>
          <Text style={styles.bulletPoint}>• Maintain the security of your login credentials</Text>
          <Text style={styles.bulletPoint}>• Notify us immediately of any unauthorized use</Text>
          <Text style={styles.bulletPoint}>• You must be at least 13 years old to create an account</Text>

          <Text style={styles.sectionTitle}>4. Acceptable Use Policy</Text>
          <Text style={styles.paragraph}>
            You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service:
          </Text>
          <Text style={styles.bulletPoint}>• For any unlawful purpose or to solicit unlawful acts</Text>
          <Text style={styles.bulletPoint}>• To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</Text>
          <Text style={styles.bulletPoint}>• To infringe upon or violate our intellectual property rights or the intellectual property rights of others</Text>
          <Text style={styles.bulletPoint}>• To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</Text>
          <Text style={styles.bulletPoint}>• To submit false or misleading information</Text>
          <Text style={styles.bulletPoint}>• To upload or transmit viruses or any other type of malicious code</Text>

          <Text style={styles.sectionTitle}>5. Intellectual Property Rights</Text>
          <Text style={styles.paragraph}>
            The Service and its original content, features, and functionality are and will remain the exclusive property of AI Music Prompter and its licensors. The Service is protected by copyright, trademark, and other laws.
          </Text>

          <Text style={styles.subTitle}>Your Content:</Text>
          <Text style={styles.paragraph}>
            You retain ownership of any prompts, content, or materials you create using our Service. By using our Service, you grant us a limited, non-exclusive license to use your content for the purpose of providing and improving our Service.
          </Text>

          <Text style={styles.sectionTitle}>6. Third-Party Services</Text>
          <Text style={styles.paragraph}>
            Our Service may integrate with or provide access to third-party AI music platforms (such as Suno AI, Udio, etc.). We are not responsible for the content, privacy policies, or practices of these third-party services.
          </Text>

          <Text style={styles.subTitle}>Third-Party Responsibilities:</Text>
          <Text style={styles.bulletPoint}>• You are responsible for complying with third-party terms of service</Text>
          <Text style={styles.bulletPoint}>• We do not guarantee the availability or functionality of third-party services</Text>
          <Text style={styles.bulletPoint}>• Commercial use rights depend on your agreements with third-party platforms</Text>

          <Text style={styles.sectionTitle}>7. Privacy and Data Protection</Text>
          <Text style={styles.paragraph}>
            Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, to understand our practices.
          </Text>

          <Text style={styles.sectionTitle}>8. Disclaimers and Limitations</Text>
          <Text style={styles.paragraph}>
            The information on this Service is provided on an "as is" basis. To the fullest extent permitted by law, we exclude all representations, warranties, and conditions relating to our Service and the use of this Service.
          </Text>

          <Text style={styles.subTitle}>Service Limitations:</Text>
          <Text style={styles.bulletPoint}>• We do not guarantee the quality of AI-generated music</Text>
          <Text style={styles.bulletPoint}>• Results may vary based on third-party AI platforms</Text>
          <Text style={styles.bulletPoint}>• Service availability may be subject to interruptions</Text>
          <Text style={styles.bulletPoint}>• We are not responsible for third-party platform changes</Text>

          <Text style={styles.sectionTitle}>9. Limitation of Liability</Text>
          <Text style={styles.paragraph}>
            In no event shall AI Music Prompter, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the Service.
          </Text>

          <Text style={styles.sectionTitle}>10. Indemnification</Text>
          <Text style={styles.paragraph}>
            You agree to defend, indemnify, and hold harmless AI Music Prompter and its licensee and licensors, and their employees, contractors, agents, officers and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney's fees).
          </Text>

          <Text style={styles.sectionTitle}>11. Termination</Text>
          <Text style={styles.paragraph}>
            We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
          </Text>

          <Text style={styles.subTitle}>Effect of Termination:</Text>
          <Text style={styles.bulletPoint}>• Your right to use the Service will cease immediately</Text>
          <Text style={styles.bulletPoint}>• We may delete your account and data</Text>
          <Text style={styles.bulletPoint}>• Provisions that should survive termination will remain in effect</Text>

          <Text style={styles.sectionTitle}>12. Governing Law</Text>
          <Text style={styles.paragraph}>
            These Terms shall be interpreted and governed by the laws of the jurisdiction in which AI Music Prompter operates, without regard to its conflict of law provisions.
          </Text>

          <Text style={styles.sectionTitle}>13. Changes to Terms</Text>
          <Text style={styles.paragraph}>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.
          </Text>

          <Text style={styles.sectionTitle}>14. Contact Information</Text>
          <Text style={styles.paragraph}>
            If you have any questions about these Terms of Service, please contact us:
          </Text>
          <Text style={styles.bulletPoint}>• Email: legal@aimusicpromptr.com</Text>
          <Text style={styles.bulletPoint}>• Support: support@aimusicpromptr.com</Text>
          <Text style={styles.bulletPoint}>• Website: https://aimusicpromptr.com/contact</Text>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By using AI Music Prompter, you acknowledge that you have read and understood these Terms of Service and agree to be bound by them.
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
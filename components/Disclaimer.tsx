import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IconFallback from './IconFallback';

interface DisclaimerProps {
  onClose?: () => void;
}

export default function Disclaimer({ onClose }: DisclaimerProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Disclaimer</Text>
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <IconFallback name="close" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last updated: January 2024</Text>

          <Text style={styles.sectionTitle}>General Disclaimer</Text>
          <Text style={styles.paragraph}>
            The information contained in AI Music Prompter is for general information purposes only. 
            While we endeavor to keep the information up to date and correct, we make no representations 
            or warranties of any kind, express or implied, about the completeness, accuracy, reliability, 
            suitability, or availability of the information, products, services, or related graphics 
            contained in the app for any purpose.
          </Text>

          <Text style={styles.sectionTitle}>AI Music Generation Disclaimer</Text>
          <Text style={styles.paragraph}>
            AI Music Prompter is a tool designed to help users create prompts for third-party AI music 
            generation platforms. We do not generate music directly, nor do we guarantee the quality, 
            originality, or commercial viability of music generated using our prompts.
          </Text>

          <Text style={styles.subTitle}>Important Considerations:</Text>
          <Text style={styles.bulletPoint}>• Results may vary significantly between different AI platforms</Text>
          <Text style={styles.bulletPoint}>• We cannot guarantee the originality of AI-generated content</Text>
          <Text style={styles.bulletPoint}>• Commercial use rights depend on third-party platform terms</Text>
          <Text style={styles.bulletPoint}>• AI-generated music may inadvertently resemble existing works</Text>

          <Text style={styles.sectionTitle}>Third-Party Services Disclaimer</Text>
          <Text style={styles.paragraph}>
            Our app may contain links to or integrate with third-party AI music platforms such as Suno AI, 
            Udio, MusicGen, and others. We have no control over the nature, content, and availability of 
            these services. The inclusion of any links does not necessarily imply a recommendation or 
            endorse the views expressed within them.
          </Text>

          <Text style={styles.subTitle}>Third-Party Responsibilities:</Text>
          <Text style={styles.bulletPoint}>• Each platform has its own terms of service and usage policies</Text>
          <Text style={styles.bulletPoint}>• Pricing, features, and availability may change without notice</Text>
          <Text style={styles.bulletPoint}>• We are not responsible for third-party service interruptions</Text>
          <Text style={styles.bulletPoint}>• Quality and capabilities vary between platforms</Text>

          <Text style={styles.sectionTitle}>Educational Content Disclaimer</Text>
          <Text style={styles.paragraph}>
            The tutorials, guides, and educational content provided in our blog and app are for 
            informational purposes only. While we strive to provide accurate and up-to-date information, 
            the rapidly evolving nature of AI technology means that some information may become outdated.
          </Text>

          <Text style={styles.sectionTitle}>No Professional Advice</Text>
          <Text style={styles.paragraph}>
            The information provided through AI Music Prompter does not constitute professional advice. 
            We are not responsible for any decisions made based on the information provided in our app 
            or related materials.
          </Text>

          <Text style={styles.subTitle}>Areas Where Professional Advice May Be Needed:</Text>
          <Text style={styles.bulletPoint}>• Legal advice regarding copyright and intellectual property</Text>
          <Text style={styles.bulletPoint}>• Business advice for commercial music ventures</Text>
          <Text style={styles.bulletPoint}>• Technical advice for complex music production setups</Text>
          <Text style={styles.bulletPoint}>• Financial advice regarding music industry investments</Text>

          <Text style={styles.sectionTitle}>Limitation of Liability</Text>
          <Text style={styles.paragraph}>
            In no event will AI Music Prompter be liable for any loss or damage including, without 
            limitation, indirect or consequential loss or damage, or any loss or damage whatsoever 
            arising from loss of data or profits arising out of, or in connection with, the use of this app.
          </Text>

          <Text style={styles.sectionTitle}>Copyright and Intellectual Property</Text>
          <Text style={styles.paragraph}>
            While we provide tools to help create music prompts, users are responsible for ensuring 
            their use of AI-generated content complies with applicable copyright laws and platform terms.
          </Text>

          <Text style={styles.subTitle}>Copyright Considerations:</Text>
          <Text style={styles.bulletPoint}>• AI-generated music may inadvertently resemble existing copyrighted works</Text>
          <Text style={styles.bulletPoint}>• Users should verify originality before commercial use</Text>
          <Text style={styles.bulletPoint}>• Different jurisdictions have varying laws regarding AI-generated content</Text>
          <Text style={styles.bulletPoint}>• Platform-specific licensing terms apply to generated content</Text>

          <Text style={styles.sectionTitle}>Advertising Disclaimer</Text>
          <Text style={styles.paragraph}>
            AI Music Prompter may display advertisements from third-party advertising networks. 
            We do not endorse or take responsibility for the content of these advertisements or 
            the products/services they promote.
          </Text>

          <Text style={styles.subTitle}>Advertising Policies:</Text>
          <Text style={styles.bulletPoint}>• Ads are provided by third-party networks (Google AdSense, etc.)</Text>
          <Text style={styles.bulletPoint}>• Ad content is not controlled or endorsed by us</Text>
          <Text style={styles.bulletPoint}>• Users interact with ads at their own discretion</Text>
          <Text style={styles.bulletPoint}>• We may receive compensation for ad clicks or impressions</Text>

          <Text style={styles.sectionTitle}>Data and Privacy</Text>
          <Text style={styles.paragraph}>
            While we strive to protect user privacy and data, users should be aware that AI music 
            platforms may have their own data collection and usage policies. Please review the 
            privacy policies of any third-party services you use.
          </Text>

          <Text style={styles.sectionTitle}>Accuracy of Information</Text>
          <Text style={styles.paragraph}>
            The AI music industry is rapidly evolving, and information about platforms, features, 
            and capabilities may change frequently. We make every effort to keep our content current, 
            but cannot guarantee the accuracy of all information at all times.
          </Text>

          <Text style={styles.sectionTitle}>User Responsibility</Text>
          <Text style={styles.paragraph}>
            Users are responsible for:
          </Text>
          <Text style={styles.bulletPoint}>• Verifying information before making important decisions</Text>
          <Text style={styles.bulletPoint}>• Complying with all applicable laws and regulations</Text>
          <Text style={styles.bulletPoint}>• Respecting intellectual property rights</Text>
          <Text style={styles.bulletPoint}>• Using the service in accordance with our Terms of Service</Text>

          <Text style={styles.sectionTitle}>Changes to This Disclaimer</Text>
          <Text style={styles.paragraph}>
            We reserve the right to update this disclaimer at any time. Changes will be posted on 
            this page with an updated revision date. Your continued use of the service after any 
            changes constitutes acceptance of the new disclaimer.
          </Text>

          <Text style={styles.sectionTitle}>Contact Information</Text>
          <Text style={styles.paragraph}>
            If you have any questions about this disclaimer, please contact us at:
          </Text>
          <Text style={styles.bulletPoint}>• Email: legal@aimusicpromptr.com</Text>
          <Text style={styles.bulletPoint}>• Support: support@aimusicpromptr.com</Text>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              This disclaimer is designed to inform users about the limitations and responsibilities 
              associated with using AI Music Prompter. By using our service, you acknowledge that 
              you have read and understood this disclaimer.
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
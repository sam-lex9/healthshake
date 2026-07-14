import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, font, spacing } from '../theme';
import { ScreenHeader } from '../components/ui';
import { RootScreenProps } from '../navigation/types';

const EFFECTIVE_DATE = '1 July 2025';
const CONTACT_EMAIL = 'support@helpbridge.app';

function H2({ children }: { children: ReactNode }) {
  return <Text style={s.h2}>{children}</Text>;
}
function P({ children }: { children: ReactNode }) {
  return <Text style={s.p}>{children}</Text>;
}
function Li({ children }: { children: ReactNode }) {
  return (
    <View style={s.liRow}>
      <Text style={s.bullet}>•</Text>
      <Text style={s.liText}>{children}</Text>
    </View>
  );
}

export default function PrivacyScreen({ navigation }: RootScreenProps<'Privacy'>) {
  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <ScreenHeader title="Privacy Policy" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={s.h1}>Privacy Policy</Text>
        <Text style={s.effective}>Effective date: {EFFECTIVE_DATE}</Text>

        <P>
          HelpBridge ("we", "our", "us") is committed to protecting your
          privacy. This policy explains what data we collect, how we use it,
          and your rights.
        </P>

        <H2>1. What We Collect</H2>
        <P>When you register and use HelpBridge, we collect:</P>
        <Li>Full name and profile information you provide.</Li>
        <Li>Mobile phone number (for authentication and identity verification).</Li>
        <Li>Email address (if you sign in with email).</Li>
        <Li>City and location (to show you relevant nearby posts).</Li>
        <Li>Posts, messages, and responses you create in the app.</Li>
        <Li>Device push notification token (to deliver in-app and push notifications).</Li>
        <Li>App usage data such as screens visited and features used.</Li>

        <H2>2. What We Do NOT Collect</H2>
        <Li>We do not collect or store payment or financial information of any kind.</Li>
        <Li>We do not track your precise GPS location continuously.</Li>
        <Li>We do not sell your data to third parties.</Li>
        <Li>We do not use your data for targeted advertising.</Li>

        <H2>3. How We Use Your Data</H2>
        <Li>To create and manage your account.</Li>
        <Li>To show you community posts relevant to your city.</Li>
        <Li>To deliver notifications about activity on your posts and messages.</Li>
        <Li>To moderate content and ensure community safety.</Li>
        <Li>To improve app features and fix bugs.</Li>

        <H2>4. Data Storage</H2>
        <P>
          Your data is stored securely in Google Firebase (Cloud Firestore and
          Firebase Authentication), with servers located in Asia South 1
          (Mumbai, India). Firebase is compliant with GDPR and industry
          security standards.
        </P>

        <H2>5. Sharing Your Data</H2>
        <P>
          We do not sell or share your personal data with third parties except:
        </P>
        <Li>When required by law or a court order.</Li>
        <Li>To prevent fraud or protect the safety of users.</Li>
        <Li>With service providers (Firebase/Google) strictly to operate the app.</Li>
        <P>
          Your name and city are visible to other users on posts and responses
          you create. Your phone number and email are never shown publicly.
        </P>

        <H2>6. Push Notifications</H2>
        <P>
          With your permission, we send push notifications when someone responds
          to your post or sends you a message. You can disable this at any time
          in your device Settings or in the app's Settings screen.
        </P>

        <H2>7. Data Retention</H2>
        <P>
          We retain your data for as long as your account is active. If you
          delete your account, we will delete your personal data within 30 days,
          except where we are legally required to retain it.
        </P>

        <H2>8. Your Rights</H2>
        <P>You have the right to:</P>
        <Li>Access the personal data we hold about you.</Li>
        <Li>Correct inaccurate data.</Li>
        <Li>Request deletion of your account and data.</Li>
        <Li>Opt out of non-essential communications.</Li>
        <P>
          To exercise these rights, contact us at {CONTACT_EMAIL}.
        </P>

        <H2>9. Children's Privacy</H2>
        <P>
          HelpBridge is not intended for users under 18. We do not knowingly
          collect data from minors. If we become aware that a minor has
          registered, we will delete their account immediately.
        </P>

        <H2>10. Changes to This Policy</H2>
        <P>
          We may update this Privacy Policy from time to time. We will notify
          you via the app when we make material changes. Continued use of the
          app after changes constitutes acceptance of the updated policy.
        </P>

        <H2>11. Contact Us</H2>
        <P>
          If you have questions or concerns about this Privacy Policy, please
          contact us at {CONTACT_EMAIL}.
        </P>

        <View style={s.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.lg, paddingBottom: 60 },
  h1: { fontSize: font.h2, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  effective: { fontSize: font.small, color: colors.muted, marginBottom: spacing.lg },
  h2: { fontSize: font.body, fontWeight: '800', color: colors.text, marginTop: spacing.xl, marginBottom: spacing.sm },
  p: { fontSize: font.small, color: colors.subtext, lineHeight: 21, marginBottom: spacing.sm },
  liRow: { flexDirection: 'row', gap: 8, marginBottom: 6 },
  bullet: { color: colors.primary, fontWeight: '800', fontSize: font.small, lineHeight: 21 },
  liText: { flex: 1, fontSize: font.small, color: colors.subtext, lineHeight: 21 },
  spacer: { height: 20 },
});

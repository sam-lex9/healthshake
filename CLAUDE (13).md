import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius, spacing } from '../theme';
import { Avatar, Button, ScreenHeader } from '../components/ui';
import { useApp } from '../data/store';
import { RootScreenProps } from '../navigation/types';

type FieldProps = {
  label: string;
  value: string;
  onChangeText?: (t: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'phone-pad' | 'email-address';
  error?: string;
  readOnly?: boolean;
  note?: string;
};

function Field({ label, value, onChangeText, placeholder, keyboardType, error, readOnly, note }: FieldProps) {
  return (
    <View style={styles.fieldWrap}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {readOnly && (
          <View style={styles.readOnlyBadge}>
            <Ionicons name="lock-closed" size={10} color={colors.muted} />
            <Text style={styles.readOnlyText}>Cannot edit</Text>
          </View>
        )}
      </View>
      <TextInput
        style={[styles.input, readOnly && styles.inputReadOnly, !!error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        keyboardType={keyboardType ?? 'default'}
        editable={!readOnly}
        autoCapitalize={keyboardType === 'email-address' || keyboardType === 'phone-pad' ? 'none' : 'words'}
      />
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle" size={13} color={colors.urgent} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : note ? (
        <Text style={styles.note}>{note}</Text>
      ) : null}
    </View>
  );
}

export default function EditProfileScreen({ navigation }: RootScreenProps<'EditProfile'>) {
  const { user, updateUser } = useApp();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [city, setCity] = useState(user?.city ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!phone.replace(/\D/g, '') || phone.replace(/\D/g, '').length < 6)
      e.phone = 'Enter a valid mobile number.';
    if (!city.trim() || city.trim().length < 2) e.city = 'Please enter your city.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = () => {
    if (!validate()) return;
    updateUser({ name: name.trim(), phone: phone.trim(), city: city.trim() });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScreenHeader title="Edit Profile" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.avatarWrap}>
            <Avatar name={name || user?.name || 'You'} size={92} />
            <TouchableOpacity style={styles.camera} activeOpacity={0.85}>
              <Ionicons name="camera" size={16} color={colors.white} />
            </TouchableOpacity>
          </View>

          <View style={styles.requiredNote}>
            <Ionicons name="information-circle" size={14} color={colors.primary} />
            <Text style={styles.requiredNoteText}>
              Name, mobile number and city are required to post or respond.
            </Text>
          </View>

          <Field
            label="Full name *"
            value={name}
            onChangeText={(t) => { setName(t); setErrors((e) => ({ ...e, name: '' })); }}
            placeholder="Your full name"
            error={errors.name}
          />
          <Field
            label="Mobile number *"
            value={phone}
            onChangeText={(t) => { setPhone(t); setErrors((e) => ({ ...e, phone: '' })); }}
            placeholder="+91 98765 43210"
            keyboardType="phone-pad"
            error={errors.phone}
            note="Used for identity — not shown publicly."
          />
          <Field
            label="City *"
            value={city}
            onChangeText={(t) => { setCity(t); setErrors((e) => ({ ...e, city: '' })); }}
            placeholder="e.g. Bhubaneswar"
            error={errors.city}
            note="Your city determines which posts you see."
          />
          <Field
            label="Email"
            value={user?.email ?? ''}
            readOnly
            keyboardType="email-address"
            note="Email is linked to your account and cannot be changed here."
          />
        </ScrollView>

        <View style={styles.footer}>
          <Button title="Save Changes" onPress={save} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.lg, paddingBottom: 20 },
  avatarWrap: { alignSelf: 'center', marginBottom: spacing.lg },
  camera: {
    position: 'absolute', right: -2, bottom: -2, width: 32, height: 32,
    borderRadius: 16, backgroundColor: colors.primary, alignItems: 'center',
    justifyContent: 'center', borderWidth: 3, borderColor: colors.white,
  },
  requiredNote: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 6,
    backgroundColor: colors.primarySoft, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.lg,
  },
  requiredNoteText: { flex: 1, fontSize: font.tiny, color: colors.primaryDark, fontWeight: '600', lineHeight: 17 },
  fieldWrap: { marginBottom: spacing.lg },
  labelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.sm },
  label: { fontSize: font.small, fontWeight: '700', color: colors.text },
  readOnlyBadge: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  readOnlyText: { fontSize: font.tiny, color: colors.muted },
  input: {
    borderWidth: 1, borderColor: colors.border, borderRadius: radius.md,
    paddingHorizontal: spacing.md, height: 50, fontSize: font.body,
    color: colors.text, backgroundColor: colors.white,
  },
  inputReadOnly: { backgroundColor: colors.screen, color: colors.muted },
  inputError: { borderColor: colors.urgent },
  errorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  errorText: { fontSize: font.tiny, color: colors.urgent, fontWeight: '600' },
  note: { fontSize: font.tiny, color: colors.muted, marginTop: 4, lineHeight: 16 },
  footer: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border },
});

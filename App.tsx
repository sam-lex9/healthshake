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
import { Button } from '../components/ui';
import { LocationPicker } from '../components/LocationPicker';
import { useApp } from '../data/store';
import { CATEGORIES, Urgency } from '../types';

const URGENCIES: Urgency[] = ['Normal', 'Urgent', 'Emergency'];

export default function CreateRequestScreen({ navigation }: any) {
  const { user, createRequest, profileComplete, missingProfileFields } = useApp();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>('');
  const [city, setCity] = useState(user?.city || '');
  const [area, setArea] = useState('');
  const [locOpen, setLocOpen] = useState(false);
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [urgency, setUrgency] = useState<Urgency>('Normal');
  const [error, setError] = useState<string | null>(null);
  const [capacity, setCapacity] = useState(1);

  // Show people-count picker for social/group categories
  const isGroupCategory = ['Events & Parties', 'Volunteer', 'Fitness', 'Tutoring & Classes'].includes(category);

  const submit = () => {
    if (!profileComplete) {
      setError(`Complete your profile first. Missing: ${missingProfileFields.join(', ')}.`);
      return;
    }
    if (title.trim().length < 3) {
      setError('Please write a short title (at least 3 characters).');
      return;
    }
    const req = createRequest({
      title: title.trim(),
      description: description.trim() || 'No extra details provided.',
      category: category || 'Other',
      city,
      area: area.trim() || undefined,
      budget: budget ? Number(budget.replace(/\D/g, '')) : undefined,
      urgency,
      capacity: capacity > 1 ? capacity : undefined,
    });
    navigation.replace('RequestDetail', { id: req.id });
  };

  const urgencyStyle = (u: Urgency, active: boolean) => {
    const map = {
      Normal: { fg: colors.normal, bg: colors.normalSoft },
      Urgent: { fg: colors.urgent, bg: colors.urgentSoft },
      Emergency: { fg: colors.emergency, bg: colors.emergencySoft },
    }[u];
    return {
      backgroundColor: active ? map.bg : colors.white,
      borderColor: active ? map.fg : colors.border,
      color: active ? map.fg : colors.subtext,
    };
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create Post</Text>
        <Text style={styles.headerSub}>Ask for anything from your community</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Profile incomplete warning */}
          {!profileComplete && (
            <TouchableOpacity
              style={styles.profileGate}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('EditProfile')}
            >
              <Ionicons name="person-circle-outline" size={22} color={colors.urgent} />
              <View style={{ flex: 1 }}>
                <Text style={styles.gateTitle}>Complete your profile first</Text>
                <Text style={styles.gateSub}>
                  Missing: {missingProfileFields.join(', ')}
                </Text>
              </View>
              <Text style={styles.gateCta}>Fix →</Text>
            </TouchableOpacity>
          )}

          {/* Title */}
          <Text style={styles.label}>What's your post about?</Text>
          <TextInput
            style={styles.titleInput}
            placeholder="e.g. Need a plumber today / Hosting a rooftop party"
            placeholderTextColor={colors.muted}
            value={title}
            onChangeText={(t) => {
              setTitle(t);
              if (error) setError(null);
            }}
            multiline
          />

          {/* Category grid */}
          <Text style={[styles.label, { marginTop: spacing.xl }]}>Category</Text>
          <View style={styles.catWrap}>
            {CATEGORIES.map((c) => {
              const active = c.label === category;
              return (
                <TouchableOpacity
                  key={c.label}
                  style={[
                    styles.catChip,
                    active && { backgroundColor: c.color, borderColor: c.color },
                  ]}
                  activeOpacity={0.85}
                  onPress={() => setCategory(c.label)}
                >
                  <Ionicons
                    name={c.icon as any}
                    size={15}
                    color={active ? colors.white : c.color}
                  />
                  <Text style={[styles.catText, active && { color: colors.white }]}>
                    {c.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Location */}
          <Text style={[styles.label, { marginTop: spacing.xl }]}>Location</Text>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setLocOpen(true)}
            activeOpacity={0.8}
            testID="location-field"
          >
            <Ionicons name="location" size={18} color={colors.primary} />
            <Text style={styles.rowText}>{city}</Text>
            {area ? <Text style={styles.rowArea}>· {area}</Text> : null}
            <Ionicons name="chevron-down" size={18} color={colors.muted} />
          </TouchableOpacity>
          <Text style={styles.hint}>
            Everyone in {city} can see and respond to this post.
          </Text>

          {/* Area */}
          <Text style={[styles.label, { marginTop: spacing.lg }]}>
            Area / landmark <Text style={styles.optional}>(optional)</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Patia, near City Hospital"
            placeholderTextColor={colors.muted}
            value={area}
            onChangeText={setArea}
          />

          {/* Details */}
          <Text style={[styles.label, { marginTop: spacing.lg }]}>
            Details <Text style={styles.optional}>(optional)</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Add any details, timing, or instructions…"
            placeholderTextColor={colors.muted}
            value={description}
            onChangeText={setDescription}
            multiline
          />

          {/* Budget */}
          <Text style={[styles.label, { marginTop: spacing.lg }]}>
            Budget / Price <Text style={styles.optional}>(optional)</Text>
          </Text>
          <View style={styles.row}>
            <Text style={styles.rupee}>₹</Text>
            <TextInput
              style={[styles.rowText, { padding: 0 }]}
              placeholder="Leave empty to let people quote"
              placeholderTextColor={colors.muted}
              keyboardType="number-pad"
              value={budget}
              onChangeText={setBudget}
            />
          </View>

          {/* People needed — shown for group/event categories */}
          {isGroupCategory && (
            <>
              <Text style={[styles.label, { marginTop: spacing.lg }]}>
                How many people do you need?
              </Text>
              <View style={styles.capacityRow}>
                <TouchableOpacity
                  style={styles.capBtn}
                  onPress={() => setCapacity((c) => Math.max(1, c - 1))}
                  activeOpacity={0.8}
                >
                  <Ionicons name="remove" size={20} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.capValue}>{capacity}</Text>
                <TouchableOpacity
                  style={styles.capBtn}
                  onPress={() => setCapacity((c) => Math.min(100, c + 1))}
                  activeOpacity={0.8}
                >
                  <Ionicons name="add" size={20} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.capHint}>
                  {capacity === 1 ? 'Just one person' : `Up to ${capacity} people`}
                </Text>
              </View>
            </>
          )}

          {/* Urgency */}
          <Text style={[styles.label, { marginTop: spacing.lg }]}>Urgency</Text>
          <View style={styles.urgencyRow}>
            {URGENCIES.map((u) => {
              const active = u === urgency;
              const s = urgencyStyle(u, active);
              return (
                <TouchableOpacity
                  key={u}
                  style={[styles.urgencyBtn, { backgroundColor: s.backgroundColor, borderColor: s.borderColor }]}
                  onPress={() => setUrgency(u)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.urgencyText, { color: s.color }]}>{u}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          {error && (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle" size={15} color={colors.urgent} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}
          <Button title="Post to community" onPress={submit} testID="post-request" icon="megaphone" />
        </View>
      </KeyboardAvoidingView>

      <LocationPicker
        visible={locOpen}
        currentCity={city}
        title="Post location"
        subtitle="The city where this is happening — it can be anywhere"
        onClose={() => setLocOpen(false)}
        onSelect={(c, a) => {
          setCity(c);
          if (a) setArea(a);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text },
  headerSub: { fontSize: font.small, color: colors.muted, marginTop: 2 },
  content: { padding: spacing.lg, paddingBottom: 30 },
  label: { fontSize: font.small, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  optional: { color: colors.muted, fontWeight: '500' },
  titleInput: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingTop: 14,
    paddingBottom: 14,
    minHeight: 58,
    fontSize: font.h3,
    fontWeight: '600',
    color: colors.text,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 50,
    fontSize: font.body,
    color: colors.text,
  },
  textarea: { height: 92, paddingTop: spacing.md, textAlignVertical: 'top' },
  catWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    height: 38,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  catText: { fontSize: font.small, fontWeight: '700', color: colors.subtext },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 50,
    gap: 10,
  },
  rowText: { flex: 1, fontSize: font.body, color: colors.text },
  rowArea: { fontSize: font.small, color: colors.muted },
  rupee: { fontSize: font.body, color: colors.subtext, fontWeight: '800' },
  hint: { fontSize: font.small, color: colors.primaryDark, fontWeight: '600', marginTop: 8 },
  urgencyRow: { flexDirection: 'row', gap: 10 },
  urgencyBtn: {
    flex: 1,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  urgencyText: { fontSize: font.small, fontWeight: '700' },
  capacityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  capBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  capValue: {
    fontSize: font.h2,
    fontWeight: '800',
    color: colors.text,
    minWidth: 36,
    textAlign: 'center',
  },
  capHint: { flex: 1, fontSize: font.small, color: colors.muted, fontWeight: '600' },
  footer: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border, gap: spacing.sm },
  profileGate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.urgentSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.urgent + '33',
  },
  gateTitle: { fontSize: font.small, fontWeight: '800', color: colors.urgent },
  gateSub: { fontSize: font.tiny, color: colors.urgent, marginTop: 2, opacity: 0.85 },
  gateCta: { fontSize: font.small, fontWeight: '800', color: colors.urgent },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.urgentSoft,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  errorText: { flex: 1, color: colors.urgent, fontSize: font.small, fontWeight: '600' },
});

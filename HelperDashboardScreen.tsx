import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius, spacing } from '../theme';
import { CITIES } from '../data/cities';
import { detectCurrentPlace } from '../location';

export const LocationPicker: React.FC<{
  visible: boolean;
  currentCity?: string;
  title?: string;
  subtitle?: string;
  onClose: () => void;
  onSelect: (city: string, area?: string) => void;
}> = ({ visible, currentCity, title = 'Choose location', subtitle, onClose, onSelect }) => {
  const [query, setQuery] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset transient state each time the sheet opens.
  useEffect(() => {
    if (visible) {
      setQuery('');
      setError(null);
    }
  }, [visible]);

  const ALL_CITIES = 'All Cities';

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [ALL_CITIES, ...CITIES];
    const base = CITIES.filter((c) => c.toLowerCase().includes(q));
    // Allow a typed city that isn't in the preset list.
    if (!base.some((c) => c.toLowerCase() === q)) {
      return [query.trim(), ...base];
    }
    return base;
  }, [query]);

  const detect = async () => {
    setDetecting(true);
    setError(null);
    try {
      const place = await detectCurrentPlace();
      onSelect(place.city, place.area);
      onClose();
    } catch (e: any) {
      setError(e?.message ?? 'Could not detect your location.');
    } finally {
      setDetecting(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.sheet} edges={['bottom']}>
          <View style={styles.handle} />
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{title}</Text>
              {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            </View>
            <TouchableOpacity onPress={onClose} hitSlop={12}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.detectBtn}
            onPress={detect}
            disabled={detecting}
            activeOpacity={0.85}
            testID="detect-location"
          >
            {detecting ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <>
                <Ionicons name="navigate" size={18} color={colors.primary} />
                <Text style={styles.detectText}>Detect my location</Text>
              </>
            )}
          </TouchableOpacity>

          {error && (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle" size={15} color={colors.urgent} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <View style={styles.searchRow}>
            <Ionicons name="search" size={17} color={colors.muted} />
            <TextInput
              style={styles.search}
              placeholder="Search city"
              placeholderTextColor={colors.muted}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          <FlatList
            data={list}
            keyExtractor={(c) => c}
            keyboardShouldPersistTaps="handled"
            style={{ flexGrow: 0 }}
            contentContainerStyle={{ paddingBottom: spacing.lg }}
            renderItem={({ item }) => {
              const isAll = item === ALL_CITIES;
              const value = isAll ? '' : item;
              const active = isAll ? !currentCity : item === currentCity;
              return (
                <TouchableOpacity
                  style={styles.cityRow}
                  onPress={() => { onSelect(value); onClose(); }}
                  activeOpacity={0.7}
                  testID={`city-row-${item}`}
                >
                  <Ionicons
                    name={isAll ? 'globe-outline' : 'location-outline'}
                    size={18}
                    color={active ? colors.primary : colors.muted}
                  />
                  <Text style={[styles.cityText, active && { color: colors.primary, fontWeight: '800' }]}>
                    {item}
                  </Text>
                  {active && <Ionicons name="checkmark" size={18} color={colors.primary} />}
                </TouchableOpacity>
              );
            }}
            ListEmptyComponent={
              <Text style={styles.empty}>No matching city</Text>
            }
          />
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(8,18,28,0.45)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    maxHeight: '85%',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginTop: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  title: { fontSize: font.h3, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: font.small, color: colors.muted, marginTop: 2 },
  detectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
    marginBottom: spacing.md,
  },
  detectText: { color: colors.primaryDark, fontWeight: '700', fontSize: font.body },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.urgentSoft,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  errorText: { flex: 1, color: colors.urgent, fontSize: font.small, fontWeight: '600' },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.screen,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 46,
    marginBottom: spacing.sm,
  },
  search: { flex: 1, fontSize: font.body, color: colors.text },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cityText: { flex: 1, fontSize: font.body, color: colors.text, fontWeight: '600' },
  empty: { textAlign: 'center', color: colors.muted, paddingVertical: spacing.xl },
});

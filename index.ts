import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius, spacing } from '../theme';
import { useApp } from '../data/store';
import { CATEGORIES, sameCity } from '../types';
import { RequestCard } from '../components/RequestCard';
import { LocationPicker } from '../components/LocationPicker';
import { detectCurrentPlace } from '../location';

export default function HomeScreen({ navigation }: any) {
  const { requests, user, updateUser } = useApp();
  const [filter, setFilter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [locError, setLocError] = useState(false);
  const askedRef = useRef(false);

  const city = user?.city || '';
  const firstName = (user?.name || 'there').split(' ')[0];

  // Ask for location access on the home screen (once per install).
  useEffect(() => {
    (async () => {
      if (askedRef.current) return;
      askedRef.current = true;
      const done = await AsyncStorage.getItem('hb:locPrompted');
      if (done) return;
      await AsyncStorage.setItem('hb:locPrompted', '1');
      try {
        const place = await detectCurrentPlace();
        if (place.city) updateUser({ city: place.city });
      } catch {
        setLocError(true);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    return requests
      .filter((r) => r.status !== 'Done' && r.status !== 'Completed' && !r.hidden)
      .filter((r) => !city || sameCity(r.city, city))
      .filter((r) => filter === 'All' || r.category === filter)
      .filter(
        (r) =>
          !query.trim() ||
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.description.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [requests, filter, query, city]);

  const chips = ['All', ...CATEGORIES.map((c) => c.label)];

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* Hero */}
      <LinearGradient
        colors={[colors.heroFrom, colors.heroTo]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.heroTop}>
          <TouchableOpacity
            style={styles.locPill}
            activeOpacity={0.8}
            onPress={() => setPickerOpen(true)}
            testID="location-pill"
          >
            <Ionicons name="location" size={15} color={colors.white} />
            <Text style={styles.locText}>{city || 'All Cities'}</Text>
            <Ionicons name="chevron-down" size={14} color="rgba(255,255,255,0.8)" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.bell}
            hitSlop={8}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Ionicons name="notifications-outline" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>

        <Text style={styles.greeting}>Hi {firstName} 👋</Text>
        <Text style={styles.tagline}>What does your community need today?</Text>

        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            style={styles.search}
            placeholder="Search posts in your city"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      </LinearGradient>

      {locError && (
        <TouchableOpacity style={styles.locBanner} onPress={() => setPickerOpen(true)} activeOpacity={0.85}>
          <Ionicons name="location-outline" size={16} color={colors.primaryDark} />
          <Text style={styles.locBannerText}>Set your city to see nearby posts</Text>
          <Text style={styles.locBannerCta}>Choose</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={filtered}
        keyExtractor={(r) => r.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <FlatList
              data={chips}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(c) => c}
              contentContainerStyle={styles.chips}
              renderItem={({ item }) => {
                const active = item === filter;
                const meta = CATEGORIES.find((c) => c.label === item);
                return (
                  <TouchableOpacity
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setFilter(item)}
                    activeOpacity={0.8}
                  >
                    {meta && (
                      <Ionicons
                        name={meta.icon as any}
                        size={14}
                        color={active ? colors.white : meta.color}
                      />
                    )}
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
            <Text style={styles.sectionTitle}>
              {filter === 'All' ? 'Recent posts' : filter}{city ? ` in ${city}` : ' — all cities'}
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <RequestCard
            request={item}
            onPress={() => navigation.navigate('RequestDetail', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="people-outline" size={34} color={colors.primary} />
            </View>
            <Text style={styles.emptyText}>No posts {city ? `in ${city}` : 'yet'}</Text>
            <Text style={styles.emptyHint}>
              Be the first to post — tap the + button below.
            </Text>
          </View>
        }
      />

      <LocationPicker
        visible={pickerOpen}
        currentCity={city}
        title="Your location"
        subtitle="See posts from your community"
        onClose={() => setPickerOpen(false)}
        onSelect={(c) => {
          updateUser({ city: c });
          setLocError(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.screen },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  locPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
  },
  locText: { color: colors.white, fontWeight: '800', fontSize: font.small },
  bell: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: { color: colors.white, fontSize: font.h1, fontWeight: '800', marginTop: spacing.lg },
  tagline: { color: 'rgba(255,255,255,0.85)', fontSize: font.small, marginTop: 2 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    height: 48,
    borderRadius: radius.md,
    gap: 8,
  },
  search: { flex: 1, fontSize: font.body, color: colors.text },
  locBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.primarySoft,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  locBannerText: { flex: 1, color: colors.primaryDark, fontSize: font.small, fontWeight: '600' },
  locBannerCta: { color: colors.primary, fontWeight: '800', fontSize: font.small },
  list: { paddingHorizontal: spacing.lg, paddingBottom: 110 },
  chips: { paddingVertical: spacing.lg, gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: font.small, fontWeight: '700', color: colors.subtext },
  chipTextActive: { color: colors.white },
  sectionTitle: { fontSize: font.body, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  empty: { alignItems: 'center', paddingTop: 50, gap: 8, paddingHorizontal: spacing.xl },
  emptyIcon: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: colors.primarySoft,
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm,
  },
  emptyText: { color: colors.text, fontSize: font.h3, fontWeight: '800' },
  emptyHint: { color: colors.muted, fontSize: font.small, textAlign: 'center' },
});

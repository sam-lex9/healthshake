import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius, spacing } from '../theme';
import { useApp } from '../data/store';
import { timeAgo } from '../utils';

interface Notif {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  body: string;
  ts: number;
}

export default function NotificationsScreen() {
  const { requests } = useApp();

  // Derive notifications from request activity
  const notifs: Notif[] = [];
  requests.forEach((r) => {
    r.offers.forEach((o) =>
      notifs.push({
        id: `offer-${o.id}`,
        icon: 'hand-left',
        title: 'New response',
        body: `${o.helper.name} responded to "${r.title}"`,
        ts: o.createdAt,
      })
    );
    if (r.status === 'On the way')
      notifs.push({
        id: `otw-${r.id}`,
        icon: 'navigate',
        title: 'On the way',
        body: `Your request "${r.title}" is in progress`,
        ts: r.createdAt,
      });
    if (r.status === 'Done' || r.status === 'Completed')
      notifs.push({
        id: `done-${r.id}`,
        icon: 'checkmark-done',
        title: 'Request completed',
        body: `"${r.title}" was completed. Leave a rating!`,
        ts: r.createdAt,
      });
  });
  notifs.sort((a, b) => b.ts - a.ts);

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>
      <FlatList
        data={notifs}
        keyExtractor={(n) => n.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={44} color={colors.muted} />
            <Text style={styles.emptyText}>You're all caught up</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.iconWrap}>
              <Ionicons name={item.icon} size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
              <Text style={styles.time}>{timeAgo(item.ts)}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: font.body, fontWeight: '700', color: colors.text },
  body: { fontSize: font.small, color: colors.subtext, marginTop: 2, lineHeight: 19 },
  time: { fontSize: font.tiny, color: colors.muted, marginTop: 4 },
  empty: { alignItems: 'center', paddingTop: 80, gap: 10 },
  emptyText: { color: colors.muted, fontSize: font.body },
});

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius, shadow, spacing } from '../theme';
import { categoryMeta, HelpRequest } from '../types';
import { timeAgo, urgencyColor } from '../utils';
import { Avatar } from './ui';

export const RequestCard: React.FC<{
  request: HelpRequest;
  onPress: () => void;
}> = ({ request, onPress }) => {
  const u = urgencyColor(request.urgency);
  const cat = categoryMeta(request.category);
  const responses = request.offers.length;
  const completed = request.status === 'Done' || request.status === 'Completed';

  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.card} onPress={onPress} testID={`post-${request.id}`}>
      {/* top: category + urgency */}
      <View style={styles.top}>
        <View style={styles.catRow}>
          <View style={[styles.catIcon, { backgroundColor: cat.color + '1A' }]}>
            <Ionicons name={cat.icon as any} size={15} color={cat.color} />
          </View>
          <Text style={[styles.catLabel, { color: cat.color }]}>{cat.label}</Text>
        </View>
        {request.urgency !== 'Normal' && !completed && (
          <View style={[styles.urgentPill, { backgroundColor: u.bg }]}>
            <Text style={[styles.urgentText, { color: u.fg }]}>{request.urgency}</Text>
          </View>
        )}
        {completed && (
          <View style={[styles.urgentPill, { backgroundColor: colors.screen }]}>
            <Text style={[styles.urgentText, { color: colors.muted }]}>Completed</Text>
          </View>
        )}
      </View>

      <Text style={styles.title} numberOfLines={2}>{request.title}</Text>
      {request.description ? (
        <Text style={styles.desc} numberOfLines={2}>{request.description}</Text>
      ) : null}

      <View style={styles.metaRow}>
        <Ionicons name="location-outline" size={13} color={colors.muted} />
        <Text style={styles.meta} numberOfLines={1}>
          {request.area ? `${request.area}, ` : ''}{request.city}
        </Text>
        <Text style={styles.dot}>·</Text>
        <Text style={styles.meta}>{timeAgo(request.createdAt)}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View style={styles.owner}>
          <Avatar name={request.ownerName} size={26} />
          <Text style={styles.ownerName} numberOfLines={1}>{request.ownerName}</Text>
        </View>
        <View style={styles.footerRight}>
          {responses > 0 && (
            <View style={styles.respPill}>
              <Ionicons name="chatbubble-ellipses" size={12} color={colors.primaryDark} />
              <Text style={styles.respText}>{responses}</Text>
            </View>
          )}
          <Text style={styles.budget}>
            {request.budget != null ? `₹${request.budget}` : 'Open price'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.soft,
  },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  catIcon: { width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  catLabel: { fontSize: font.tiny, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.3 },
  urgentPill: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: radius.pill },
  urgentText: { fontSize: font.tiny, fontWeight: '800' },
  title: { fontSize: font.h3, fontWeight: '800', color: colors.text, marginTop: spacing.md, lineHeight: 23 },
  desc: { fontSize: font.small, color: colors.subtext, marginTop: 4, lineHeight: 19 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm, gap: 4 },
  meta: { fontSize: font.tiny, color: colors.muted },
  dot: { color: colors.muted, fontSize: font.tiny },
  divider: { height: 1, backgroundColor: colors.border, marginTop: spacing.md },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  owner: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  ownerName: { fontSize: font.small, color: colors.subtext, fontWeight: '600', flexShrink: 1 },
  footerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  respPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  respText: { fontSize: font.tiny, fontWeight: '800', color: colors.primaryDark },
  budget: { fontSize: font.body, fontWeight: '800', color: colors.primaryDark },
});

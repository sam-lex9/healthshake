import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius, shadow, spacing } from '../theme';
import { initials } from '../utils';

export const Button: React.FC<{
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  testID?: string;
}> = ({ title, onPress, variant = 'primary', disabled, loading, icon, style, testID }) => {
  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      testID={testID}
      disabled={disabled || loading}
      style={[
        styles.btn,
        isPrimary && styles.btnPrimary,
        isOutline && styles.btnOutline,
        variant === 'ghost' && styles.btnGhost,
        (disabled || loading) && { opacity: 0.5 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.white : colors.primary} />
      ) : (
        <View style={styles.btnRow}>
          {icon && (
            <Ionicons
              name={icon}
              size={18}
              color={isPrimary ? colors.white : colors.primary}
              style={{ marginRight: 8 }}
            />
          )}
          <Text
            style={[
              styles.btnText,
              { color: isPrimary ? colors.white : colors.primary },
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export const Card: React.FC<{ children: React.ReactNode; style?: ViewStyle }> = ({
  children,
  style,
}) => <View style={[styles.card, style]}>{children}</View>;

export const Tag: React.FC<{
  label: string;
  fg: string;
  bg: string;
  style?: ViewStyle;
}> = ({ label, fg, bg, style }) => (
  <View style={[styles.tag, { backgroundColor: bg }, style]}>
    <Text style={[styles.tagText, { color: fg }]}>{label}</Text>
  </View>
);

export const Avatar: React.FC<{ name: string; size?: number; uri?: string }> = ({
  name,
  size = 44,
}) => (
  <View
    style={[
      styles.avatar,
      { width: size, height: size, borderRadius: size / 2 },
    ]}
  >
    <Text style={[styles.avatarText, { fontSize: size * 0.36 }]}>
      {initials(name)}
    </Text>
  </View>
);

export const Stars: React.FC<{ rating: number; size?: number; showNum?: boolean }> = ({
  rating,
  size = 13,
  showNum = true,
}) => (
  <View style={styles.starRow}>
    <Ionicons name="star" size={size} color={colors.star} />
    {showNum && <Text style={[styles.starNum, { fontSize: size }]}>{rating}</Text>}
  </View>
);

export const Divider: React.FC<{ style?: ViewStyle }> = ({ style }) => (
  <View style={[styles.divider, style]} />
);

export const Field: React.FC<{
  label: string;
  children: React.ReactNode;
  optional?: boolean;
}> = ({ label, children, optional }) => (
  <View style={{ marginBottom: spacing.lg }}>
    <Text style={styles.fieldLabel}>
      {label}
      {optional ? <Text style={{ color: colors.muted }}> (Optional)</Text> : null}
    </Text>
    {children}
  </View>
);

export const SectionLabel: React.FC<{ text: string; style?: TextStyle }> = ({
  text,
  style,
}) => <Text style={[styles.sectionLabel, style]}>{text}</Text>;

export const ScreenHeader: React.FC<{
  title: string;
  onBack?: () => void;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRight?: () => void;
}> = ({ title, onBack, rightIcon, onRight }) => (
  <View style={styles.header}>
    {onBack ? (
      <TouchableOpacity onPress={onBack} hitSlop={12} style={styles.headerSide}>
        <Ionicons name="chevron-back" size={26} color={colors.text} />
      </TouchableOpacity>
    ) : (
      <View style={styles.headerSide} />
    )}
    <Text style={styles.headerTitle} numberOfLines={1}>
      {title}
    </Text>
    {rightIcon ? (
      <TouchableOpacity onPress={onRight} hitSlop={12} style={styles.headerSideRight}>
        <Ionicons name={rightIcon} size={22} color={colors.text} />
      </TouchableOpacity>
    ) : (
      <View style={styles.headerSide} />
    )}
  </View>
);

export const ListRow: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  danger?: boolean;
  last?: boolean;
  right?: React.ReactNode;
  onPress?: () => void;
}> = ({ icon, label, value, danger, last, right, onPress }) => (
  <TouchableOpacity
    style={[styles.listRow, last && { borderBottomWidth: 0 }]}
    activeOpacity={onPress ? 0.6 : 1}
    onPress={onPress}
  >
    <View style={[styles.listIcon, danger && { backgroundColor: colors.urgentSoft }]}>
      <Ionicons name={icon} size={18} color={danger ? colors.urgent : colors.primary} />
    </View>
    <Text style={[styles.listLabel, danger && { color: colors.urgent }]}>{label}</Text>
    {value ? <Text style={styles.listValue}>{value}</Text> : null}
    {right ?? (onPress ? (
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    ) : null)}
  </TouchableOpacity>
);

export const EmptyState: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
}> = ({ icon, title, subtitle }) => (
  <View style={styles.emptyState}>
    <View style={styles.emptyIcon}>
      <Ionicons name={icon} size={36} color={colors.muted} />
    </View>
    <Text style={styles.emptyTitle}>{title}</Text>
    {subtitle ? <Text style={styles.emptySubtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  btn: {
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  btnRow: { flexDirection: 'row', alignItems: 'center' },
  btnPrimary: { backgroundColor: colors.primary },
  btnOutline: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  btnGhost: { backgroundColor: 'transparent', height: 40 },
  btnText: { fontSize: font.body, fontWeight: '700' },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  tagText: { fontSize: font.tiny, fontWeight: '700' },
  avatar: {
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.primaryDark, fontWeight: '800' },
  starRow: { flexDirection: 'row', alignItems: 'center' },
  starNum: { color: colors.text, fontWeight: '700', marginLeft: 3 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  fieldLabel: {
    fontSize: font.small,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  sectionLabel: {
    fontSize: font.small,
    fontWeight: '700',
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  headerSide: { width: 40 },
  headerSideRight: { width: 40, alignItems: 'flex-end' },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: font.h3,
    fontWeight: '800',
    color: colors.text,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  listIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listLabel: { flex: 1, fontSize: font.body, color: colors.text, fontWeight: '600' },
  listValue: { fontSize: font.small, color: colors.muted },
  emptyState: { alignItems: 'center', paddingTop: 70, paddingHorizontal: spacing.xl },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.screen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text, textAlign: 'center' },
  emptySubtitle: {
    fontSize: font.body,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 21,
  },
});

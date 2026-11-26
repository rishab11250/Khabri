/**
 * @file Semantic ImpactBadge pairing icon, accessible label, and tonal container per DESIGN_SYSTEM rules.
 */
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/components/Text';
import { getImpactMeta } from '@/theme/semantics';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    borderRadius: theme.radii.sm,
    borderCurve: 'continuous',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
});

/**
 * Renders a notice impact badge carrying both icon and label (never color-only).
 *
 * @param {object} props - Component props.
 * @param {'HIGH'|'MEDIUM'|'LOW'|string} [props.impact='LOW'] - Change impact tier.
 * @param {object|Array} [props.style] - Optional StyleSheet layout override.
 * @returns {JSX.Element} Impact badge pill.
 */
export function ImpactBadge({ impact = 'LOW', style }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const meta = getImpactMeta(impact, theme.colors);
  const colorRole =
    meta.key === 'HIGH' ? 'primary' : meta.key === 'MEDIUM' ? 'warning' : 'inkMuted';
  const label = t(meta.labelKey, { defaultValue: meta.fallbackLabel });

  return (
    <View
      accessible
      accessibilityLabel={`${t('gallery.impact', { defaultValue: 'Impact' })}: ${label}`}
      style={[styles.badge, { backgroundColor: meta.container }, style]}
    >
      <Ionicons name={meta.icon} size={14} color={meta.color} />
      <Text variant="caption" color={colorRole} weight="bold" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

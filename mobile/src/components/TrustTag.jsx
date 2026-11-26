/**
 * @file Deterministic TrustTag badge pairing icon, label, and tonal styling (`OFFICIAL`, `REPORTED`, `UNVERIFIED`).
 */
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/components/Text';
import { getTrustMeta } from '@/theme/semantics';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  tag: {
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
 * Renders a deterministic source trust badge combining glyph and localized text.
 *
 * @param {object} props - Component props.
 * @param {'OFFICIAL'|'REPORTED'|'UNVERIFIED'|string} [props.trust='UNVERIFIED'] - Trust verdict.
 * @param {object|Array} [props.style] - Optional StyleSheet layout override.
 * @returns {JSX.Element} Trust tag badge.
 */
export function TrustTag({ trust = 'UNVERIFIED', style }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const meta = getTrustMeta(trust, theme.colors);
  const colorRole =
    meta.key === 'OFFICIAL' ? 'tertiary' : meta.key === 'REPORTED' ? 'secondary' : 'inkMuted';
  const label = t(meta.labelKey, { defaultValue: meta.fallbackLabel });

  return (
    <View
      accessible
      accessibilityLabel={`${t('gallery.trust', { defaultValue: 'Trust' })}: ${label}`}
      style={[styles.tag, { backgroundColor: meta.container }, style]}
    >
      <Ionicons name={meta.icon} size={14} color={meta.color} />
      <Text variant="caption" color={colorRole} weight="bold" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

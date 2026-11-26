/**
 * @file Tabular CountdownPill conveying days remaining with urgency icon and semantic container.
 */
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: theme.radii.pill,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  compact: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
  },
  urgentBg: {
    backgroundColor: theme.colors.primaryContainer,
  },
  soonBg: {
    backgroundColor: theme.colors.warningContainer,
  },
  calmBg: {
    backgroundColor: theme.colors.secondaryContainer,
  },
});

function resolveCountdownMeta(daysLeft) {
  if (daysLeft <= 1) {
    return { bgKey: 'urgentBg', colorKey: 'primary', icon: 'alarm-outline' };
  }
  if (daysLeft <= 7) {
    return { bgKey: 'soonBg', colorKey: 'warning', icon: 'time-outline' };
  }
  return { bgKey: 'calmBg', colorKey: 'secondary', icon: 'calendar-outline' };
}

/**
 * Renders an urgency-coded countdown badge with tabular numerals and icon pairing.
 *
 * @param {object} props - Component props.
 * @param {number} props.daysLeft - Days remaining until the deadline (`0` for today, negative for overdue).
 * @param {string} [props.label] - Optional formatted countdown override string.
 * @param {'sm'|'md'} [props.size='md'] - Visual pill padding size.
 * @param {object|Array} [props.style] - Optional pill style override.
 * @returns {JSX.Element} Tabular countdown pill.
 */
export function CountdownPill({ daysLeft, label, size = 'md', style }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const meta = resolveCountdownMeta(daysLeft);

  const resolvedLabel =
    label ||
    (daysLeft < 0
      ? t('deadlines.passed', {
          count: Math.abs(daysLeft),
          defaultValue: `${Math.abs(daysLeft)}d ago`,
        })
      : daysLeft === 0
        ? t('deadlines.today', { defaultValue: 'Today' })
        : t('deadlines.daysLeft', { count: daysLeft, defaultValue: `${daysLeft}d left` }));

  return (
    <View style={[styles.pill, styles[meta.bgKey], size === 'sm' ? styles.compact : null, style]}>
      <Ionicons
        name={meta.icon}
        size={size === 'sm' ? 12 : 14}
        color={theme.colors[meta.colorKey]}
      />
      <Text variant="caption" color={meta.colorKey} weight="bold" tabular>
        {resolvedLabel}
      </Text>
    </View>
  );
}

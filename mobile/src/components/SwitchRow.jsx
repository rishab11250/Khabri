/**
 * @file Full-width accessible SwitchRow with selection haptics and optional description.
 */
import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, Switch, View } from 'react-native';

import { Text } from '@/components/Text';
import { triggerHaptic } from '@/lib/haptics';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: theme.touchTarget.minSize + theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  divider: {
    borderBottomWidth: theme.borders.hairline,
    borderBottomColor: theme.colors.outline,
  },
  disabled: {
    opacity: 0.45,
  },
  leading: {
    flexShrink: 0,
  },
  copy: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders a labelled settings toggle row with full-row tap target and selection haptics.
 *
 * @param {object} props - Component props.
 * @param {string} props.label - Primary setting title.
 * @param {string} [props.description] - Optional secondary explanatory copy.
 * @param {boolean} props.value - Current switch boolean state.
 * @param {Function} props.onValueChange - Handler called with `(nextBoolean)`.
 * @param {boolean} [props.disabled=false] - Disables switch interaction when true.
 * @param {string} [props.icon] - Optional leading Ionicons name.
 * @param {boolean} [props.divider=true] - Renders a bottom hairline separator when true.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element} Accessible toggle row element.
 */
export function SwitchRow({
  label,
  description,
  value,
  onValueChange,
  disabled = false,
  icon,
  divider = true,
  style,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  const trackColor = useMemo(
    () => ({
      false: theme.colors.surfaceVariant,
      true: theme.colors.primary,
    }),
    [theme.colors.primary, theme.colors.surfaceVariant],
  );

  const handleToggle = (nextValue) => {
    if (disabled) return;
    triggerHaptic('selection');
    onValueChange?.(nextValue);
  };

  return (
    <Pressable
      onPress={() => handleToggle(!value)}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: Boolean(value), disabled }}
      style={[
        styles.row,
        divider ? styles.divider : null,
        disabled ? styles.disabled : null,
        style,
      ]}
    >
      {icon ? (
        <View style={styles.leading}>
          <Ionicons name={icon} size={20} color={theme.colors.inkMuted} />
        </View>
      ) : null}
      <View style={styles.copy}>
        <Text variant="bodyLg" color="ink" weight="medium">
          {label}
        </Text>
        {description ? (
          <Text variant="caption" color="inkMuted">
            {description}
          </Text>
        ) : null}
      </View>
      <Switch
        value={Boolean(value)}
        onValueChange={handleToggle}
        disabled={disabled}
        trackColor={trackColor}
        thumbColor={value ? theme.colors.onPrimary : theme.colors.inkMuted}
        ios_backgroundColor={theme.colors.surfaceVariant}
      />
    </Pressable>
  );
}

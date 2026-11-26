/**
 * @file Accessible Chip and FilterChip primitives (`48dp` target height, optional icon and count badge).
 */
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { PressableScale } from '@/components/PressableScale';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  outer: {
    minHeight: theme.touchTarget.minSize,
    justifyContent: 'center',
  },
  pill: {
    minHeight: 40,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outlineStrong,
    backgroundColor: theme.colors.surface,
  },
  pillSelected: {
    backgroundColor: theme.colors.primaryContainer,
    borderColor: theme.colors.primary,
    borderWidth: theme.borders.rule,
  },
  pillTonal: {
    backgroundColor: theme.colors.surfaceVariant,
    borderColor: theme.colors.outline,
  },
  disabled: {
    opacity: 0.48,
  },
  countPill: {
    borderRadius: theme.radii.pill,
    paddingHorizontal: theme.spacing.xs,
    backgroundColor: theme.colors.surfaceVariant,
  },
  countPillSelected: {
    backgroundColor: theme.colors.primary,
  },
});

/**
 * Renders a static or interactive tag chip (e.g. citation pill, suggestion starter).
 *
 * @param {object} props - Component props.
 * @param {string} props.label - Visible chip text.
 * @param {string} [props.icon] - Optional Ionicons leading icon.
 * @param {Function} [props.onPress] - Optional tap callback.
 * @param {boolean} [props.disabled=false] - Disables tap interaction cleanly.
 * @param {object|Array} [props.style] - Optional layout override.
 * @returns {JSX.Element} Chip element.
 */
export function Chip({ label, icon, onPress, disabled = false, style }) {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  const inner = (
    <View style={[styles.pill, styles.pillTonal, disabled ? styles.disabled : null]}>
      {icon ? <Ionicons name={icon} size={15} color={theme.colors.ink} /> : null}
      <Text variant="label" color="ink" weight="medium" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );

  if (!onPress) {
    return <View style={[styles.outer, style]}>{inner}</View>;
  }

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      haptic="selection"
      onPress={onPress}
      style={[styles.outer, style]}
    >
      {inner}
    </PressableScale>
  );
}

/**
 * Renders a toggleable filter chip with `48dp` minimum hit area, checkmark/icon, and count badge.
 *
 * @param {object} props - Component props.
 * @param {string} props.label - Filter label text.
 * @param {boolean} [props.selected=false] - Active filter state.
 * @param {string} [props.icon] - Optional Ionicons glyph shown when unselected or alongside label.
 * @param {number} [props.count] - Optional tabular item count shown on chip.
 * @param {Function} [props.onPress] - Filter toggle callback.
 * @param {boolean} [props.disabled=false] - Disables toggle when true.
 * @param {object|Array} [props.style] - Optional layout override.
 * @returns {JSX.Element} Selectable FilterChip element.
 */
export function FilterChip({
  label,
  selected = false,
  icon,
  count,
  onPress,
  disabled = false,
  style,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const iconName = selected && !icon ? 'checkmark' : icon;
  const fgColor = selected ? theme.colors.primary : theme.colors.ink;

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      haptic="selection"
      onPress={onPress}
      style={[styles.outer, style]}
    >
      <View
        style={[
          styles.pill,
          selected ? styles.pillSelected : null,
          disabled ? styles.disabled : null,
        ]}
      >
        {iconName ? <Ionicons name={iconName} size={15} color={fgColor} /> : null}
        <Text
          variant="label"
          color={selected ? 'primary' : 'ink'}
          weight={selected ? 'bold' : 'medium'}
        >
          {label}
        </Text>
        {count !== undefined ? (
          <View style={[styles.countPill, selected ? styles.countPillSelected : null]}>
            <Text
              variant="caption"
              tabular
              color={selected ? 'onPrimary' : 'inkMuted'}
              weight="bold"
            >
              {count}
            </Text>
          </View>
        ) : null}
      </View>
    </PressableScale>
  );
}

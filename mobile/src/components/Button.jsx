/**
 * @file Accessible editorial Button component (`filled`, `tonal`, `outlined`, `text`, `icon`) with spring press and haptics.
 */
import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, View } from 'react-native';

import { PressableScale } from '@/components/PressableScale';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    minHeight: theme.touchTarget.minSize,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  sizeSm: {
    minHeight: theme.touchTarget.minSize,
    paddingHorizontal: theme.spacing.md,
  },
  sizeLg: {
    minHeight: 54,
    paddingHorizontal: theme.spacing.xl,
  },
  iconOnly: {
    minWidth: theme.touchTarget.minSize,
    minHeight: theme.touchTarget.minSize,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radii.pill,
  },
  fullWidth: {
    width: '100%',
  },
  variantFilled: {
    backgroundColor: theme.colors.primary,
    borderWidth: 0,
  },
  variantTonal: {
    backgroundColor: theme.colors.primaryContainer,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
  },
  variantOutlined: {
    backgroundColor: theme.colors.surface,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outlineStrong,
  },
  variantText: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    paddingHorizontal: theme.spacing.sm,
  },
  variantIcon: {
    backgroundColor: theme.colors.surfaceVariant,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
  },
  disabled: {
    opacity: 0.48,
  },
  textShrink: {
    flexShrink: 1,
  },
});

const VARIANT_CONFIG = {
  filled: { box: 'variantFilled', fgColor: 'onPrimary', haptic: 'light' },
  tonal: { box: 'variantTonal', fgColor: 'primary', haptic: 'selection' },
  outlined: { box: 'variantOutlined', fgColor: 'ink', haptic: 'selection' },
  text: { box: 'variantText', fgColor: 'primary', haptic: 'selection' },
  icon: { box: 'variantIcon', fgColor: 'ink', haptic: 'selection' },
};

/**
 * Renders a WCAG-compliant interactive button supporting five editorial variants and loading state.
 *
 * @param {object} props - Component props.
 * @param {string} [props.label] - Visible text label (also used as default accessibilityLabel).
 * @param {Function} [props.onPress] - Tap handler.
 * @param {'filled'|'tonal'|'outlined'|'text'|'icon'} [props.variant='filled'] - Button visual role.
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Height/padding preset (`>= 48dp`).
 * @param {string} [props.icon] - Leading Ionicons name (or sole icon for `'icon'` variant).
 * @param {string} [props.trailingIcon] - Optional trailing Ionicons glyph.
 * @param {boolean} [props.loading=false] - Displays ActivityIndicator and locks interaction.
 * @param {boolean} [props.disabled=false] - Disables taps and lowers contrast cleanly.
 * @param {boolean} [props.fullWidth=false] - Stretches container horizontally when true.
 * @param {'selection'|'light'|'success'|'warning'|'none'} [props.haptic] - Optional haptic override.
 * @param {string} [props.accessibilityLabel] - Explicit screen-reader label (required for `variant="icon"`).
 * @param {string} [props.accessibilityHint] - Additional accessibility guidance.
 * @param {object|Array} [props.style] - Optional StyleSheet override.
 * @returns {JSX.Element} Pressable themed button.
 */
export function Button({
  label,
  onPress,
  variant = 'filled',
  size = 'md',
  icon,
  trailingIcon,
  loading = false,
  disabled = false,
  fullWidth = false,
  haptic,
  accessibilityLabel,
  accessibilityHint,
  style,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.filled;
  const isBlocked = disabled || loading;
  const isIconOnly = variant === 'icon';
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;
  const fgHex = theme.colors[cfg.fgColor] || theme.colors.ink;

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isBlocked, busy: loading }}
      disabled={isBlocked}
      haptic={haptic ?? cfg.haptic}
      onPress={onPress}
      style={[
        styles.base,
        size === 'sm' ? styles.sizeSm : size === 'lg' ? styles.sizeLg : null,
        isIconOnly ? styles.iconOnly : null,
        fullWidth ? styles.fullWidth : null,
        styles[cfg.box],
        isBlocked ? styles.disabled : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={fgHex} />
      ) : icon ? (
        <Ionicons name={icon} size={iconSize} color={fgHex} />
      ) : null}

      {!isIconOnly && label ? (
        <View style={styles.textShrink}>
          <Text
            variant={size === 'sm' ? 'label' : 'body'}
            weight="bold"
            color={cfg.fgColor}
            align="center"
            numberOfLines={2}
          >
            {label}
          </Text>
        </View>
      ) : null}

      {!isIconOnly && !loading && trailingIcon ? (
        <Ionicons name={trailingIcon} size={iconSize} color={fgHex} />
      ) : null}
    </PressableScale>
  );
}

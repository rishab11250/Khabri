/**
 * @file Floating editorial Snackbar notification bar with optional Undo action and auto-dismiss timer.
 */
import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { triggerHaptic } from '@/lib/haptics';
import { durations } from '@/theme/motion';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    minHeight: theme.touchTarget.minSize,
    paddingLeft: theme.spacing.lg,
    paddingRight: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outlineStrong,
    ...theme.shadows.overlay,
  },
  toneDefault: {
    backgroundColor: theme.colors.surfaceVariant,
  },
  toneSuccess: {
    backgroundColor: theme.colors.tertiaryContainer,
  },
  toneWarning: {
    backgroundColor: theme.colors.warningContainer,
  },
  messageRow: {
    flex: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  messageText: {
    flex: 1,
    flexShrink: 1,
  },
});

const TONE_META = {
  default: { styleKey: 'toneDefault', colorKey: 'ink', icon: 'information-circle-outline' },
  success: { styleKey: 'toneSuccess', colorKey: 'tertiary', icon: 'checkmark-circle-outline' },
  warning: { styleKey: 'toneWarning', colorKey: 'warning', icon: 'alert-circle-outline' },
};

/**
 * Renders a dismissible status snackbar with optional action button (e.g. Undo).
 *
 * @param {object} props - Component props.
 * @param {boolean} props.visible - Controls whether the snackbar is mounted.
 * @param {string} props.message - Brief confirmation or feedback message.
 * @param {string} [props.actionLabel] - Optional action button text (such as "Undo").
 * @param {Function} [props.onAction] - Callback invoked when the action button is tapped.
 * @param {Function} [props.onDismiss] - Callback triggered when auto-dismiss elapses.
 * @param {number} [props.durationMs=4000] - Auto-dismiss delay in milliseconds; set `0` to persist.
 * @param {'default'|'success'|'warning'} [props.tone='default'] - Tonal surface role.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element | null} Animated snackbar view or `null` when hidden.
 */
export function Snackbar({
  visible,
  message,
  actionLabel,
  onAction,
  onDismiss,
  durationMs = 4000,
  tone = 'default',
  style,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible || !durationMs || !onDismiss) return undefined;
    const timer = setTimeout(onDismiss, durationMs);
    return () => clearTimeout(timer);
  }, [durationMs, onDismiss, visible]);

  if (!visible) {
    return null;
  }

  const meta = TONE_META[tone] || TONE_META.default;
  const entering = FadeInDown.duration(reducedMotion ? durations.reducedFade : durations.base);
  const exiting = FadeOutDown.duration(reducedMotion ? durations.reducedFade : durations.fast);

  const handleAction = () => {
    triggerHaptic('selection');
    onAction?.();
    onDismiss?.();
  };

  return (
    <Animated.View
      entering={entering}
      exiting={exiting}
      accessibilityRole="alert"
      style={[styles.bar, styles[meta.styleKey], style]}
    >
      <View style={styles.messageRow}>
        <Ionicons name={meta.icon} size={18} color={theme.colors[meta.colorKey]} />
        <Text variant="label" color={meta.colorKey} style={styles.messageText}>
          {message}
        </Text>
      </View>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={handleAction} variant="text" size="sm" />
      ) : null}
    </Animated.View>
  );
}

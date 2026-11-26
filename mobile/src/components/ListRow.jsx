/**
 * @file Accessible list row with optional leading/trailing slots, hairline divider, and swipe actions.
 */
import { Ionicons } from '@expo/vector-icons';
import { useCallback, useRef } from 'react';
import { Pressable, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';

import { PressableScale } from '@/components/PressableScale';
import { Text } from '@/components/Text';
import { triggerHaptic } from '@/lib/haptics';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  wrapper: {
    backgroundColor: theme.colors.surface,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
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
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  content: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  trailing: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    flexShrink: 0,
  },
  actionSlot: {
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 84,
    paddingHorizontal: theme.spacing.md,
  },
  actionInner: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },
  tonePrimary: {
    backgroundColor: theme.colors.primaryContainer,
  },
  toneSecondary: {
    backgroundColor: theme.colors.secondaryContainer,
  },
  toneTertiary: {
    backgroundColor: theme.colors.tertiaryContainer,
  },
  toneWarning: {
    backgroundColor: theme.colors.warningContainer,
  },
});

const ACTION_STYLE_KEY = {
  primary: 'tonePrimary',
  secondary: 'toneSecondary',
  tertiary: 'toneTertiary',
  warning: 'toneWarning',
};

const ACTION_COLOR_KEY = {
  primary: 'primary',
  secondary: 'secondary',
  tertiary: 'tertiary',
  warning: 'warning',
};

function SwipeActionButton({ action, progress, close }) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const tone = action.tone || 'primary';
  const colorKey = ACTION_COLOR_KEY[tone] || 'primary';

  const animStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.4, 1], [0.2, 0.85, 1]),
    transform: [{ scale: interpolate(progress.value, [0, 1], [0.9, 1]) }],
  }));

  const handlePress = () => {
    triggerHaptic(tone === 'warning' || tone === 'primary' ? 'light' : 'selection');
    close();
    action.onPress?.();
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={action.label}
      style={[styles.actionSlot, styles[ACTION_STYLE_KEY[tone] || 'tonePrimary']]}
    >
      <Animated.View style={[styles.actionInner, animStyle]}>
        {action.icon ? (
          <Ionicons name={action.icon} size={20} color={theme.colors[colorKey]} />
        ) : null}
        <Text variant="caption" color={colorKey} weight="bold" numberOfLines={1}>
          {action.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

function TrailingSlot({ trailing, styles }) {
  if (trailing === undefined || trailing === null) {
    return null;
  }
  const isPrimitive = typeof trailing === 'string' || typeof trailing === 'number';
  return (
    <View style={styles.trailing}>
      {isPrimitive ? (
        <Text variant="label" color="inkMuted" tabular>
          {String(trailing)}
        </Text>
      ) : (
        trailing
      )}
    </View>
  );
}

/**
 * Renders a standardized list row with 48dp+ touch height, leading/trailing slots, and optional swipe actions.
 *
 * @param {object} props - Component props.
 * @param {string} props.title - Primary row title.
 * @param {string} [props.subtitle] - Optional secondary description below the title.
 * @param {*} [props.leading] - Optional left element (e.g. `SourceAvatar` or icon).
 * @param {*|string} [props.trailing] - Optional right element or string value.
 * @param {Function} [props.onPress] - Optional press handler.
 * @param {boolean} [props.disabled=false] - Disables press interactions when true.
 * @param {boolean} [props.divider=true] - Renders a bottom hairline rule when true.
 * @param {{ label: string, icon?: string, tone?: 'primary'|'secondary'|'tertiary'|'warning', onPress: Function }} [props.leftAction] - Optional right-swipe reveal action.
 * @param {{ label: string, icon?: string, tone?: 'primary'|'secondary'|'tertiary'|'warning', onPress: Function }} [props.rightAction] - Optional left-swipe reveal action.
 * @param {string} [props.accessibilityLabel] - Screen reader label override.
 * @param {object|Array} [props.style] - Optional row container style override.
 * @returns {JSX.Element} Structured list row element.
 */
export function ListRow({
  title,
  subtitle,
  leading,
  trailing,
  onPress,
  disabled = false,
  divider = true,
  leftAction,
  rightAction,
  accessibilityLabel,
  style,
}) {
  const styles = useStyles(createStyles);
  const swipeableRef = useRef(null);
  const closeSwipeable = useCallback(() => swipeableRef.current?.close(), []);

  const renderLeftActions = useCallback(
    (progress) =>
      leftAction ? (
        <SwipeActionButton action={leftAction} progress={progress} close={closeSwipeable} />
      ) : null,
    [closeSwipeable, leftAction],
  );

  const renderRightActions = useCallback(
    (progress) =>
      rightAction ? (
        <SwipeActionButton action={rightAction} progress={progress} close={closeSwipeable} />
      ) : null,
    [closeSwipeable, rightAction],
  );

  const rowBody = (
    <View style={[styles.row, divider && styles.divider, disabled && styles.disabled, style]}>
      {leading ? <View style={styles.leading}>{leading}</View> : null}
      <View style={styles.content}>
        <Text variant="bodyLg" color="ink" weight="medium">
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" color="inkMuted">
            {subtitle}
          </Text>
        ) : null}
      </View>
      <TrailingSlot trailing={trailing} styles={styles} />
    </View>
  );

  const interactiveRow = onPress ? (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      haptic="selection"
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
    >
      {rowBody}
    </PressableScale>
  ) : (
    rowBody
  );

  if (!leftAction && !rightAction) {
    return <View style={styles.wrapper}>{interactiveRow}</View>;
  }

  return (
    <View style={styles.wrapper}>
      <ReanimatedSwipeable
        ref={swipeableRef}
        enabled={!disabled}
        friction={2}
        overshootLeft={false}
        overshootRight={false}
        renderLeftActions={leftAction ? renderLeftActions : undefined}
        renderRightActions={rightAction ? renderRightActions : undefined}
        onSwipeableWillOpen={() => triggerHaptic('selection')}
      >
        {interactiveRow}
      </ReanimatedSwipeable>
    </View>
  );
}

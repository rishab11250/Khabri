/**
 * @file Editorial screen Header (supports scroll-driven collapsing large title) and SectionHeader.
 */
import { View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';

import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  headerContainer: {
    backgroundColor: theme.colors.background,
    borderBottomWidth: theme.borders.hairline,
    borderBottomColor: theme.colors.outline,
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  topBar: {
    minHeight: theme.touchTarget.minSize,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  topBarSide: {
    minWidth: theme.touchTarget.minSize,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  topBarSideRight: {
    minWidth: theme.touchTarget.minSize,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  compactTitleWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  largeBlock: {
    gap: theme.spacing.xs,
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    borderBottomWidth: theme.borders.hairline,
    borderBottomColor: theme.colors.outline,
  },
  sectionCopy: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders an editorial page header with optional eyebrow dateline, accessory actions, and scroll collapse.
 *
 * @param {object} props - Component props.
 * @param {string} props.title - Main headline text.
 * @param {string} [props.eyebrow] - Small uppercase or dateline caption above the headline.
 * @param {string} [props.subtitle] - Optional supporting summary below the headline.
 * @param {*} [props.leftAction] - Optional leading control (typically an icon `Button`).
 * @param {*} [props.rightAction] - Optional trailing control (typically an icon or text `Button`).
 * @param {object} [props.scrollY] - Optional Reanimated `SharedValue<number>` driving title collapse on scroll.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element} Editorial screen header element.
 */
export function Header({
  title,
  eyebrow,
  subtitle,
  leftAction,
  rightAction,
  scrollY,
  compact = false,
  style,
}) {
  const styles = useStyles(createStyles);
  const reducedMotion = useReducedMotion();

  const largeStyle = useAnimatedStyle(() => {
    if (compact) {
      return { opacity: 0, maxHeight: 0 };
    }
    if (!scrollY) {
      return { opacity: 1 };
    }
    const y = scrollY.value;
    const opacity = interpolate(y, [0, 44], [1, 0], Extrapolation.CLAMP);
    const maxHeight = interpolate(y, [0, 64], [260, 0], Extrapolation.CLAMP);
    if (reducedMotion) {
      return { opacity, maxHeight };
    }
    return {
      opacity,
      maxHeight,
      transform: [{ translateY: interpolate(y, [0, 44], [0, -6], Extrapolation.CLAMP) }],
    };
  });

  const compactStyle = useAnimatedStyle(() => {
    if (compact) {
      return { opacity: 1 };
    }
    if (!scrollY) {
      return { opacity: 0 };
    }
    return {
      opacity: interpolate(scrollY.value, [20, 48], [0, 1], Extrapolation.CLAMP),
    };
  });

  const hasTopRow = Boolean(leftAction || rightAction || scrollY || compact);

  return (
    <View style={[styles.headerContainer, style]}>
      {hasTopRow ? (
        <View style={styles.topBar}>
          <View style={styles.topBarSide}>{leftAction}</View>
          {scrollY || compact ? (
            <Animated.View style={[styles.compactTitleWrap, compactStyle]}>
              <Text variant="title" color="ink" numberOfLines={1} align="center">
                {title}
              </Text>
            </Animated.View>
          ) : (
            <View style={styles.compactTitleWrap} />
          )}
          <View style={styles.topBarSideRight}>{rightAction}</View>
        </View>
      ) : null}

      {!compact ? (
        <Animated.View style={[styles.largeBlock, largeStyle]}>
          {eyebrow ? (
            <Text variant="caption" color="inkMuted" weight="bold">
              {eyebrow}
            </Text>
          ) : null}
          <Text variant="headlineLg" color="ink">
            {title}
          </Text>
          {subtitle ? (
            <Text variant="body" color="inkMuted">
              {subtitle}
            </Text>
          ) : null}
        </Animated.View>
      ) : null}
    </View>
  );
}

/**
 * Renders a section divider header with optional subtitle and trailing text action button.
 *
 * @param {object} props - Component props.
 * @param {string} props.title - Section heading text.
 * @param {string} [props.subtitle] - Optional clarifying line under the section title.
 * @param {string} [props.actionLabel] - Optional trailing action button text.
 * @param {Function} [props.onActionPress] - Handler invoked when pressing the action button.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element} Section header element.
 */
export function SectionHeader({ title, subtitle, actionLabel, onActionPress, style }) {
  const styles = useStyles(createStyles);

  return (
    <View style={[styles.sectionHeader, style]}>
      <View style={styles.sectionCopy}>
        <Text variant="title" color="ink">
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" color="inkMuted">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actionLabel && onActionPress ? (
        <Button label={actionLabel} onPress={onActionPress} variant="text" size="sm" />
      ) : null}
    </View>
  );
}

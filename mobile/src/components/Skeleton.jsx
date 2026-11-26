/**
 * @file Layout-matched Skeleton shimmer primitives and pre-composed CardSkeleton / RowSkeleton shapes.
 */
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Surface } from '@/components/Surface';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  block: {
    backgroundColor: theme.colors.surfaceVariant,
    overflow: 'hidden',
  },
  cardGap: {
    gap: theme.spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  rowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  rowLines: {
    flex: 1,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders a single shimmer placeholder block matching a radius and dimension token.
 *
 * @param {object} [props] - Component props.
 * @param {number|string} [props.width='100%'] - Placeholder width in dp or percentage string.
 * @param {number} [props.height=16] - Placeholder height in dp.
 * @param {number} [props.radius=8] - Corner radius in dp.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element} Animated placeholder block.
 */
export function Skeleton({ width = '100%', height = 16, radius = 8, style } = {}) {
  const styles = useStyles(createStyles);
  const reducedMotion = useReducedMotion();
  const pulse = useSharedValue(0.55);

  useEffect(() => {
    if (reducedMotion) {
      pulse.value = 0.7;
      return;
    }
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 850, easing: Easing.inOut(Easing.quad) }),
        withTiming(0.42, { duration: 850, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
      false,
    );
  }, [pulse, reducedMotion]);

  const shapeStyle = useMemo(
    () => ({
      width,
      height,
      borderRadius: radius,
      borderCurve: 'continuous',
    }),
    [height, radius, width],
  );

  const animStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
  }));

  return (
    <Animated.View
      style={[styles.block, shapeStyle, animStyle, style]}
      accessibilityElementsHidden
    />
  );
}

/**
 * Renders a Khabar notice card placeholder matching real card spacing and typography heights.
 *
 * @returns {JSX.Element} Card-shaped skeleton surface.
 */
export function CardSkeleton() {
  const styles = useStyles(createStyles);

  return (
    <Surface tone="surface" border="hairline" padding="md">
      <View style={styles.cardGap}>
        <View style={styles.cardHeader}>
          <Skeleton width={88} height={24} radius={999} />
          <Skeleton width={76} height={20} radius={999} />
        </View>
        <Skeleton width="92%" height={22} radius={8} />
        <Skeleton width="68%" height={22} radius={8} />
        <Skeleton width="100%" height={48} radius={12} />
        <Skeleton width="46%" height={14} radius={8} />
      </View>
    </Surface>
  );
}

/**
 * Renders a standardized list row skeleton placeholder with avatar, title, and subtitle shapes.
 *
 * @returns {JSX.Element} List-row shaped skeleton container.
 */
export function RowSkeleton() {
  const styles = useStyles(createStyles);

  return (
    <View style={styles.rowWrap}>
      <Skeleton width={40} height={40} radius={999} />
      <View style={styles.rowLines}>
        <Skeleton width="64%" height={16} radius={8} />
        <Skeleton width="42%" height={12} radius={8} />
      </View>
      <Skeleton width={44} height={20} radius={999} />
    </View>
  );
}

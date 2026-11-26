/**
 * @file Animated segmented onboarding ProgressSteps indicator replacing legacy StepBar.
 */
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/components/Text';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { durations, springs } from '@/theme/motion';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  wrapper: {
    gap: theme.spacing.xs,
  },
  trackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  segmentTrack: {
    flex: 1,
    height: 6,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surfaceVariant,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
    overflow: 'hidden',
  },
  segmentFill: {
    height: '100%',
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primary,
  },
});

function StepSegment({ active, reducedMotion }) {
  const styles = useStyles(createStyles);
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    const target = active ? 1 : 0;
    if (reducedMotion) {
      progress.value = withTiming(target, { duration: durations.reducedFade });
    } else {
      progress.value = withSpring(target, springs.snappy);
    }
  }, [active, progress, reducedMotion]);

  const fillStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scaleX: Math.max(0.01, progress.value) }],
  }));

  return (
    <View style={styles.segmentTrack}>
      <Animated.View style={[styles.segmentFill, fillStyle]} />
    </View>
  );
}

/**
 * Renders multi-step progress segments with tabular step count caption and spring transitions.
 *
 * @param {object} props - Component props.
 * @param {number} [props.totalSteps=4] - Total number of steps in the flow.
 * @param {number} [props.currentStep=1] - Active 1-based step index.
 * @param {string} [props.label] - Optional descriptive step counter label above the bar.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element} Progress steps bar component.
 */
export function ProgressSteps({ totalSteps = 4, currentStep = 1, label, style }) {
  const styles = useStyles(createStyles);
  const reducedMotion = useReducedMotion();
  const safeTotal = Math.max(1, totalSteps);
  const safeStep = Math.max(0, Math.min(safeTotal, currentStep));

  const segments = Array.from({ length: safeTotal }, (_, index) => index + 1);

  return (
    <View
      style={[styles.wrapper, style]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: safeTotal, now: safeStep }}
    >
      {label ? (
        <Text variant="caption" color="inkMuted" weight="medium" tabular>
          {label}
        </Text>
      ) : null}
      <View style={styles.trackRow}>
        {segments.map((stepNumber) => (
          <StepSegment
            key={stepNumber}
            active={stepNumber <= safeStep}
            reducedMotion={reducedMotion}
          />
        ))}
      </View>
    </View>
  );
}

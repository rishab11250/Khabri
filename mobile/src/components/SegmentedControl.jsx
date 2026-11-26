/**
 * @file Spring-animated SegmentedControl supporting multi-script labels and selection haptics.
 */
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/components/Text';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { triggerHaptic } from '@/lib/haptics';
import { durations, springs } from '@/theme/motion';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  track: {
    flexDirection: 'row',
    position: 'relative',
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
    padding: theme.spacing.xs,
    minHeight: theme.touchTarget.minSize + theme.spacing.xs,
  },
  disabled: {
    opacity: 0.45,
  },
  thumb: {
    position: 'absolute',
    top: theme.spacing.xs,
    bottom: theme.spacing.xs,
    left: theme.spacing.xs,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.sm,
    borderCurve: 'continuous',
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outlineStrong,
  },
  option: {
    flex: 1,
    minHeight: theme.touchTarget.minSize,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    zIndex: 1,
  },
});

/**
 * Renders an accessible segmented selector with a spring-animated active thumb.
 *
 * @param {object} props - Component props.
 * @param {Array<{ value: string, label: string, icon?: string }>} props.options - Ordered option segments.
 * @param {string} props.value - Currently selected option value.
 * @param {Function} props.onChange - Callback invoked with `(nextValue)` on segment selection.
 * @param {boolean} [props.disabled=false] - Disables selection interactions when true.
 * @param {string} [props.accessibilityLabel] - Screen reader group description.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element} Segmented selector view.
 */
export function SegmentedControl({
  options = [],
  value,
  onChange,
  disabled = false,
  accessibilityLabel,
  style,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const reducedMotion = useReducedMotion();
  const [trackWidth, setTrackWidth] = useState(0);

  const selectedIndex = Math.max(
    0,
    options.findIndex((item) => item.value === value),
  );
  const innerWidth = Math.max(0, trackWidth - theme.spacing.xs * 2);
  const segmentWidth = options.length > 0 ? innerWidth / options.length : 0;

  const translateX = useSharedValue(selectedIndex * segmentWidth);

  useEffect(() => {
    const target = selectedIndex * segmentWidth;
    if (reducedMotion || segmentWidth === 0) {
      translateX.value = withTiming(target, { duration: durations.reducedFade });
    } else {
      translateX.value = withSpring(target, springs.snappy);
    }
  }, [reducedMotion, segmentWidth, selectedIndex, translateX]);

  const thumbStyle = useAnimatedStyle(() => ({
    width: segmentWidth,
    transform: [{ translateX: translateX.value }],
  }));

  const handleSelect = (optionValue) => {
    if (disabled || optionValue === value) return;
    triggerHaptic('selection');
    onChange?.(optionValue);
  };

  return (
    <View
      style={[styles.track, disabled ? styles.disabled : null, style]}
      onLayout={(event) => setTrackWidth(event.nativeEvent.layout.width)}
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
    >
      {segmentWidth > 0 ? (
        <Animated.View style={[styles.thumb, thumbStyle]} pointerEvents="none" />
      ) : null}
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => handleSelect(option.value)}
            disabled={disabled}
            accessibilityRole="radio"
            accessibilityState={{ selected, disabled }}
            accessibilityLabel={option.label}
            style={styles.option}
          >
            {option.icon ? (
              <Ionicons
                name={option.icon}
                size={15}
                color={selected ? theme.colors.primary : theme.colors.inkMuted}
              />
            ) : null}
            <Text
              variant="label"
              color={selected ? 'ink' : 'inkMuted'}
              weight={selected ? 'bold' : 'medium'}
              align="center"
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/**
 * @file Shared UI-thread spring press wrapper (`0.98` scale) respecting Reduce Motion and haptics.
 */
import { Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { triggerHaptic } from '@/lib/haptics';
import { durations, interactionMotion, springs } from '@/theme/motion';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Wraps tappable elements with spring press compression (or 120ms fade when Reduce Motion is enabled).
 *
 * @param {object} props - Component props.
 * @param {Function} [props.onPress] - Press callback.
 * @param {boolean} [props.disabled=false] - Disables interaction and motion feedback.
 * @param {'selection'|'light'|'success'|'warning'|'none'} [props.haptic='none'] - Haptic feedback cue on press.
 * @param {number} [props.scaleTo] - Compressed press scale factor (defaults to `0.98`).
 * @param {object|Array} [props.style] - StyleSheet style or array applied to container.
 * @param {JSX.Element|JSX.Element[]} props.children - Interactive child content.
 * @returns {JSX.Element} Animated pressable container.
 */
export function PressableScale({
  onPress,
  disabled = false,
  haptic = 'none',
  scaleTo = interactionMotion.pressScale,
  style,
  children,
  ...rest
}) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const pressedOpacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: pressedOpacity.value,
  }));

  const handlePressIn = () => {
    if (disabled) return;
    if (reducedMotion) {
      pressedOpacity.value = withTiming(0.76, { duration: durations.reducedFade });
    } else {
      scale.value = withSpring(scaleTo, springs.snappy);
      pressedOpacity.value = withTiming(0.92, { duration: durations.instant });
    }
  };

  const handlePressOut = () => {
    if (reducedMotion) {
      pressedOpacity.value = withTiming(1, { duration: durations.reducedFade });
    } else {
      scale.value = withSpring(1, springs.snappy);
      pressedOpacity.value = withTiming(1, { duration: durations.fast });
    }
  };

  const handlePress = (event) => {
    if (disabled) return;
    if (haptic !== 'none') {
      triggerHaptic(haptic);
    }
    onPress?.(event);
  };

  return (
    <AnimatedPressable
      disabled={disabled}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, style]}
      {...rest}
    >
      {children}
    </AnimatedPressable>
  );
}

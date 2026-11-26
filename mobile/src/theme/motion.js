/**
 * Centralizes spring physics, duration tokens, easing curves, press scale, and staggered list entrance limits.
 */
import { Easing } from 'react-native-reanimated';

export const springs = {
  snappy: { damping: 20, stiffness: 300 },
  gentle: { damping: 18, stiffness: 180 },
};

export const durations = {
  instant: 100,
  fast: 160,
  base: 240,
  slow: 360,
  reducedFade: 120,
};

export const easing = {
  standard: Easing.bezier(0.2, 0, 0, 1),
};

export const interactionMotion = {
  pressScale: 0.98,
  staggerCap: 8,
  staggerStepMs: 35,
  staggerTranslateY: 10,
};

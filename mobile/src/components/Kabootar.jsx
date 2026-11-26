/**
 * @file Vector SVG Kabootar (messenger pigeon) mascot with five editorial poses and Reanimated motion.
 */
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme } from '@/theme/useTheme';

const VALID_POSES = new Set(['perched', 'flying', 'sleeping', 'alert', 'thinking']);

function resolvePose(pose, flap) {
  if (pose && VALID_POSES.has(pose)) return pose;
  return flap ? 'flying' : 'perched';
}

function PoseFlying({ palette }) {
  return (
    <G>
      <Path
        d="M16 32 C26 12, 46 18, 52 44 L24 44 Z"
        fill={palette.wingFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <Ellipse
        cx="50"
        cy="52"
        rx="22"
        ry="14"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M22 54 L10 48 L12 58 Z"
        fill={palette.badge}
        stroke={palette.stroke}
        strokeWidth="2"
      />
      <Path
        d="M42 48 C50 28, 66 28, 62 50 Z"
        fill={palette.wingFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <Circle
        cx="68"
        cy="40"
        r="11"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M78 39 L87 42 L78 44 Z"
        fill={palette.beak}
        stroke={palette.stroke}
        strokeWidth="1.8"
      />
      <Circle cx="71" cy="38" r="2.2" fill={palette.stroke} />
      <Rect
        x="62"
        y="55"
        width="16"
        height="12"
        rx="2"
        fill={palette.paper}
        stroke={palette.stroke}
        strokeWidth="2"
      />
      <Circle cx="70" cy="61" r="2.6" fill={palette.crest} />
    </G>
  );
}

function PosePerched({ palette }) {
  return (
    <G>
      <Line
        x1="20"
        y1="78"
        x2="76"
        y2="78"
        stroke={palette.stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Line
        x1="42"
        y1="68"
        x2="40"
        y2="78"
        stroke={palette.beak}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Line
        x1="54"
        y1="68"
        x2="54"
        y2="78"
        stroke={palette.beak}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Path
        d="M26 60 L14 66 L22 72 L34 65 Z"
        fill={palette.badge}
        stroke={palette.stroke}
        strokeWidth="2"
      />
      <Ellipse
        cx="46"
        cy="54"
        rx="18"
        ry="15"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M35 46 C47 42, 56 50, 48 63 C38 64, 32 56, 35 46 Z"
        fill={palette.wingFill}
        stroke={palette.stroke}
        strokeWidth="2"
      />
      <Circle
        cx="58"
        cy="34"
        r="11"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M55 23 L58 17 L62 23 Z"
        fill={palette.crest}
        stroke={palette.stroke}
        strokeWidth="1.6"
      />
      <Path
        d="M68 33 L77 36 L68 39 Z"
        fill={palette.beak}
        stroke={palette.stroke}
        strokeWidth="1.8"
      />
      <Circle cx="61" cy="32" r="2.2" fill={palette.stroke} />
      <Rect
        x="60"
        y="42"
        width="14"
        height="10"
        rx="2"
        fill={palette.paper}
        stroke={palette.stroke}
        strokeWidth="1.8"
      />
      <Circle cx="67" cy="47" r="2.2" fill={palette.crest} />
    </G>
  );
}

function PoseSleeping({ palette }) {
  return (
    <G>
      <Line
        x1="18"
        y1="76"
        x2="78"
        y2="76"
        stroke={palette.stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Ellipse
        cx="48"
        cy="60"
        rx="21"
        ry="14"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M34 54 C46 50, 56 58, 50 68 C39 69, 32 62, 34 54 Z"
        fill={palette.wingFill}
        stroke={palette.stroke}
        strokeWidth="2"
      />
      <Circle
        cx="60"
        cy="45"
        r="10.5"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M58 45 Q61 48 64 45"
        fill="none"
        stroke={palette.stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M70 45 L77 47 L70 49 Z"
        fill={palette.beak}
        stroke={palette.stroke}
        strokeWidth="1.6"
      />
      <Path
        d="M68 26 L75 26 L69 33 L76 33"
        fill="none"
        stroke={palette.badge}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M78 16 L83 16 L79 21 L84 21"
        fill="none"
        stroke={palette.crest}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
}

function PoseAlert({ palette }) {
  return (
    <G>
      <Line
        x1="20"
        y1="80"
        x2="76"
        y2="80"
        stroke={palette.stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Line
        x1="42"
        y1="68"
        x2="40"
        y2="80"
        stroke={palette.beak}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Line
        x1="53"
        y1="68"
        x2="54"
        y2="80"
        stroke={palette.beak}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Ellipse
        cx="46"
        cy="54"
        rx="17"
        ry="15"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M29 49 L18 40 L26 56 Z"
        fill={palette.wingFill}
        stroke={palette.stroke}
        strokeWidth="2"
      />
      <Circle
        cx="58"
        cy="31"
        r="11"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M53 20 L57 12 L61 20 Z"
        fill={palette.crest}
        stroke={palette.stroke}
        strokeWidth="1.6"
      />
      <Path
        d="M68 29 L78 27 L69 35 Z"
        fill={palette.beak}
        stroke={palette.stroke}
        strokeWidth="1.8"
      />
      <Circle cx="61" cy="29" r="2.6" fill={palette.crest} />
      <Line
        x1="78"
        y1="15"
        x2="78"
        y2="23"
        stroke={palette.crest}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <Circle cx="78" cy="27" r="1.8" fill={palette.crest} />
    </G>
  );
}

function PoseThinking({ palette }) {
  return (
    <G>
      <Line
        x1="20"
        y1="78"
        x2="74"
        y2="78"
        stroke={palette.stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Line
        x1="42"
        y1="68"
        x2="40"
        y2="78"
        stroke={palette.beak}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Line
        x1="53"
        y1="68"
        x2="53"
        y2="78"
        stroke={palette.beak}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Ellipse
        cx="45"
        cy="55"
        rx="18"
        ry="14"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M35 48 C46 44, 54 52, 47 64 C38 64, 33 57, 35 48 Z"
        fill={palette.wingFill}
        stroke={palette.stroke}
        strokeWidth="2"
      />
      <Circle
        cx="56"
        cy="35"
        r="11"
        fill={palette.bodyFill}
        stroke={palette.stroke}
        strokeWidth="2.4"
      />
      <Path
        d="M66 35 L74 35 L66 39 Z"
        fill={palette.beak}
        stroke={palette.stroke}
        strokeWidth="1.8"
      />
      <Circle cx="59" cy="32" r="2.2" fill={palette.stroke} />
      <Circle cx="70" cy="21" r="2.2" fill={palette.badge} />
      <Circle cx="77" cy="15" r="3" fill={palette.badge} />
      <Circle cx="84" cy="10" r="3.8" fill={palette.crest} />
    </G>
  );
}

const POSE_COMPONENT = {
  flying: PoseFlying,
  perched: PosePerched,
  sleeping: PoseSleeping,
  alert: PoseAlert,
  thinking: PoseThinking,
};

/**
 * Renders the Khabri carrier-pigeon SVG mascot in one of five named poses.
 *
 * @param {object} [props] - Component props.
 * @param {'perched'|'flying'|'sleeping'|'alert'|'thinking'} [props.pose] - Expressive pose key.
 * @param {number} [props.size=72] - Rendered square mascot dimension in dp.
 * @param {boolean} [props.flap=false] - Legacy boolean prop defaulting pose to `'flying'` when `'pose'` is omitted.
 * @param {object|Array} [props.style] - Optional outer wrapper style override.
 * @returns {JSX.Element} Animated vector mascot view.
 */
export function Kabootar({ pose, size = 72, flap = false, style } = {}) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const activePose = resolvePose(pose, flap);
  const floatValue = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion || (activePose !== 'flying' && activePose !== 'alert')) {
      floatValue.value = 0;
      return;
    }
    const duration = activePose === 'flying' ? 420 : 650;
    floatValue.value = withRepeat(
      withSequence(
        withTiming(-1, { duration, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
      false,
    );
  }, [activePose, floatValue, reducedMotion]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatValue.value * 4 }],
  }));

  const palette = {
    bodyFill: theme.colors.surfaceVariant,
    wingFill: theme.colors.secondaryContainer,
    stroke: theme.colors.ink,
    crest: theme.colors.primary,
    beak: theme.colors.warning,
    badge: theme.colors.secondary,
    paper: theme.colors.surface,
  };
  const PoseSvg = POSE_COMPONENT[activePose] || PosePerched;

  return (
    <View style={style} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Animated.View style={animStyle}>
        <Svg width={size} height={size} viewBox="0 0 96 96">
          <PoseSvg palette={palette} />
        </Svg>
      </Animated.View>
    </View>
  );
}

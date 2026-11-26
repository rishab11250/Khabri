/**
 * @file Tonal paper Surface and Card containers using hairline borders and continuous corners without heavy shadows.
 */
import { View } from 'react-native';

import { PressableScale } from '@/components/PressableScale';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  base: {
    borderRadius: theme.radii.lg,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  paddedNone: {
    padding: 0,
  },
  paddedSm: {
    padding: theme.spacing.md,
  },
  paddedMd: {
    padding: theme.spacing.lg,
  },
  paddedLg: {
    padding: theme.spacing.screen,
  },
  borderedHairline: {
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
  },
  borderedStrong: {
    borderWidth: theme.borders.rule,
    borderColor: theme.colors.outlineStrong,
  },
  borderedPrimary: {
    borderWidth: theme.borders.rule,
    borderColor: theme.colors.primary,
  },
});

const TONE_KEY = {
  background: 'background',
  surface: 'surface',
  surfaceVariant: 'surfaceVariant',
  primaryContainer: 'primaryContainer',
  secondaryContainer: 'secondaryContainer',
  tertiaryContainer: 'tertiaryContainer',
  warningContainer: 'warningContainer',
};

/**
 * Renders a flat tonal surface container respecting the theme palette and spacing grid.
 *
 * @param {object} props - Component props.
 * @param {'background'|'surface'|'surfaceVariant'|'primaryContainer'|'secondaryContainer'|'tertiaryContainer'|'warningContainer'} [props.tone='surface'] - Surface color token.
 * @param {'none'|'hairline'|'strong'|'primary'} [props.border='hairline'] - Border emphasis level.
 * @param {'none'|'sm'|'md'|'lg'} [props.padding='none'] - Internal padding preset.
 * @param {object|Array} [props.style] - Optional layout override.
 * @param {*} props.children - Nested surface content.
 * @returns {JSX.Element} Tonal surface view.
 */
export function Surface({
  tone = 'surface',
  border = 'hairline',
  padding = 'none',
  style,
  children,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const bg = theme.colors[TONE_KEY[tone] || 'surface'];

  const borderStyle =
    border === 'primary'
      ? styles.borderedPrimary
      : border === 'strong'
        ? styles.borderedStrong
        : border === 'hairline'
          ? styles.borderedHairline
          : null;

  const padStyle =
    padding === 'lg'
      ? styles.paddedLg
      : padding === 'md'
        ? styles.paddedMd
        : padding === 'sm'
          ? styles.paddedSm
          : styles.paddedNone;

  return (
    <View style={[styles.base, { backgroundColor: bg }, borderStyle, padStyle, style]}>
      {children}
    </View>
  );
}

/**
 * Renders a padded card (`16dp` default) optionally interactive with spring press feedback.
 *
 * @param {object} props - Component props.
 * @param {'surface'|'surfaceVariant'|'primaryContainer'|'secondaryContainer'|'tertiaryContainer'|'warningContainer'} [props.tone='surface'] - Card surface tone.
 * @param {'none'|'hairline'|'strong'|'primary'} [props.border='hairline'] - Border emphasis level.
 * @param {'none'|'sm'|'md'|'lg'} [props.padding='md'] - Card inner padding (`md` = `16dp`).
 * @param {Function} [props.onPress] - Optional press callback making the card interactive.
 * @param {string} [props.accessibilityLabel] - Screen-reader label when interactive.
 * @param {object|Array} [props.style] - Optional StyleSheet layout override.
 * @param {*} props.children - Card contents.
 * @returns {JSX.Element} Static or pressable Card element.
 */
export function Card({
  tone = 'surface',
  border = 'hairline',
  padding = 'md',
  onPress,
  accessibilityLabel,
  style,
  children,
}) {
  const content = (
    <Surface tone={tone} border={border} padding={padding} style={style}>
      {children}
    </Surface>
  );

  if (!onPress) {
    return content;
  }

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      haptic="selection"
      onPress={onPress}
    >
      {content}
    </PressableScale>
  );
}

/**
 * Defines Khabri's warm-paper tonal palettes (light/dark), semantic aliases, 4pt spacing, radii, and elevation rules.
 * Deliberately includes an alias layer (`card`, `accent`, `neem`, `haldi`, `neel`, `rule`) so existing
 * screens render cleanly throughout incremental phase-by-phase migration.
 */
export const lightPalette = {
  background: '#F7F4EE',
  surface: '#FFFFFF',
  surfaceVariant: '#EFEBE3',
  outline: '#D8D1C4',
  outlineStrong: '#8C8577',
  ink: '#1B1814',
  inkMuted: '#5C5649',
  primary: '#B91C3C',
  onPrimary: '#FFFFFF',
  primaryContainer: '#FCE4E7',
  secondary: '#27406B',
  secondaryContainer: '#E3E9F5',
  tertiary: '#1F6B4A',
  tertiaryContainer: '#DDF1E6',
  warning: '#8A5A00',
  warningContainer: '#FFF1CC',
  scrim: 'rgba(27, 24, 20, 0.48)',
};

export const darkPalette = {
  background: '#12100D',
  surface: '#1C1915',
  surfaceVariant: '#26221C',
  outline: '#3A352C',
  outlineStrong: '#8A8374',
  ink: '#F3EEE4',
  inkMuted: '#B5AD9D',
  primary: '#FF9AA8',
  onPrimary: '#4A0A18',
  primaryContainer: '#6B1428',
  secondary: '#AEC3F2',
  secondaryContainer: '#1E2A44',
  tertiary: '#8ED6AE',
  tertiaryContainer: '#17332A',
  warning: '#F2C14E',
  warningContainer: '#3A2C0C',
  scrim: 'rgba(0, 0, 0, 0.68)',
};

function withLegacyAliases(palette, isDark) {
  return {
    ...palette,
    card: palette.surface,
    surfaceAlt: palette.surfaceVariant,
    surfaceMuted: palette.surfaceVariant,
    muted: palette.inkMuted,
    accent: palette.primary,
    onAccent: palette.onPrimary,
    accentSoft: palette.primaryContainer,
    neel: palette.secondary,
    neelSoft: palette.secondaryContainer,
    neem: palette.tertiary,
    neemSoft: palette.tertiaryContainer,
    onNeem: isDark ? palette.background : palette.onPrimary,
    haldi: palette.warning,
    haldiSoft: palette.warningContainer,
    haldiInk: palette.ink,
    ruleSubtle: palette.outline,
    rule: palette.outlineStrong,
    inkSurface: isDark ? palette.surfaceVariant : palette.ink,
    onInkSurface: isDark ? palette.ink : palette.surface,
  };
}

export const lightColors = withLegacyAliases(lightPalette, false);

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  screen: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const radii = {
  none: 0,
  sm: 8,
  xs: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
};

export const borders = {
  hairline: 1,
  rule: 1.5,
  double: 2,
};

export const touchTarget = {
  minSize: 48,
};

export const shadows = {
  overlay: {
    shadowColor: '#1B1814',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 6,
  },
};

/**
 * Resolves the active design-token theme object for `'light'` or `'dark'` mode.
 *
 * @param {'light'|'dark'} colorScheme - Resolved system or user-selected color scheme.
 * @returns {{ scheme: 'light'|'dark', colors: object, spacing: object, radii: object, borders: object, touchTarget: object, shadows: object }} Theme token bundle.
 */
export function getTheme(colorScheme) {
  const isDark = colorScheme === 'dark';
  return {
    scheme: isDark ? 'dark' : 'light',
    colors: isDark ? withLegacyAliases(darkPalette, true) : lightColors,
    spacing,
    radii,
    borders,
    touchTarget,
    shadows,
  };
}

/**
 * @file Script-aware typography primitive enforcing UX4G line heights, tabular numerals, and theme colors.
 */
import { useMemo } from 'react';
import { Text as RNText } from 'react-native';

import { useSettingsStore } from '@/store/settings';
import { getFontFamilies, getScriptLineHeight, TEXT_VARIANTS } from '@/theme/typography';
import { useTheme } from '@/theme/useTheme';

function resolveFontFamily(fonts, role, weight) {
  if (weight === 'bold') {
    return role === 'headline' || role === 'headlineSemi' ? fonts.headline : fonts.bodyBold;
  }
  if (weight === 'medium') {
    return fonts.bodyMedium;
  }
  if (weight === 'regular') {
    return fonts.body;
  }
  return fonts[role] || fonts.body;
}

/**
 * Renders themed, accessible text with automatic Indic script line-height multipliers.
 *
 * @param {object} props - Component props.
 * @param {'display'|'headlineLg'|'headline'|'title'|'bodyLg'|'body'|'label'|'caption'} [props.variant='body'] - Type scale variant.
 * @param {string} [props.color='ink'] - Semantic key in `theme.colors` (or literal fallback if unmatched).
 * @param {'regular'|'medium'|'bold'} [props.weight] - Optional font-weight override.
 * @param {boolean} [props.tabular=false] - Enables `tabular-nums` alignment for counts and dates.
 * @param {'auto'|'left'|'center'|'right'} [props.align] - Horizontal text alignment.
 * @param {'en'|'hi'|'gu'} [props.lang] - Optional explicit script override for previews/cards.
 * @param {number} [props.numberOfLines] - Maximum rendered lines before ellipsis.
 * @param {number} [props.maxFontSizeMultiplier] - Upper OS accessibility font scale cap.
 * @param {object|Array} [props.style] - Optional StyleSheet composition array/object.
 * @param {*} props.children - Text content.
 * @returns {JSX.Element} Configured React Native Text element.
 */
export function Text({
  variant = 'body',
  color = 'ink',
  weight,
  tabular = false,
  align,
  lang,
  numberOfLines,
  maxFontSizeMultiplier,
  style,
  children,
  ...rest
}) {
  const theme = useTheme();
  const storeLang = useSettingsStore((s) => s.language);
  const activeLang = lang || storeLang || 'en';

  const computedStyle = useMemo(() => {
    const spec = TEXT_VARIANTS[variant] || TEXT_VARIANTS.body;
    const fonts = getFontFamilies(activeLang);
    return {
      fontSize: spec.fontSize,
      lineHeight: getScriptLineHeight(spec.lineHeight, activeLang),
      letterSpacing: spec.letterSpacing ?? 0,
      fontFamily: resolveFontFamily(fonts, spec.role, weight),
      color: theme.colors[color] || theme.colors.ink,
      ...(tabular ? { fontVariant: ['tabular-nums'] } : null),
      ...(align ? { textAlign: align } : null),
    };
  }, [activeLang, align, color, tabular, theme.colors, variant, weight]);

  return (
    <RNText
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      numberOfLines={numberOfLines}
      style={[computedStyle, style]}
      {...rest}
    >
      {children}
    </RNText>
  );
}

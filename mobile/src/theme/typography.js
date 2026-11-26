/**
 * Registers bundled Google Font faces (Fraunces + Noto Sans + Devanagari + Gujarati) and script-aware type scales.
 * Deliberately scales line-heights for Devanagari (`1.25x`) and Gujarati (`1.2x`) so tall matras and
 * stacked conjuncts never clip even at 200% OS font scale.
 */
import { Fraunces_600SemiBold, Fraunces_700Bold } from '@expo-google-fonts/fraunces';
import {
  NotoSans_400Regular,
  NotoSans_500Medium,
  NotoSans_700Bold,
} from '@expo-google-fonts/noto-sans';
import {
  NotoSansDevanagari_400Regular,
  NotoSansDevanagari_700Bold,
} from '@expo-google-fonts/noto-sans-devanagari';
import {
  NotoSansGujarati_400Regular,
  NotoSansGujarati_700Bold,
} from '@expo-google-fonts/noto-sans-gujarati';
import { NotoSerifDevanagari_700Bold } from '@expo-google-fonts/noto-serif-devanagari';
import { NotoSerifGujarati_700Bold } from '@expo-google-fonts/noto-serif-gujarati';

export const fontAssets = {
  Fraunces_600SemiBold,
  Fraunces_700Bold,
  NotoSans_400Regular,
  NotoSans_500Medium,
  NotoSans_700Bold,
  NotoSansDevanagari_400Regular,
  NotoSansDevanagari_700Bold,
  NotoSansGujarati_400Regular,
  NotoSansGujarati_700Bold,
  NotoSerifDevanagari_700Bold,
  NotoSerifGujarati_700Bold,
};

const LINE_HEIGHT_MULTIPLIER = {
  en: 1.0,
  gu: 1.2,
  hi: 1.25,
};

/**
 * Computes script-adjusted line height for Indic scripts per UX4G legibility guidance.
 *
 * @param {number} baseLineHeight - Latin baseline line height in dp.
 * @param {'en'|'hi'|'gu'} [language='en'] - Active UI/reading language code.
 * @returns {number} Rounded integer line height in dp.
 */
export function getScriptLineHeight(baseLineHeight, language = 'en') {
  const factor = LINE_HEIGHT_MULTIPLIER[language] ?? 1.0;
  return Math.ceil(baseLineHeight * factor);
}

/**
 * Returns script-matched font family names (`headline`, `headlineSemi`, `body`, `bodyMedium`, `bodyBold`).
 *
 * @param {'en'|'hi'|'gu'} [language='en'] - Active UI language code.
 * @returns {{ headline: string, headlineSemi: string, body: string, bodyMedium: string, bodyBold: string }} Font family map.
 */
export function getFontFamilies(language = 'en') {
  if (language === 'hi') {
    return {
      headline: 'NotoSerifDevanagari_700Bold',
      headlineSemi: 'NotoSerifDevanagari_700Bold',
      body: 'NotoSansDevanagari_400Regular',
      bodyMedium: 'NotoSansDevanagari_700Bold',
      bodyBold: 'NotoSansDevanagari_700Bold',
    };
  }
  if (language === 'gu') {
    return {
      headline: 'NotoSerifGujarati_700Bold',
      headlineSemi: 'NotoSerifGujarati_700Bold',
      body: 'NotoSansGujarati_400Regular',
      bodyMedium: 'NotoSansGujarati_700Bold',
      bodyBold: 'NotoSansGujarati_700Bold',
    };
  }
  return {
    headline: 'Fraunces_700Bold',
    headlineSemi: 'Fraunces_600SemiBold',
    body: 'NotoSans_400Regular',
    bodyMedium: 'NotoSans_500Medium',
    bodyBold: 'NotoSans_700Bold',
  };
}

export const TEXT_VARIANTS = {
  display: { fontSize: 32, lineHeight: 40, letterSpacing: -0.6, role: 'headline' },
  headlineLg: { fontSize: 26, lineHeight: 34, letterSpacing: -0.4, role: 'headline' },
  headline: { fontSize: 22, lineHeight: 30, letterSpacing: -0.25, role: 'headlineSemi' },
  title: { fontSize: 18, lineHeight: 26, letterSpacing: -0.15, role: 'bodyBold' },
  bodyLg: { fontSize: 16, lineHeight: 24, role: 'body' },
  body: { fontSize: 15, lineHeight: 22, role: 'body' },
  label: { fontSize: 13, lineHeight: 18, role: 'bodyMedium' },
  caption: { fontSize: 12, lineHeight: 16, role: 'body' },
};

export const typeScale = {
  ...TEXT_VARIANTS,
  masthead: TEXT_VARIANTS.display,
  leadTitle: TEXT_VARIANTS.headlineLg,
  section: TEXT_VARIANTS.title,
  tabular: { fontVariant: ['tabular-nums'] },
};

/**
 * @file Renders portal favicons cached via `expo-image` with deterministic tonal monogram fallback.
 */
import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const SIZES = { sm: 32, md: 40, lg: 48 };

const TONE_PAIRS = [
  ['primaryContainer', 'primary'],
  ['secondaryContainer', 'secondary'],
  ['tertiaryContainer', 'tertiary'],
  ['warningContainer', 'warning'],
];

const createStyles = (theme) => ({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
  },
  bgPrimary: { backgroundColor: theme.colors.primaryContainer },
  bgSecondary: { backgroundColor: theme.colors.secondaryContainer },
  bgTertiary: { backgroundColor: theme.colors.tertiaryContainer },
  bgWarning: { backgroundColor: theme.colors.warningContainer },
});

function pickSeedTone(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return TONE_PAIRS[hash % TONE_PAIRS.length];
}

function resolveFaviconUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return null;
    }
    return `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(parsed.hostname)}`;
  } catch {
    return null;
  }
}

/**
 * Displays a portal favicon (via `expo-image`) or deterministic monogram avatar when offline/local.
 *
 * @param {object} props - Component props.
 * @param {string} props.name - Portal, member, or Circle display name.
 * @param {string} [props.url] - Portal URL used to fetch a domain favicon.
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Fixed square dimension (`32`, `40`, or `48` dp).
 * @param {object|Array} [props.style] - Optional StyleSheet layout override.
 * @returns {JSX.Element} Square rounded avatar view.
 */
export function SourceAvatar({ name, url, size = 'md', style }) {
  const styles = useStyles(createStyles);
  const [imageError, setImageError] = useState(false);

  const dim = SIZES[size] || SIZES.md;
  const label = (name || 'K').trim();
  const initial = label.charAt(0).toUpperCase() || 'K';
  const [bgRole, fgRole] = useMemo(() => pickSeedTone(label), [label]);
  const faviconUri = useMemo(() => resolveFaviconUrl(url), [url]);

  const bgStyle =
    bgRole === 'primaryContainer'
      ? styles.bgPrimary
      : bgRole === 'secondaryContainer'
        ? styles.bgSecondary
        : bgRole === 'tertiaryContainer'
          ? styles.bgTertiary
          : styles.bgWarning;

  const boxGeometry = useMemo(
    () => ({ width: dim, height: dim, borderRadius: dim >= 44 ? 14 : 10 }),
    [dim],
  );
  const imgGeometry = useMemo(() => ({ width: dim - 8, height: dim - 8 }), [dim]);

  return (
    <View accessible accessibilityLabel={label} style={[styles.box, bgStyle, boxGeometry, style]}>
      {faviconUri && !imageError ? (
        <Image
          source={faviconUri}
          style={imgGeometry}
          contentFit="contain"
          transition={160}
          onError={() => setImageError(true)}
        />
      ) : (
        <Text variant={size === 'lg' ? 'title' : 'label'} color={fgRole} weight="bold">
          {initial}
        </Text>
      )}
    </View>
  );
}

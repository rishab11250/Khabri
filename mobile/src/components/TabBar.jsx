/**
 * @file Warm-paper bottom TabBar with tonal active indicator, optional unread count, and selection haptics.
 */
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PressableScale } from '@/components/PressableScale';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderTopWidth: theme.borders.hairline,
    borderTopColor: theme.colors.outline,
    paddingHorizontal: theme.spacing.xs,
    paddingTop: theme.spacing.xs,
  },
  tabItem: {
    flex: 1,
    minHeight: theme.touchTarget.minSize,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xs,
  },
  pill: {
    position: 'relative',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive: {
    backgroundColor: theme.colors.primaryContainer,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: 2,
    minWidth: 16,
    height: 16,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 2,
  },
});

/**
 * Renders the Khabri editorial bottom tab bar with accessible 48dp targets and tonal active pills.
 *
 * @param {object} props - Component props.
 * @param {Array<{ key: string, label: string, icon: string, activeIcon?: string, badgeCount?: number }>} props.items - Tab descriptors.
 * @param {string} props.activeKey - Currently selected tab key.
 * @param {Function} props.onSelect - Callback invoked with `(key)` on tab selection.
 * @param {boolean} [props.includeBottomInset=false] - Adds safe-area bottom inset padding when docked at the screen bottom.
 * @param {object|Array} [props.style] - Optional container style override.
 * @returns {JSX.Element} Styled navigation tab bar.
 */
export function TabBar({ items = [], activeKey, onSelect, includeBottomInset = false, style }) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const insets = useSafeAreaInsets();
  const bottomPadding = includeBottomInset
    ? Math.max(insets.bottom, theme.spacing.sm)
    : theme.spacing.xs;

  return (
    <View style={[styles.bar, { paddingBottom: bottomPadding }, style]} accessibilityRole="tablist">
      {items.map((item) => {
        const selected = item.key === activeKey;
        const iconName = selected ? item.activeIcon || item.icon : item.icon;
        const iconColor = selected ? theme.colors.primary : theme.colors.inkMuted;

        return (
          <PressableScale
            key={item.key}
            onPress={() => onSelect?.(item.key)}
            haptic="selection"
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={item.label}
            style={styles.tabItem}
          >
            <View style={[styles.pill, selected ? styles.pillActive : null]}>
              <Ionicons name={iconName} size={20} color={iconColor} />
              {item.badgeCount > 0 ? (
                <View style={styles.badge}>
                  <Text
                    variant="caption"
                    color="onPrimary"
                    weight="bold"
                    tabular
                    maxFontSizeMultiplier={1.1}
                  >
                    {item.badgeCount > 99 ? '99+' : String(item.badgeCount)}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text
              variant="caption"
              color={selected ? 'primary' : 'inkMuted'}
              weight={selected ? 'bold' : 'medium'}
              numberOfLines={1}
              maxFontSizeMultiplier={1.3}
              style={styles.label}
            >
              {item.label}
            </Text>
          </PressableScale>
        );
      })}
    </View>
  );
}

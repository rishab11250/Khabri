/**
 * @file Persistent banner indicating cached offline viewing when network connectivity drops.
 */
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/components/Text';
import { useOnline } from '@/hooks/useOnline';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  banner: {
    backgroundColor: theme.colors.warningContainer,
    borderBottomWidth: theme.borders.hairline,
    borderBottomColor: theme.colors.outlineStrong,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
});

/**
 * Renders a high-contrast offline indicator banner when network connectivity drops.
 *
 * @param {object} [props] - Component props.
 * @param {boolean} [props.forceVisible=false] - Forces preview rendering regardless of online state (for gallery preview).
 * @returns {JSX.Element | null} Banner element when offline, or `null` when online.
 */
export function OfflineBanner({ forceVisible = false } = {}) {
  const isOnline = useOnline();
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);

  if (isOnline && !forceVisible) {
    return null;
  }

  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Ionicons name="cloud-offline-outline" size={16} color={theme.colors.warning} />
      <Text variant="caption" color="warning" weight="bold">
        {t('common.offlineBanner')}
      </Text>
    </View>
  );
}

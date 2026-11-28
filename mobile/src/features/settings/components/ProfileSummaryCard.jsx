/**
 * @file User avatar monogram, account email, and selected state summary card for settings.
 */
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { SourceAvatar } from '@/components/SourceAvatar';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  infoCol: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  stateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
});

/**
 * Renders the signed-in user's name/email summary and configured state badge.
 *
 * @param {object} props - Component props.
 * @param {object | null} props.profile - Authenticated backend profile document.
 * @param {string} props.userEmail - Session email fallback when profile name is absent.
 * @param {string} props.avatarInitial - Single-letter monogram shown in the avatar circle.
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} Profile summary card.
 */
export function ProfileSummaryCard({ profile, userEmail, avatarInitial, t }) {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  return (
    <Surface tone="surface" border="hairline" padding="md">
      <View style={styles.row}>
        <SourceAvatar name={profile?.name || avatarInitial || 'K'} size="lg" />
        <View style={styles.infoCol}>
          <Text variant="title" color="ink" numberOfLines={1}>
            {profile?.name || userEmail}
          </Text>
          <Text variant="caption" color="inkMuted" numberOfLines={1}>
            {userEmail}
          </Text>
          {profile?.state ? (
            <View style={styles.stateRow}>
              <Ionicons name="location-outline" size={14} color={theme.colors.primary} />
              <Text variant="caption" color="primary" weight="bold">
                {t('me.stateLabel', { state: profile.state })}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </Surface>
  );
}

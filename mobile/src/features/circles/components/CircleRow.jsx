/**
 * @file Pressable list row displaying a Circle's name, invite code, and member count.
 */
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { SourceAvatar } from '@/components/SourceAvatar';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  wrapper: {
    marginBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  textCol: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders a Circle summary card navigating to Circle detail on tap.
 *
 * @param {object} props - Component props.
 * @param {object} props.item - Circle summary object (`name`, `inviteCode`, `memberCount`).
 * @param {Function} props.t - Translation helper.
 * @param {Function} props.onPress - Navigation press handler.
 * @returns {JSX.Element} Pressable Circle card row.
 */
export function CircleRow({ item, t, onPress }) {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  return (
    <View style={styles.wrapper}>
      <Card
        tone="surface"
        border="hairline"
        padding="md"
        onPress={onPress}
        accessibilityLabel={item.name}
      >
        <View style={styles.row}>
          <SourceAvatar name={item.name} size="md" />
          <View style={styles.textCol}>
            <Text variant="title" color="ink">
              {item.name}
            </Text>
            <Text variant="caption" color="inkMuted" tabular>
              {t('circles.inviteCode', { code: item.inviteCode })} · {item.memberCount}/30
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={theme.colors.inkMuted} />
        </View>
      </Card>
    </View>
  );
}

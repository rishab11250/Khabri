/**
 * @file Summary counters and quick-action shortcuts pinned above the Today edition feed.
 */
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  root: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  statCol: {
    flex: 1,
  },
  statTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: theme.radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxNeem: {
    backgroundColor: theme.colors.tertiaryContainer,
  },
  iconBoxAccent: {
    backgroundColor: theme.colors.primaryContainer,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  actionCol: {
    flex: 1,
  },
  actionInner: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    minHeight: theme.touchTarget.minSize,
    justifyContent: 'center',
  },
});

/**
 * Renders watch/deadline stat cards and quick navigation actions (link, photo, Circles).
 *
 * @param {object} props - Component props.
 * @param {number} props.watchCount - Active watch count displayed on the first stat card.
 * @param {number} props.activeDeadlinesCount - Pending deadline count; triggers accent highlight above 0.
 * @returns {JSX.Element} Feed header dashboard block.
 */
export function TodayHeaderPanels({ watchCount, activeDeadlinesCount }) {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);

  const quickActions = [
    {
      icon: 'link-outline',
      label: t('add.pasteLink'),
      route: '/add/link',
      tint: theme.colors.secondary,
    },
    {
      icon: 'camera-outline',
      label: t('add.scanPhoto'),
      route: '/add/photo',
      tint: theme.colors.primary,
    },
    {
      icon: 'people-outline',
      label: t('circles.title'),
      route: '/circles',
      tint: theme.colors.tertiary,
    },
  ];

  const hasDeadlines = activeDeadlinesCount > 0;

  return (
    <View style={styles.root}>
      <View style={styles.row}>
        <View style={styles.statCol}>
          <Card
            tone="surface"
            border="hairline"
            padding="md"
            onPress={() => router.push('/(tabs)/watching')}
            accessibilityLabel={t('tabs.watching')}
          >
            <View style={styles.statTop}>
              <View style={[styles.iconBox, styles.iconBoxNeem]}>
                <Ionicons name="eye-outline" size={18} color={theme.colors.tertiary} />
              </View>
              <Ionicons name="chevron-forward" size={16} color={theme.colors.inkMuted} />
            </View>
            <Text variant="headlineLg" color="ink" tabular>
              {watchCount}
            </Text>
            <Text variant="caption" color="inkMuted" numberOfLines={1}>
              {t('tabs.watching')}
            </Text>
          </Card>
        </View>

        <View style={styles.statCol}>
          <Card
            tone="surface"
            border={hasDeadlines ? 'primary' : 'hairline'}
            padding="md"
            onPress={() => router.push('/(tabs)/deadlines')}
            accessibilityLabel={t('tabs.deadlines')}
          >
            <View style={styles.statTop}>
              <View style={[styles.iconBox, styles.iconBoxAccent]}>
                <Ionicons name="calendar-outline" size={18} color={theme.colors.primary} />
              </View>
              <Ionicons name="chevron-forward" size={16} color={theme.colors.inkMuted} />
            </View>
            <Text variant="headlineLg" color={hasDeadlines ? 'primary' : 'ink'} tabular>
              {activeDeadlinesCount}
            </Text>
            <Text variant="caption" color="inkMuted" numberOfLines={1}>
              {t('tabs.deadlines')}
            </Text>
          </Card>
        </View>
      </View>

      <View style={styles.actionsRow}>
        {quickActions.map((act) => (
          <View key={act.route} style={styles.actionCol}>
            <Card
              tone="surface"
              border="hairline"
              padding="sm"
              onPress={() => router.push(act.route)}
              accessibilityLabel={act.label}
            >
              <View style={styles.actionInner}>
                <Ionicons name={act.icon} size={18} color={act.tint} />
                <Text variant="caption" color="ink" weight="bold" numberOfLines={1} align="center">
                  {act.label}
                </Text>
              </View>
            </Card>
          </View>
        ))}
      </View>
    </View>
  );
}

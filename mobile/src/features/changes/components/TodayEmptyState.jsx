/**
 * @file Skeleton, error, watched-quiet, and onboarding-empty states for the Today feed.
 */
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { SectionHeader } from '@/components/Header';
import { Kabootar } from '@/components/Kabootar';
import { ListRow } from '@/components/ListRow';
import { CardSkeleton } from '@/components/Skeleton';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  skeletonStack: {
    gap: theme.spacing.md,
  },
  watchedCard: {
    gap: theme.spacing.md,
  },
  watchedTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  watchedTitleWrap: {
    flex: 1,
    flexShrink: 1,
    gap: 2,
  },
  watchList: {
    borderRadius: theme.radii.md,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
    overflow: 'hidden',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: theme.radii.pill,
  },
  dotActive: {
    backgroundColor: theme.colors.tertiary,
  },
  dotMuted: {
    backgroundColor: theme.colors.inkMuted,
  },
  btnRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  flexOne: {
    flex: 1,
  },
});

function WatchedMonitorsState({
  styles,
  theme,
  t,
  watches,
  syncingWatches,
  onSyncMonitors,
  router,
}) {
  return (
    <Surface tone="surface" border="hairline" padding="lg">
      <View style={styles.watchedCard}>
        <View style={styles.watchedTop}>
          <Kabootar pose="perched" size={56} />
          <View style={styles.watchedTitleWrap}>
            <Text variant="title" color="ink">
              {t('today.emptyTitle')}
            </Text>
            <Text variant="caption" color="inkMuted" tabular>
              {t('watching.title')} · {watches.length}
            </Text>
          </View>
        </View>

        <SectionHeader
          title={t('tabs.watching')}
          actionLabel={t('watching.refresh')}
          onActionPress={onSyncMonitors}
        />

        <View style={styles.watchList}>
          {watches.slice(0, 4).map((w, idx) => (
            <ListRow
              key={w.id}
              title={w.title}
              divider={idx < Math.min(4, watches.length) - 1}
              leading={
                <View style={[styles.statusDot, w.muted ? styles.dotMuted : styles.dotActive]} />
              }
              trailing={<Ionicons name="chevron-forward" size={16} color={theme.colors.inkMuted} />}
              onPress={() => router.push('/(tabs)/watching')}
            />
          ))}
        </View>

        <View style={styles.btnRow}>
          <View style={styles.flexOne}>
            <Button
              size="sm"
              variant="filled"
              icon="refresh-outline"
              loading={syncingWatches}
              disabled={syncingWatches}
              label={syncingWatches ? t('common.loading') : t('watching.refresh')}
              onPress={onSyncMonitors}
              fullWidth
            />
          </View>
          <View style={styles.flexOne}>
            <Button
              size="sm"
              variant="tonal"
              icon="compass-outline"
              label={t('tabs.discover')}
              onPress={() => router.push('/(tabs)/discover')}
              fullWidth
            />
          </View>
        </View>
      </View>
    </Surface>
  );
}

/**
 * Renders the appropriate empty-feed card based on loading, error, or watch-count state.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.isLoading - True while initial feed query is pending.
 * @param {boolean} props.isError - True when feed fetch failed.
 * @param {string | undefined} props.errorMessage - Error copy to display when present.
 * @param {Array<object>} props.watches - Active user watches used to differentiate quiet vs empty state.
 * @param {boolean} props.syncingWatches - Disables sync button while manual refresh is running.
 * @param {Function} props.onRetry - Retry handler for failed feed loads.
 * @param {Function} props.onSyncMonitors - Handler triggering immediate watch checks.
 * @returns {JSX.Element} State-specific empty view.
 */
export function TodayEmptyState({
  isLoading,
  isError,
  errorMessage,
  watches,
  syncingWatches,
  onRetry,
  onSyncMonitors,
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);

  if (isLoading) {
    return (
      <View style={styles.skeletonStack}>
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </View>
    );
  }

  if (isError) {
    return (
      <ErrorState
        pose="alert"
        title={t('today.masthead')}
        message={errorMessage || t('common.errorGeneric')}
        retryLabel={t('common.retry')}
        onRetry={onRetry}
      />
    );
  }

  if (watches.length > 0) {
    return (
      <WatchedMonitorsState
        styles={styles}
        theme={theme}
        t={t}
        watches={watches}
        syncingWatches={syncingWatches}
        onSyncMonitors={onSyncMonitors}
        router={router}
      />
    );
  }

  return (
    <EmptyState
      pose="perched"
      title={t('today.emptyTitle')}
      description={t('today.emptySubtitle')}
      actionLabel={t('tabs.discover')}
      onAction={() => router.push('/(tabs)/discover')}
    />
  );
}

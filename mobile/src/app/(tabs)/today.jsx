/**
 * @file Today edition feed tab showcasing detected official changes, filter chips, and Ask Khabri entry.
 */
import { FlashList } from '@shopify/flash-list';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, ScrollView, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { FilterChip } from '@/components/Chip';
import { Header } from '@/components/Header';
import { Kabootar } from '@/components/Kabootar';
import { Snackbar } from '@/components/Snackbar';
import { EmptyState } from '@/components/StateViews';
import { Text } from '@/components/Text';
import { KhabarCard } from '@/features/changes/components/KhabarCard';
import { TodayEmptyState } from '@/features/changes/components/TodayEmptyState';
import { TodayHeaderPanels } from '@/features/changes/components/TodayHeaderPanels';
import { useTodayFeed } from '@/features/changes/hooks/useTodayFeed';
import { api } from '@/lib/api';
import { useSettingsStore } from '@/store/settings';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  mastheadBlock: {
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  chipsScroll: {
    marginBottom: theme.spacing.md,
  },
  chipsRow: {
    gap: theme.spacing.xs,
    paddingRight: theme.spacing.md,
  },
  loadMoreWrap: {
    paddingVertical: theme.spacing.md,
  },
  caughtUpFooter: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    gap: theme.spacing.xs,
  },
  snackbarDock: {
    position: 'absolute',
    left: theme.spacing.screen,
    right: theme.spacing.screen,
    bottom: theme.spacing.lg,
  },
});

/**
 * Renders the paginated Today newsroom feed of Khabar Cards using FlashList v2.
 *
 * @returns {JSX.Element} Today feed screen.
 */
export default function TodayScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const queryClient = useQueryClient();
  const scrollY = useSharedValue(0);
  const readChangeIds = useSettingsStore((s) => s.readChangeIds);
  const markManyRead = useSettingsStore((s) => s.markManyRead);

  const [filter, setFilter] = useState('all');
  const [snackbar, setSnackbar] = useState({ visible: false, message: '', tone: 'default', undo: null });

  const {
    profile,
    feedQuery,
    watches,
    watchCount,
    activeDeadlinesCount,
    items,
    leadId,
    syncingWatches,
    markChangeRead,
    handleSyncMonitors,
  } = useTodayFeed();

  const watchCategoryMap = useMemo(() => {
    const map = new Map();
    watches.forEach((w) => {
      if (w.sourceId) map.set(w.sourceId, w.source?.category || '');
    });
    return map;
  }, [watches]);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return items;
    if (filter === 'high') {
      return items.filter((item) => item.impact === 'HIGH');
    }
    if (filter === 'unread') {
      return items.filter((item) => !readChangeIds.includes(item.id));
    }
    return items.filter((item) => {
      const cat = (
        item.category ||
        item.source?.category ||
        watchCategoryMap.get(item.sourceId) ||
        ''
      ).toLowerCase();
      return cat === filter;
    });
  }, [filter, items, readChangeIds, watchCategoryMap]);

  const unreadCount = useMemo(
    () => items.filter((i) => !readChangeIds.includes(i.id)).length,
    [items, readChangeIds],
  );

  const filterOptions = [
    { key: 'all', label: t('discover.allCategories') },
    {
      key: 'high',
      label: t('card.impactHigh'),
      count: items.filter((i) => i.impact === 'HIGH').length,
    },
    { key: 'exam', label: t('onboarding.categories.exam') },
    { key: 'recruitment', label: t('onboarding.categories.recruitment') },
    { key: 'scholarship', label: t('onboarding.categories.scholarship') },
    { key: 'scheme', label: t('onboarding.categories.scheme') },
    { key: 'university', label: t('onboarding.categories.university') },
    { key: 'unread', label: t('today.filterUnread'), count: unreadCount },
  ];

  const handleMuteCardSource = async (card) => {
    const watch = watches.find((w) => w.sourceId === card.sourceId);
    if (!watch) return;
    try {
      await api.patchWatch(watch.id, { muted: true });
      queryClient.invalidateQueries({ queryKey: ['watches'] });
      setSnackbar({
        visible: true,
        message: `${card.source?.name || card.sourceName || t('card.unknownSource')} · ${t('watching.muted')}`,
        tone: 'warning',
        undo: async () => {
          try {
            await api.patchWatch(watch.id, { muted: false });
            queryClient.invalidateQueries({ queryKey: ['watches'] });
          } catch (err) {
            setSnackbar({
              visible: true,
              message: err?.message || t('common.error'),
              tone: 'error',
              undo: null,
            });
          }
        },
      });
    } catch (err) {
      setSnackbar({
        visible: true,
        message: err?.message || t('common.error'),
        tone: 'error',
        undo: null,
      });
    }
  };

  const handleSyncWithFeedback = async () => {
    const res = await handleSyncMonitors();
    if (!res) return;
    if (res.refreshed > 0) {
      setSnackbar({
        visible: true,
        message: `Synced ${res.refreshed} source${res.refreshed === 1 ? '' : 's'}`,
        tone: 'success',
        undo: null,
      });
    } else if (res.skippedCooldown > 0) {
      setSnackbar({
        visible: true,
        message: t('watching.refreshCooldown'),
        tone: 'default',
        undo: null,
      });
    }
  };

  const formattedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('today.masthead')}
        compact
        leftAction={
          <Button
            size="sm"
            variant="icon"
            icon="refresh-outline"
            loading={syncingWatches}
            disabled={syncingWatches}
            accessibilityLabel={t('watching.refresh')}
            onPress={handleSyncWithFeedback}
          />
        }
        rightAction={
          <Button
            size="sm"
            variant="tonal"
            icon="sparkles-outline"
            label={t('ask.title')}
            onPress={() => router.push('/ask')}
          />
        }
      />

      <FlashList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.mastheadBlock}>
              <Text variant="caption" color="inkMuted" weight="bold">
                {t('today.dateline', {
                  state: profile?.state || t('onboarding.allIndia'),
                  date: formattedDate,
                })}
              </Text>
              <Text variant="display" color="ink">
                {t('today.masthead')}
              </Text>
            </View>
            <TodayHeaderPanels watchCount={watchCount} activeDeadlinesCount={activeDeadlinesCount} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.chipsScroll}
              contentContainerStyle={styles.chipsRow}
            >
              {filterOptions.map((opt) => (
                <FilterChip
                  key={opt.key}
                  label={opt.label}
                  count={opt.count}
                  selected={filter === opt.key}
                  onPress={() => setFilter(opt.key)}
                />
              ))}
              {unreadCount > 0 ? (
                <Button
                  size="sm"
                  variant="ghost"
                  icon="checkmark-done-outline"
                  label={t('today.markAllRead')}
                  onPress={() => {
                    markManyRead(items.map((i) => i.id));
                    setSnackbar({
                      visible: true,
                      message: t('today.caughtUp'),
                      tone: 'success',
                      undo: null,
                    });
                  }}
                />
              ) : null}
            </ScrollView>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={feedQuery.isRefetching}
            onRefresh={() => feedQuery.refetch()}
            tintColor={theme.colors.primary}
          />
        }
        renderItem={({ item, index }) => (
          <KhabarCard
            card={item}
            index={index}
            lead={item.id === leadId}
            onSwipeRead={(card) => {
              markChangeRead(card.id);
              setSnackbar({
                visible: true,
                message: t('deadlines.markDone'),
                tone: 'success',
                undo: null,
              });
            }}
            onSwipeMute={handleMuteCardSource}
            onPress={() => {
              markChangeRead(item.id);
              router.push(`/change/${item.id}`);
            }}
          />
        )}
        ListEmptyComponent={
          items.length > 0 && filteredItems.length === 0 ? (
            <EmptyState
              pose="perched"
              title={t('today.emptyTitle')}
              actionLabel={t('today.clearFilter')}
              onAction={() => setFilter('all')}
            />
          ) : (
            <TodayEmptyState
              isLoading={feedQuery.isLoading && items.length === 0}
              isError={feedQuery.isError && items.length === 0}
              errorMessage={feedQuery.error?.message}
              watches={watches}
              syncingWatches={syncingWatches}
              onRetry={() => feedQuery.refetch()}
              onSyncMonitors={handleSyncWithFeedback}
            />
          )
        }
        ListFooterComponent={
          feedQuery.hasNextPage ? (
            <View style={styles.loadMoreWrap}>
              <Button
                variant="outlined"
                fullWidth
                loading={feedQuery.isFetchingNextPage}
                disabled={feedQuery.isFetchingNextPage}
                label={feedQuery.isFetchingNextPage ? t('common.loading') : t('today.loadMore')}
                onPress={() => feedQuery.fetchNextPage()}
              />
            </View>
          ) : filteredItems.length > 0 ? (
            <View style={styles.caughtUpFooter}>
              <Kabootar pose="perched" size={48} />
              <Text variant="caption" color="inkMuted" align="center">
                {t('today.caughtUp')}
              </Text>
            </View>
          ) : null
        }
      />

      <View style={styles.snackbarDock} pointerEvents="box-none">
        <Snackbar
          visible={snackbar.visible}
          message={snackbar.message}
          tone={snackbar.tone}
          actionLabel={snackbar.undo ? t('common.undo') : undefined}
          onAction={snackbar.undo || undefined}
          onDismiss={() => setSnackbar((prev) => ({ ...prev, visible: false }))}
        />
      </View>
    </SafeAreaView>
  );
}

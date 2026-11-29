/**
 * @file Watching tab grouped by Active, Needs Attention, and Muted portals with FlashList and swipe actions.
 */
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { Header, SectionHeader } from '@/components/Header';
import { Snackbar } from '@/components/Snackbar';
import { Text } from '@/components/Text';
import { WatchCard } from '@/features/watches/components/WatchCard';
import { WatchesEmptyState } from '@/features/watches/components/WatchesEmptyState';
import { useWatches } from '@/features/watches/hooks/useWatches';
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
  sectionWrap: {
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.xs,
  },
  errorWrap: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.sm,
  },
  snackbarDock: {
    position: 'absolute',
    left: theme.spacing.screen,
    right: theme.spacing.screen,
    bottom: theme.spacing.lg,
  },
});

/**
 * Renders the grouped list of followed sources with mute, priority, manual refresh, and unfollow actions.
 *
 * @returns {JSX.Element} Watching tab screen.
 */
export default function WatchingScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const scrollY = useSharedValue(0);

  const [pendingDelete, setPendingDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({
    visible: false,
    message: '',
    tone: 'default',
    undo: null,
  });

  const {
    watches,
    isLoading,
    isError,
    errorMessage,
    isRefetching,
    refetch,
    actionError,
    refreshingWatchId,
    toggleMute,
    togglePriority,
    refreshWatch,
    deleteWatch,
  } = useWatches();

  const groupedRows = useMemo(() => {
    const isUnhealthy = (w) =>
      Boolean(w.source?.unsupported || w.source?.circuitOpenUntil || (w.source?.failures ?? 0) > 0);
    const attention = watches.filter((w) => !w.muted && isUnhealthy(w));
    const active = watches.filter((w) => !w.muted && !isUnhealthy(w));
    const muted = watches.filter((w) => w.muted);

    const rows = [];
    if (attention.length > 0) {
      rows.push({
        type: 'header',
        id: 'hdr-attention',
        title: t('watching.sectionAttention'),
        count: attention.length,
      });
      attention.forEach((item) => rows.push({ type: 'watch', id: item.id, item }));
    }
    if (active.length > 0) {
      rows.push({
        type: 'header',
        id: 'hdr-active',
        title: t('watching.sectionActive'),
        count: active.length,
      });
      active.forEach((item) => rows.push({ type: 'watch', id: item.id, item }));
    }
    if (muted.length > 0) {
      rows.push({
        type: 'header',
        id: 'hdr-muted',
        title: t('watching.muted'),
        count: muted.length,
      });
      muted.forEach((item) => rows.push({ type: 'watch', id: item.id, item }));
    }
    return rows;
  }, [t, watches]);

  const handleMuteWithUndo = (item) => {
    toggleMute(item);
    setSnackbar({
      visible: true,
      message: `${item.title} · ${item.muted ? t('card.unmuteWatch') : t('watching.muted')}`,
      tone: 'default',
      undo: () => toggleMute({ ...item, muted: !item.muted }),
    });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        eyebrow={`${watches.length} / 15`}
        title={t('watching.title')}
        scrollY={scrollY}
        rightAction={
          <Button
            size="sm"
            variant="filled"
            icon="add"
            label={t('tabs.discover')}
            onPress={() => router.push('/(tabs)/discover')}
          />
        }
      />

      {actionError ? (
        <View style={styles.errorWrap}>
          <Text variant="caption" color="primary" weight="medium">
            {actionError}
          </Text>
        </View>
      ) : null}

      <FlashList
        data={groupedRows}
        keyExtractor={(row) => row.id}
        getItemType={(row) => row.type}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onScroll={(event) => {
          scrollY.value = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => refetch()}
            tintColor={theme.colors.primary}
          />
        }
        renderItem={({ item: row }) => {
          if (row.type === 'header') {
            return (
              <View style={styles.sectionWrap}>
                <SectionHeader title={`${row.title} (${row.count})`} />
              </View>
            );
          }
          return (
            <WatchCard
              item={row.item}
              t={t}
              isRefreshing={refreshingWatchId === row.item.id}
              onToggleMute={handleMuteWithUndo}
              onTogglePriority={togglePriority}
              onRefresh={refreshWatch}
              onDelete={(watch) => setPendingDelete(watch)}
            />
          );
        }}
        ListEmptyComponent={
          <WatchesEmptyState
            t={t}
            isLoading={isLoading}
            isError={isError}
            errorMessage={errorMessage}
            onRetry={() => refetch()}
            onBrowseDiscover={() => router.push('/(tabs)/discover')}
          />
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

      <Dialog
        visible={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title={pendingDelete?.title || t('watching.remove')}
        message={t('watching.confirmRemove')}
        cancelLabel={t('common.back')}
        confirmLabel={t('watching.remove')}
        destructive
        onConfirm={() => {
          if (pendingDelete) {
            deleteWatch(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
      />
    </SafeAreaView>
  );
}

/**
 * @file Discover tab listing verified sources, trending carousels, and link/photo intake CTAs.
 */
import { FlashList } from '@shopify/flash-list';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header } from '@/components/Header';
import { RowSkeleton } from '@/components/Skeleton';
import { Snackbar } from '@/components/Snackbar';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { Surface } from '@/components/Surface';
import { CatalogSourceRow } from '@/features/watches/components/CatalogSourceRow';
import { DiscoverToolbar } from '@/features/watches/components/DiscoverToolbar';
import { TrendingCarousel } from '@/features/watches/components/TrendingCarousel';
import { useDiscover } from '@/features/watches/hooks/useDiscover';
import { api } from '@/lib/api';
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
  skeletonBox: {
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
 * Renders catalog search, category filters, trending portals, and quick watch toggles.
 *
 * @returns {JSX.Element} Discover tab screen.
 */
export default function DiscoverScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const queryClient = useQueryClient();
  const scrollY = useSharedValue(0);
  const [creatingSearchWatch, setCreatingSearchWatch] = useState(false);
  const [snackbar, setSnackbar] = useState({ visible: false, message: '', tone: 'default' });

  const {
    search,
    setSearch,
    category,
    setCategory,
    clipboardUrl,
    setClipboardUrl,
    actionError,
    sources,
    trendingSources,
    isLoading,
    isError,
    errorMessage,
    isRefetching,
    refetch,
    watchBySourceId,
    isToggling,
    toggleFollow,
  } = useDiscover();

  const handleWatchSearch = async () => {
    const query = search.trim();
    if (!query || creatingSearchWatch) return;
    setCreatingSearchWatch(true);
    try {
      await api.createWatch({
        searchQuery: query,
        category: category || 'exam',
        createdVia: 'search',
      });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['watches'] }),
        queryClient.invalidateQueries({ queryKey: ['feed'] }),
      ]);
      setSnackbar({
        visible: true,
        message: `${t('discover.following')}: ${query}`,
        tone: 'success',
      });
      setSearch('');
    } catch (err) {
      setSnackbar({ visible: true, message: err?.message || t('common.error'), tone: 'error' });
    } finally {
      setCreatingSearchWatch(false);
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        eyebrow={`${sources.length}`}
        title={t('discover.title')}
        subtitle={t('discover.subtitle')}
        scrollY={scrollY}
      />

      <FlashList
        data={sources}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onScroll={(event) => {
          scrollY.value = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
        ListHeaderComponent={
          <View>
            <DiscoverToolbar
              t={t}
              clipboardUrl={clipboardUrl}
              onClearClipboard={() => setClipboardUrl('')}
              onWatchClipboard={() =>
                router.push({ pathname: '/add/link', params: { url: clipboardUrl } })
              }
              onPressPasteLink={() => router.push('/add/link')}
              onPressScanPhoto={() => router.push('/add/photo')}
              search={search}
              onChangeSearch={setSearch}
              category={category}
              onChangeCategory={setCategory}
              actionError={actionError}
            />
            <TrendingCarousel
              sources={trendingSources}
              watchBySourceId={watchBySourceId}
              t={t}
              onToggleFollow={toggleFollow}
            />
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => refetch()}
            tintColor={theme.colors.primary}
          />
        }
        renderItem={({ item }) => (
          <CatalogSourceRow
            item={item}
            existingWatch={watchBySourceId.get(item.id)}
            t={t}
            isToggling={isToggling}
            onToggle={toggleFollow}
          />
        )}
        ListEmptyComponent={
          isLoading ? (
            <Surface tone="surface" border="hairline" padding="md">
              <View style={styles.skeletonBox}>
                <RowSkeleton />
                <RowSkeleton />
                <RowSkeleton />
              </View>
            </Surface>
          ) : isError ? (
            <ErrorState
              title={t('common.error')}
              description={errorMessage}
              actionLabel={t('common.retry')}
              onAction={() => refetch()}
            />
          ) : (
            <EmptyState
              pose="thinking"
              title={t('discover.title')}
              description={t('discover.searchPlaceholder')}
              actionLabel={
                search.trim()
                  ? `Watch '${search.trim()}' via Search`
                  : category
                    ? t('common.clear')
                    : undefined
              }
              onAction={
                search.trim()
                  ? handleWatchSearch
                  : category
                    ? () => {
                        setSearch('');
                        setCategory('');
                      }
                    : undefined
              }
            />
          )
        }
      />

      <View style={styles.snackbarDock} pointerEvents="box-none">
        <Snackbar
          visible={snackbar.visible}
          message={snackbar.message}
          tone={snackbar.tone}
          onDismiss={() => setSnackbar((prev) => ({ ...prev, visible: false }))}
        />
      </View>
    </SafeAreaView>
  );
}

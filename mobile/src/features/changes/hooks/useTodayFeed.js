/**
 * Combines infinite feed queries, file-cached offline feed snapshots, watch/deadline counters,
 * unread lead-story selection, and batch monitor refresh for the Today tab.
 */
import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';

import { api } from '@/lib/api';
import { readJsonCache, writeJsonCache } from '@/lib/fileCache';
import { useSessionStore } from '@/store/session';
import { useSettingsStore } from '@/store/settings';

const FEED_CACHE_KEY = 'feed-cache.json';

/**
 * Screen state hook for the Today feed tab with offline cache hydration and manual monitor sync.
 *
 * @returns {object} Feed items, lead card ID, summary counts, and sync handler.
 */
export function useTodayFeed() {
  const queryClient = useQueryClient();
  const profile = useSessionStore((s) => s.profile);
  const readChangeIds = useSettingsStore((s) => s.readChangeIds);
  const markChangeRead = useSettingsStore((s) => s.markChangeRead);
  const [cachedItems, setCachedItems] = useState([]);
  const [syncingWatches, setSyncingWatches] = useState(false);

  useEffect(() => {
    readJsonCache(FEED_CACHE_KEY, []).then((cached) => {
      if (cached && cached.length > 0) {
        setCachedItems(cached);
      }
    });
  }, []);

  const feedQuery = useInfiniteQuery({
    queryKey: ['feed'],
    queryFn: ({ pageParam }) => api.getFeed(pageParam),
    initialPageParam: undefined,
    getNextPageParam: (lastPage) => lastPage?.nextCursor ?? undefined,
  });

  const watchesQuery = useQuery({
    queryKey: ['watches'],
    queryFn: api.getWatches,
  });

  const deadlinesQuery = useQuery({
    queryKey: ['deadlines'],
    queryFn: api.getDeadlines,
  });

  const watches = watchesQuery.data?.watches ?? [];
  const watchCount = watches.length;
  const activeDeadlinesCount =
    deadlinesQuery.data?.deadlines?.filter((d) => d.status === 'active').length ?? 0;

  const networkItems = useMemo(
    () => feedQuery.data?.pages.flatMap((p) => p.items || []) ?? [],
    [feedQuery.data?.pages],
  );

  useEffect(() => {
    if (feedQuery.data) {
      writeJsonCache(FEED_CACHE_KEY, networkItems);
    }
  }, [feedQuery.data, networkItems]);

  const handleSyncMonitors = async () => {
    if (syncingWatches || watches.length === 0) {
      return { refreshed: 0, skippedCooldown: 0 };
    }
    const oneHourMs = 60 * 60 * 1000;
    const now = Date.now();
    const eligible = watches.filter((w) => {
      if (w.source?.type === 'search' || w.source?.unsupported) return false;
      if (!w.source?.lastFetchedAt) return true;
      return now - new Date(w.source.lastFetchedAt).getTime() >= oneHourMs;
    });
    const skippedCooldown = watches.length - eligible.length;
    if (eligible.length === 0) {
      return { refreshed: 0, skippedCooldown };
    }
    setSyncingWatches(true);
    try {
      const results = await Promise.allSettled(
        eligible.slice(0, 6).map((w) => api.refreshWatch(w.id)),
      );
      const refreshed = results.filter((r) => r.status === 'fulfilled').length;
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['watches'] }),
        queryClient.invalidateQueries({ queryKey: ['feed'] }),
      ]);
      return { refreshed, skippedCooldown };
    } finally {
      setSyncingWatches(false);
    }
  };

  const items = feedQuery.data ? networkItems : cachedItems;
  const leadId = items.find(
    (item) => item.impact === 'HIGH' && !readChangeIds.includes(item.id),
  )?.id;

  return {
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
  };
}

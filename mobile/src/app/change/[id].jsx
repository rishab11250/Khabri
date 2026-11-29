/**
 * @file Change detail screen with Samjhao translation, source/trust panel, watch history, and sticky action bar.
 */
import { useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, ScrollView, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ViewShot from 'react-native-view-shot';

import { Button } from '@/components/Button';
import { Header, SectionHeader } from '@/components/Header';
import { ListRow } from '@/components/ListRow';
import { CardSkeleton, RowSkeleton } from '@/components/Skeleton';
import { SourceAvatar } from '@/components/SourceAvatar';
import { ErrorState } from '@/components/StateViews';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { TrustTag } from '@/components/TrustTag';
import { ActionChecklist } from '@/features/changes/components/ActionChecklist';
import { KhabarCard } from '@/features/changes/components/KhabarCard';
import { SamjhaoSelector } from '@/features/changes/components/SamjhaoSelector';
import { useChangeDetail } from '@/features/changes/hooks/useChangeDetail';
import { readJsonCache } from '@/lib/fileCache';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
    gap: theme.spacing.md,
  },
  loadingWrap: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    gap: theme.spacing.md,
  },
  shotBackground: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.xs,
  },
  trustHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  trustMeta: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  trustBody: {
    gap: theme.spacing.md,
  },
  historyList: {
    borderRadius: theme.radii.lg,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
    overflow: 'hidden',
  },
  datesWrap: {
    gap: theme.spacing.xs,
  },
  stickyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: theme.borders.hairline,
    borderTopColor: theme.colors.outline,
  },
  stickyPrimary: {
    flex: 1,
  },
});

/**
 * Renders full Khabar Card details, source trust panel, watch history, checklist, and sticky actions.
 *
 * @returns {JSX.Element} Change detail screen.
 */
export default function ChangeDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { t } = useTranslation();
  const styles = useStyles(createStyles);
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const scrollY = useSharedValue(0);

  const {
    shotRef,
    changeQuery,
    card,
    matchingWatch,
    savedDeadlineMsg,
    explainLang,
    activeTranslation,
    displayChecklist,
    localChecklistDone,
    actionError,
    translatePending,
    mutePending,
    deadlinePending,
    selectExplainLang,
    toggleChecklistItem,
    toggleMute,
    saveDeadline,
    handleShare,
    handleExportPdf,
  } = useChangeDetail(id);

  const [cachedFeed, setCachedFeed] = useState([]);

  useEffect(() => {
    let mounted = true;
    readJsonCache('feed-cache.json', []).then((items) => {
      if (mounted && Array.isArray(items)) setCachedFeed(items);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const watchHistory = useMemo(() => {
    if (!card?.sourceId) return [];
    const feedCache = queryClient.getQueryData(['feed']);
    const queryItems = feedCache?.pages?.flatMap((page) => page.items || []) ?? [];
    const allItems = queryItems.length > 0 ? queryItems : cachedFeed;
    return allItems
      .filter((item) => item.sourceId === card.sourceId && item.id !== card.id)
      .slice(0, 5);
  }, [cachedFeed, card?.id, card?.sourceId, queryClient]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/today');
    }
  };

  const sourceName = card?.source?.name || card?.sourceName || t('card.unknownSource');
  const officialUrl =
    card?.source?.url ||
    card?.sourceUrl ||
    card?.evidence?.[0]?.url ||
    matchingWatch?.source?.url ||
    null;
  const fetchedLabel = card?.detectedAt
    ? new Date(card.detectedAt).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Header
        eyebrow={sourceName}
        title={t('card.readMore')}
        scrollY={scrollY}
        leftAction={
          <Button
            variant="icon"
            size="sm"
            icon="arrow-back"
            onPress={handleBack}
            accessibilityLabel={t('common.back')}
          />
        }
        rightAction={
          card ? (
            <Button
              variant="icon"
              size="sm"
              icon="document-text-outline"
              onPress={handleExportPdf}
              accessibilityLabel={t('card.exportPdf')}
            />
          ) : null
        }
      />

      {changeQuery.isLoading ? (
        <View style={styles.loadingWrap}>
          <CardSkeleton />
          <RowSkeleton />
          <RowSkeleton />
        </View>
      ) : changeQuery.isError || !card ? (
        <View style={styles.loadingWrap}>
          <ErrorState
            pose="alert"
            title={t('common.errorGeneric')}
            message={changeQuery.error?.message || t('common.errorGeneric')}
            retryLabel={t('common.retry')}
            onRetry={() => changeQuery.refetch()}
          />
        </View>
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            onScroll={(event) => {
              scrollY.value = event.nativeEvent.contentOffset.y;
            }}
            scrollEventThrottle={16}
            contentContainerStyle={styles.content}
          >
            <SamjhaoSelector
              explainLang={explainLang}
              disabled={translatePending}
              onSelect={selectExplainLang}
            />

            {actionError ? (
              <Text variant="caption" color="primary" weight="medium">
                {actionError}
              </Text>
            ) : null}

            <ViewShot ref={shotRef} options={{ format: 'png', quality: 0.95 }}>
              <View style={styles.shotBackground}>
                <KhabarCard card={card} compact={false} overrideWhy={activeTranslation?.why} />
              </View>
            </ViewShot>

            <ActionChecklist
              items={displayChecklist}
              localChecklistDone={localChecklistDone}
              onToggle={toggleChecklistItem}
            />

            {card.analysis?.dates?.length > 0 ? (
              <View style={styles.datesWrap}>
                {card.analysis.dates.map((d, idx) => (
                  <Button
                    key={idx}
                    variant="tonal"
                    icon="calendar-outline"
                    disabled={deadlinePending}
                    label={t('card.addDeadline', { label: d.label, iso: d.iso })}
                    onPress={() => saveDeadline(d)}
                    fullWidth
                  />
                ))}
                {savedDeadlineMsg ? (
                  <Text variant="caption" color="tertiary" weight="bold">
                    {savedDeadlineMsg}
                  </Text>
                ) : null}
              </View>
            ) : null}

            <Surface tone="surfaceVariant" border="hairline" padding="md">
              <View style={styles.trustBody}>
                <View style={styles.trustHeader}>
                  <SourceAvatar name={sourceName} url={officialUrl} size="md" />
                  <View style={styles.trustMeta}>
                    <Text variant="title" color="ink">
                      {sourceName}
                    </Text>
                    <TrustTag trust={card.trust ?? 'OFFICIAL'} />
                  </View>
                </View>

                {fetchedLabel ? (
                  <Text variant="caption" color="inkMuted" tabular>
                    {t('watching.lastChecked', { time: fetchedLabel })}
                  </Text>
                ) : null}

                <Text variant="caption" color="inkMuted">
                  {t('app.unofficialDisclaimer')}
                </Text>

                {officialUrl ? (
                  <>
                    <Text variant="caption" color="inkMuted" selectable>
                      {officialUrl}
                    </Text>
                    <Button
                      variant="outlined"
                      size="sm"
                      icon="open-outline"
                      label={t('card.openSource')}
                      onPress={() => Linking.openURL(officialUrl)}
                      fullWidth
                    />
                  </>
                ) : null}
                {Array.isArray(card.evidence) && card.evidence.length > 1
                  ? card.evidence
                      .filter((ev) => ev?.url && ev.url !== officialUrl)
                      .map((ev, idx) => (
                        <Button
                          key={`${ev.url}-${idx}`}
                          variant="ghost"
                          size="sm"
                          icon="link-outline"
                          label={ev.label || ev.url}
                          onPress={() => Linking.openURL(ev.url)}
                          fullWidth
                        />
                      ))
                  : null}
              </View>
            </Surface>

            {watchHistory.length > 0 ? (
              <View style={styles.datesWrap}>
                <SectionHeader title={t('card.historyTitle')} subtitle={sourceName} />
                <View style={styles.historyList}>
                  {watchHistory.map((item, idx) => (
                    <ListRow
                      key={item.id}
                      title={item.analysis?.headline || item.after}
                      subtitle={
                        item.detectedAt
                          ? new Date(item.detectedAt).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                            })
                          : undefined
                      }
                      divider={idx < watchHistory.length - 1}
                      onPress={() => router.replace(`/change/${item.id}`)}
                    />
                  ))}
                </View>
              </View>
            ) : null}
          </ScrollView>

          <View style={[styles.stickyBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
            <View style={styles.stickyPrimary}>
              <Button
                variant="filled"
                icon="share-social-outline"
                label={t('card.shareCard')}
                onPress={handleShare}
                fullWidth
              />
            </View>
            {matchingWatch ? (
              <Button
                variant="tonal"
                icon={matchingWatch.muted ? 'notifications-outline' : 'notifications-off-outline'}
                disabled={mutePending}
                label={matchingWatch.muted ? t('watching.muted') : t('watching.mute')}
                onPress={toggleMute}
              />
            ) : (
              <Button
                variant="outlined"
                icon="document-text-outline"
                label={t('card.exportPdf')}
                onPress={handleExportPdf}
              />
            )}
          </View>
        </>
      )}
    </View>
  );
}

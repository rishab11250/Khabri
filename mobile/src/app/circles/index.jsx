/**
 * @file Circles hub screen listing user's shared watch groups and Circle creation card.
 */
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { RefreshControl, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { RowSkeleton } from '@/components/Skeleton';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { Surface } from '@/components/Surface';
import { CircleRow } from '@/features/circles/components/CircleRow';
import { CreateCircleCard } from '@/features/circles/components/CreateCircleCard';
import { useCirclesList } from '@/features/circles/hooks/useCirclesList';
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
  skeletonGap: {
    gap: theme.spacing.xs,
  },
});

/**
 * Renders the user's Circles list alongside inline Circle creation and join navigation.
 *
 * @returns {JSX.Element} Circles list screen.
 */
export default function CirclesIndexScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const scrollY = useSharedValue(0);

  const {
    name,
    setName,
    error,
    circles,
    isLoading,
    isError,
    errorMessage,
    isRefetching,
    refetch,
    isCreating,
    createCircle,
  } = useCirclesList();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/today');
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('circles.title')}
        subtitle={t('circles.subtitle')}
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
      />

      <FlashList
        data={circles}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onScroll={(event) => {
          scrollY.value = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
        ListHeaderComponent={
          <CreateCircleCard
            t={t}
            name={name}
            onChangeName={setName}
            error={error}
            isCreating={isCreating}
            onCreate={createCircle}
            onOpenJoin={() => router.push('/circles/join')}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => refetch()}
            tintColor={theme.colors.primary}
          />
        }
        renderItem={({ item }) => (
          <CircleRow item={item} t={t} onPress={() => router.push(`/circles/${item.id}`)} />
        )}
        ListEmptyComponent={
          isLoading ? (
            <Surface tone="surface" border="hairline" padding="md">
              <View style={styles.skeletonGap}>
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
              pose="perched"
              title={t('circles.title')}
              description={t('circles.empty')}
            />
          )
        }
      />
    </SafeAreaView>
  );
}

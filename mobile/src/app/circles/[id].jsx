/**
 * @file Circle detail screen showing invite actions, shared watches, and member roster.
 */
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { RowSkeleton } from '@/components/Skeleton';
import { ErrorState } from '@/components/StateViews';
import { Surface } from '@/components/Surface';
import { CircleShareActions } from '@/features/circles/components/CircleShareActions';
import { CircleWatchesAndMembers } from '@/features/circles/components/CircleWatchesAndMembers';
import { useCircleDetail } from '@/features/circles/hooks/useCircleDetail';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  body: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
    gap: theme.spacing.lg,
  },
  skeletonWrap: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    gap: theme.spacing.sm,
  },
});

/**
 * Displays Circle metadata, invite sharing tools, shared sources, and owner moderation actions.
 *
 * @returns {JSX.Element} Circle detail screen.
 */
export default function CircleDetailScreen() {
  const { id } = useLocalSearchParams();
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);
  const scrollY = useSharedValue(0);

  const {
    circle,
    userWatches,
    isLoading,
    queryError,
    copied,
    contacts,
    error,
    copyInviteCode,
    shareInvite,
    pickContacts,
    isAddingWatch,
    addWatch,
    removeMember,
  } = useCircleDetail(id);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        eyebrow={circle ? `${circle.memberCount}/30` : undefined}
        title={circle ? circle.name : t('circles.title')}
        subtitle={circle ? t('circles.inviteCode', { code: circle.inviteCode }) : undefined}
        scrollY={scrollY}
        leftAction={
          <Button
            variant="icon"
            size="sm"
            icon="arrow-back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/circles'))}
            accessibilityLabel={t('common.back')}
          />
        }
      />

      {isLoading ? (
        <View style={styles.skeletonWrap}>
          <Surface tone="surface" border="hairline" padding="md">
            <RowSkeleton />
            <RowSkeleton />
          </Surface>
        </View>
      ) : !circle ? (
        <View style={styles.skeletonWrap}>
          <ErrorState
            pose="alert"
            title={t('circles.title')}
            message={queryError || t('common.errorGeneric')}
            retryLabel={t('common.back')}
            onRetry={() => router.back()}
          />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          onScroll={(event) => {
            scrollY.value = event.nativeEvent.contentOffset.y;
          }}
          scrollEventThrottle={16}
          contentContainerStyle={styles.body}
        >
          <CircleShareActions
            t={t}
            copied={copied}
            contacts={contacts}
            error={error}
            onCopyCode={copyInviteCode}
            onShareInvite={shareInvite}
            onPickContacts={pickContacts}
          />

          <CircleWatchesAndMembers
            circle={circle}
            userWatches={userWatches}
            t={t}
            isAddingWatch={isAddingWatch}
            onAddWatch={addWatch}
            onRemoveMember={removeMember}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

/**
 * @file Skeleton loading and Kabootar empty placeholder for the Watching tab.
 */
import { View } from 'react-native';

import { RowSkeleton } from '@/components/Skeleton';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { Surface } from '@/components/Surface';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  skeletonBox: {
    gap: theme.spacing.xs,
  },
});

/**
 * Renders row skeletons while loading, an ErrorState on fetch failure, or a sleeping-Kabootar empty state.
 *
 * @param {object} props - Component props.
 * @param {Function} props.t - Translation helper.
 * @param {boolean} props.isLoading - Shows loading placeholder when true.
 * @param {boolean} [props.isError] - Shows retryable error card when true.
 * @param {string} [props.errorMessage] - Optional error message.
 * @param {Function} [props.onRetry] - Retry callback for error state.
 * @param {Function} props.onBrowseDiscover - Navigates to the Discover tab.
 * @returns {JSX.Element} Loading, error, or empty card.
 */
export function WatchesEmptyState({
  t,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  onBrowseDiscover,
}) {
  const styles = useStyles(createStyles);

  if (isLoading) {
    return (
      <Surface tone="surface" border="hairline" padding="md">
        <View style={styles.skeletonBox}>
          <RowSkeleton />
          <RowSkeleton />
          <RowSkeleton />
        </View>
      </Surface>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title={t('common.error')}
        description={errorMessage}
        actionLabel={t('common.retry')}
        onAction={onRetry}
      />
    );
  }

  return (
    <EmptyState
      pose="sleeping"
      title={t('watching.title')}
      description={t('watching.empty')}
      actionLabel={t('tabs.discover')}
      onAction={onBrowseDiscover}
    />
  );
}

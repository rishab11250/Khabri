/**
 * @file Skeleton loading and Kabootar empty placeholder for the Deadlines screen.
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
 * Renders row skeletons while loading, ErrorState on failure, or a perched-Kabootar empty state.
 *
 * @param {object} props - Component props.
 * @param {Function} props.t - Translation helper.
 * @param {boolean} props.isLoading - Displays skeleton rows while deadlines fetch.
 * @param {boolean} [props.isError] - Displays retryable error state when fetch fails.
 * @param {string} [props.errorMessage] - Optional error message.
 * @param {Function} [props.onRetry] - Retry callback for error state.
 * @param {boolean} props.showAdd - Hides the quick-add CTA when the add Sheet is already open.
 * @param {Function} props.onShowAdd - Opens the manual deadline creation Sheet.
 * @returns {JSX.Element} Empty-state, error, or skeleton card.
 */
export function DeadlinesEmptyState({
  t,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  showAdd,
  onShowAdd,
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
      pose="perched"
      title={t('deadlines.title')}
      description={t('deadlines.empty')}
      actionLabel={!showAdd ? t('deadlines.addTitle') : undefined}
      onAction={!showAdd ? onShowAdd : undefined}
    />
  );
}

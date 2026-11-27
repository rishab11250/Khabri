/**
 * @file Deadlines tab displaying upcoming portal/user deadlines, calendar view, and CSV export.
 */
import { FlashList } from '@shopify/flash-list';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { Header } from '@/components/Header';
import { DeadlineRow } from '@/features/deadlines/components/DeadlineRow';
import { DeadlinesEmptyState } from '@/features/deadlines/components/DeadlinesEmptyState';
import { DeadlinesHeader } from '@/features/deadlines/components/DeadlinesHeader';
import { useDeadlines } from '@/features/deadlines/hooks/useDeadlines';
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
});

/**
 * Renders the Deadlines Ledger list, month grid, and Sheet deadline creation form.
 *
 * @returns {JSX.Element} Deadlines tab screen.
 */
export default function DeadlinesScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const scrollY = useSharedValue(0);
  const [pendingDelete, setPendingDelete] = useState(null);

  const {
    deadlines,
    isLoading,
    isError,
    errorMessage,
    isRefetching,
    refetch,
    viewMode,
    setViewMode,
    showAdd,
    setShowAdd,
    statusError,
    activeCount,
    doneCount,
    dueSoonCount,
    handleExportCsv,
    handleAddCalendar,
    toggleDone,
    removeDeadline,
    control,
    errors,
    isCreating,
    submitAdd,
  } = useDeadlines();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        eyebrow={t('deadlines.remindersActive')}
        title={t('deadlines.title')}
        scrollY={scrollY}
        rightAction={
          <Button
            size="sm"
            variant="filled"
            icon="add"
            label={t('deadlines.addTitle')}
            onPress={() => setShowAdd(true)}
          />
        }
      />

      <FlashList
        data={deadlines}
        extraData={`${viewMode}-${showAdd}-${statusError}`}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onScroll={(event) => {
          scrollY.value = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
        ListHeaderComponent={
          <DeadlinesHeader
            t={t}
            activeCount={activeCount}
            dueSoonCount={dueSoonCount}
            doneCount={doneCount}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            showExport={deadlines.length > 0}
            onExportCsv={handleExportCsv}
            showAdd={showAdd}
            onCloseAdd={() => setShowAdd(false)}
            control={control}
            errors={errors}
            isCreating={isCreating}
            onSubmitAdd={submitAdd}
            statusError={statusError}
            deadlines={deadlines}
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
          <DeadlineRow
            item={item}
            t={t}
            onToggleDone={toggleDone}
            onAddCalendar={handleAddCalendar}
            onDelete={(deadline) => setPendingDelete(deadline)}
          />
        )}
        ListEmptyComponent={
          <DeadlinesEmptyState
            t={t}
            isLoading={isLoading}
            isError={isError}
            errorMessage={errorMessage}
            onRetry={() => refetch()}
            showAdd={showAdd}
            onShowAdd={() => setShowAdd(true)}
          />
        }
      />

      <Dialog
        visible={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title={pendingDelete?.label || t('watching.remove')}
        message={t('deadlines.confirmRemove')}
        cancelLabel={t('common.back')}
        confirmLabel={t('watching.remove')}
        destructive
        onConfirm={() => {
          if (pendingDelete) {
            removeDeadline(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
      />
    </SafeAreaView>
  );
}

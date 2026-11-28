/**
 * @file Deadlines dashboard header with status counters, SegmentedControl switcher, CSV export, and Sheet creation form.
 */
import { Controller } from 'react-hook-form';
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Sheet } from '@/components/Sheet';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { MonthCalendar } from '@/features/deadlines/components/MonthCalendar';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  root: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  statCol: {
    flex: 1,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  segmentWrap: {
    flex: 1,
  },
});

/**
 * Renders summary metric cards, list/calendar toggle, add-deadline modal Sheet, and inline month view.
 *
 * @param {object} props - Component props.
 * @param {Function} props.t - Translation helper.
 * @param {number} props.activeCount - Total pending deadlines.
 * @param {number} props.dueSoonCount - Pending deadlines due within 7 days.
 * @param {number} props.doneCount - Completed deadlines count.
 * @param {'list' | 'calendar'} props.viewMode - Selected presentation mode.
 * @param {Function} props.onChangeViewMode - Switches between list and calendar views.
 * @param {boolean} props.showExport - Enables CSV export button when deadlines exist.
 * @param {Function} props.onExportCsv - Exports all deadlines to CSV and opens share sheet.
 * @param {boolean} props.showAdd - Controls visibility of the add-deadline Sheet.
 * @param {Function} props.onCloseAdd - Closes the add-deadline Sheet.
 * @param {object} props.control - React Hook Form control instance.
 * @param {object} props.errors - React Hook Form validation error map.
 * @param {boolean} props.isCreating - True while creating a deadline.
 * @param {Function} props.onSubmitAdd - Submit callback for the new deadline form.
 * @param {string | null} [props.statusError] - Calendar or mutation feedback error.
 * @param {Array<object>} props.deadlines - Deadlines passed to {@link MonthCalendar}.
 * @returns {JSX.Element} Deadlines list header view.
 */
export function DeadlinesHeader({
  t,
  activeCount,
  dueSoonCount,
  doneCount,
  viewMode,
  onChangeViewMode,
  showExport,
  onExportCsv,
  showAdd,
  onCloseAdd,
  control,
  errors,
  isCreating,
  onSubmitAdd,
  statusError,
  deadlines,
}) {
  const styles = useStyles(createStyles);

  const stats = [
    { value: activeCount, label: 'Active', colorRole: 'ink' },
    { value: dueSoonCount, label: 'Due <= 7d', colorRole: 'primary' },
    { value: doneCount, label: t('deadlines.markDone'), colorRole: 'tertiary' },
  ];

  const viewOptions = [
    { value: 'list', label: t('deadlines.listView'), icon: 'list-outline' },
    { value: 'calendar', label: t('deadlines.calendarView'), icon: 'calendar-outline' },
  ];

  return (
    <View style={styles.root}>
      <View style={styles.statsRow}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.statCol}>
            <Surface tone="surface" border="hairline" padding="sm">
              <Text variant="headline" color={stat.colorRole} tabular>
                {stat.value}
              </Text>
              <Text variant="caption" color="inkMuted" numberOfLines={1}>
                {stat.label}
              </Text>
            </Surface>
          </View>
        ))}
      </View>

      <View style={styles.controlsRow}>
        <View style={styles.segmentWrap}>
          <SegmentedControl
            options={viewOptions}
            value={viewMode}
            onChange={onChangeViewMode}
            accessibilityLabel={t('deadlines.title')}
          />
        </View>
        {showExport ? (
          <Button
            size="sm"
            variant="tonal"
            icon="download-outline"
            label={t('deadlines.exportCsv')}
            onPress={onExportCsv}
          />
        ) : null}
      </View>

      <Sheet
        visible={showAdd}
        onClose={onCloseAdd}
        title={t('deadlines.addTitle')}
        detent="medium"
        footer={
          <Button
            variant="filled"
            size="lg"
            loading={isCreating}
            disabled={isCreating}
            label={t('common.save')}
            onPress={onSubmitAdd}
            fullWidth
          />
        }
      >
        <Controller
          control={control}
          name="label"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label={t('deadlines.addTitle')}
              placeholder={t('deadlines.labelPlaceholder')}
              autoCapitalize="sentences"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.label?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="date"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label={t('deadlines.datePlaceholder')}
              placeholder={t('deadlines.datePlaceholder')}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.date?.message}
            />
          )}
        />
      </Sheet>

      {statusError ? (
        <Text variant="caption" color="primary" weight="medium">
          {statusError}
        </Text>
      ) : null}

      {viewMode === 'calendar' ? <MonthCalendar deadlines={deadlines} /> : null}
    </View>
  );
}

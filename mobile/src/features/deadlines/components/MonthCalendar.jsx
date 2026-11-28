/**
 * @file Compact 7-column month calendar highlighting active deadline dates with day-tap preview.
 */
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/Button';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const createStyles = (theme) => ({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    // 7 weekday columns per row (100 / 7 = ~14.28%).
    width: '14.28%',
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    borderRadius: theme.radii.sm,
  },
  cellDue: {
    backgroundColor: theme.colors.primary,
  },
  cellSelected: {
    borderWidth: theme.borders.double,
    borderColor: theme.colors.ink,
  },
  selectedBox: {
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    borderTopWidth: theme.borders.hairline,
    borderTopColor: theme.colors.outline,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders a navigable month grid marking days that have active deadlines.
 *
 * @param {object} props - Component props.
 * @param {Array<object>} props.deadlines - Deadline objects inspected for `status === 'active'`.
 * @returns {JSX.Element} Interactive month calendar card.
 */
export function MonthCalendar({ deadlines }) {
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(null);
  const styles = useStyles(createStyles);

  const base = new Date();
  const viewDate = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startWeekday = viewDate.getDay();

  const dueByDay = useMemo(() => {
    const map = new Map();
    deadlines
      .filter((d) => d.status === 'active')
      .forEach((d) => {
        const dt = new Date(d.dueAt);
        if (dt.getUTCFullYear() === year && dt.getUTCMonth() === month) {
          const day = dt.getUTCDate();
          const list = map.get(day) || [];
          list.push(d);
          map.set(day, list);
        }
      });
    return map;
  }, [deadlines, month, year]);

  const cells = [
    ...Array.from({ length: startWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const selectedDeadlines = selectedDay ? dueByDay.get(selectedDay) || [] : [];

  return (
    <Surface tone="surface" border="hairline" padding="md">
      <View style={styles.header}>
        <Button
          variant="icon"
          size="sm"
          icon="chevron-back"
          accessibilityLabel="Previous month"
          onPress={() => {
            setMonthOffset((m) => m - 1);
            setSelectedDay(null);
          }}
        />
        <Text variant="title" color="ink">
          {monthLabel}
        </Text>
        <Button
          variant="icon"
          size="sm"
          icon="chevron-forward"
          accessibilityLabel="Next month"
          onPress={() => {
            setMonthOffset((m) => m + 1);
            setSelectedDay(null);
          }}
        />
      </View>

      <View style={styles.grid}>
        {WEEKDAYS.map((dayName) => (
          <View key={dayName} style={styles.cell}>
            <Text variant="caption" color="inkMuted" weight="bold">
              {dayName}
            </Text>
          </View>
        ))}
        {cells.map((day, idx) => {
          const hasDue = day !== null && dueByDay.has(day);
          const isSelected = day !== null && selectedDay === day;
          return (
            <Pressable
              key={idx}
              disabled={!day}
              onPress={() => setSelectedDay(day)}
              style={[
                styles.cell,
                hasDue ? styles.cellDue : null,
                isSelected ? styles.cellSelected : null,
              ]}
            >
              <Text
                variant="caption"
                color={hasDue ? 'onPrimary' : 'ink'}
                weight={hasDue ? 'bold' : 'regular'}
                tabular
              >
                {day ?? ''}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {selectedDeadlines.length > 0 ? (
        <View style={styles.selectedBox}>
          {selectedDeadlines.map((d) => (
            <Text key={d.id} variant="caption" color="primary" weight="bold">
              • {d.label}
            </Text>
          ))}
        </View>
      ) : null}
    </Surface>
  );
}

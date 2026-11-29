/**
 * @file Deadline card displaying CountdownPill, date-shift history, calendar export, and status actions.
 */
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { CountdownPill } from '@/components/CountdownPill';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useCountdown } from '@/hooks/useCountdown';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  wrapper: {
    marginBottom: theme.spacing.md,
  },
  body: {
    gap: theme.spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  details: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  labelDone: {
    textDecorationLine: 'line-through',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
});

/**
 * Renders an exam/scheme deadline row with live days-left urgency highlighting.
 *
 * @param {object} props - Component props.
 * @param {object} props.item - Deadline record (`dueAt`, `previousDueAt`, `status`, `label`, `sourceName`).
 * @param {Function} props.t - Translation helper.
 * @param {Function} props.onToggleDone - Toggles active/done status.
 * @param {Function} props.onAddCalendar - Exports the deadline to the native device calendar.
 * @param {Function} props.onDelete - Requests deletion of the deadline item.
 * @returns {JSX.Element} Deadline item card.
 */
export function DeadlineRow({ item, t, onToggleDone, onAddCalendar, onDelete }) {
  const styles = useStyles(createStyles);
  const countdown = useCountdown(item.dueAt);

  const dueStr = new Date(item.dueAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const oldStr = item.previousDueAt
    ? new Date(item.previousDueAt).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        timeZone: 'UTC',
      })
    : null;

  const isDone = item.status === 'done';
  const isUrgent = !isDone && !countdown.expired && countdown.daysLeft <= 3;

  return (
    <View style={styles.wrapper}>
      <Card tone="surface" border={isUrgent ? 'primary' : 'hairline'} padding="md">
        <View style={styles.body}>
          <View style={styles.topRow}>
            <View style={styles.details}>
              <Text
                variant="title"
                color={isDone ? 'inkMuted' : 'ink'}
                style={isDone ? styles.labelDone : null}
              >
                {item.label}
              </Text>
              <Text variant="caption" color="inkMuted" tabular>
                {dueStr}
                {item.sourceName ? ` · ${item.sourceName}` : ''}
              </Text>
              {oldStr ? (
                <Text variant="caption" color="primary" weight="medium">
                  {t('deadlines.movedFrom', { old: oldStr, next: dueStr })}
                </Text>
              ) : null}
            </View>
            <CountdownPill
              daysLeft={
                countdown.expired ? -Math.max(1, Math.abs(countdown.daysLeft)) : countdown.daysLeft
              }
              label={isDone ? t('deadlines.markDone') : undefined}
              size="sm"
            />
          </View>

          <View style={styles.actions}>
            <Button
              size="sm"
              variant={isDone ? 'filled' : 'tonal'}
              icon={isDone ? 'refresh-outline' : 'checkmark-circle-outline'}
              label={isDone ? t('deadlines.reopen') : t('deadlines.markDone')}
              onPress={() => onToggleDone(item)}
            />
            <Button
              size="sm"
              variant="outlined"
              icon="calendar-outline"
              disabled={Boolean(item.calendarEventId)}
              label={
                item.calendarEventId ? t('deadlines.addedToCalendar') : t('deadlines.addToCalendar')
              }
              onPress={() => onAddCalendar(item)}
            />
            <Button
              size="sm"
              variant="icon"
              icon="trash-outline"
              accessibilityLabel={t('watching.remove')}
              onPress={() => onDelete(item)}
            />
          </View>
        </View>
      </Card>
    </View>
  );
}

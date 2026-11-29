/**
 * @file Subscribed watch card with SourceAvatar, health indicator, swipe actions, and alert controls.
 */
import { Ionicons } from '@expo/vector-icons';
import { useCallback, useRef } from 'react';
import { Pressable, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import { Button } from '@/components/Button';
import { SourceAvatar } from '@/components/SourceAvatar';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { triggerHaptic } from '@/lib/haptics';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  wrapper: {
    marginBottom: theme.spacing.md,
  },
  body: {
    gap: theme.spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
  },
  titleCol: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.pill,
  },
  pillMuted: { backgroundColor: theme.colors.surfaceVariant },
  pillInstant: { backgroundColor: theme.colors.primaryContainer },
  pillAttention: { backgroundColor: theme.colors.warningContainer },
  pillNormal: { backgroundColor: theme.colors.tertiaryContainer },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  swipeMute: {
    backgroundColor: theme.colors.warningContainer,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 84,
    borderRadius: theme.radii.lg,
    marginLeft: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  swipeDelete: {
    backgroundColor: theme.colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 84,
    borderRadius: theme.radii.lg,
    marginLeft: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  swipeRow: {
    flexDirection: 'row',
  },
});

/**
 * Renders a watched source card allowing mute, priority, immediate refresh, and unfollow actions.
 *
 * @param {object} props - Component props.
 * @param {object} props.item - Watch record including populated `source` metadata.
 * @param {Function} props.t - Translation helper.
 * @param {Function} props.onToggleMute - Mutes or unmutes watch alerts.
 * @param {Function} props.onTogglePriority - Toggles instant vs normal alert priority.
 * @param {Function} props.onRefresh - Requests an immediate backend crawl (subject to cooldown).
 * @param {Function} props.onDelete - Requests removal of the watch.
 * @returns {JSX.Element} Watch card element.
 */
export function WatchCard({
  item,
  t,
  isRefreshing = false,
  onToggleMute,
  onTogglePriority,
  onRefresh,
  onDelete,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const swipeableRef = useRef(null);
  const src = item.source;
  const needsAttention = Boolean(
    src?.unsupported || src?.circuitOpenUntil || (src?.failures ?? 0) > 0,
  );
  const lastFetchedMs = src?.lastFetchedAt ? new Date(src.lastFetchedAt).getTime() : 0;
  const inCooldown = Boolean(
    lastFetchedMs && Date.now() - lastFetchedMs < 60 * 60 * 1000 && src?.type !== 'search',
  );

  const checkedStr = src?.lastFetchedAt
    ? t('watching.lastChecked', {
        time: new Date(src.lastFetchedAt).toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      })
    : t('watching.neverChecked');

  const isInstant = item.priority === 'instant';
  const badgeStyle = item.muted
    ? styles.pillMuted
    : needsAttention
      ? styles.pillAttention
      : isInstant
        ? styles.pillInstant
        : styles.pillNormal;
  const badgeColorRole = item.muted
    ? 'inkMuted'
    : needsAttention
      ? 'warning'
      : isInstant
        ? 'primary'
        : 'tertiary';
  const badgeIcon = item.muted
    ? 'notifications-off-outline'
    : needsAttention
      ? 'alert-circle-outline'
      : isInstant
        ? 'flash-outline'
        : 'checkmark-circle-outline';

  const renderRightActions = useCallback(
    () => (
      <View style={styles.swipeRow}>
        <Pressable
          onPress={() => {
            triggerHaptic('selection');
            swipeableRef.current?.close();
            onToggleMute(item);
          }}
          style={styles.swipeMute}
          accessibilityRole="button"
          accessibilityLabel={item.muted ? t('card.unmuteWatch') : t('watching.mute')}
        >
          <Ionicons
            name={item.muted ? 'notifications-outline' : 'notifications-off-outline'}
            size={18}
            color={theme.colors.warning}
          />
          <Text variant="caption" color="warning" weight="bold">
            {item.muted ? t('watching.muted') : t('watching.mute')}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            triggerHaptic('warning');
            swipeableRef.current?.close();
            onDelete(item);
          }}
          style={styles.swipeDelete}
          accessibilityRole="button"
          accessibilityLabel={t('watching.remove')}
        >
          <Ionicons name="trash-outline" size={18} color={theme.colors.primary} />
          <Text variant="caption" color="primary" weight="bold">
            {t('watching.remove')}
          </Text>
        </Pressable>
      </View>
    ),
    [
      item,
      onDelete,
      onToggleMute,
      styles.swipeDelete,
      styles.swipeMute,
      styles.swipeRow,
      t,
      theme.colors.primary,
      theme.colors.warning,
    ],
  );

  return (
    <View style={styles.wrapper}>
      <ReanimatedSwipeable
        ref={swipeableRef}
        friction={2}
        overshootRight={false}
        renderRightActions={renderRightActions}
      >
        <Card tone="surface" border={needsAttention ? 'primary' : 'hairline'} padding="md">
          <View style={styles.body}>
            <View style={styles.headerRow}>
              <SourceAvatar name={item.title} url={src?.url} size="md" />
              <View style={styles.titleCol}>
                <Text variant="title" color="ink">
                  {item.title}
                </Text>
                <View style={styles.metaRow}>
                  <Ionicons name="time-outline" size={13} color={theme.colors.inkMuted} />
                  <Text variant="caption" color="inkMuted" tabular>
                    {src?.category || 'notice'} · {checkedStr}
                  </Text>
                </View>
              </View>
              <View style={[styles.statusPill, badgeStyle]}>
                <Ionicons name={badgeIcon} size={13} color={theme.colors[badgeColorRole]} />
                <Text variant="caption" color={badgeColorRole} weight="bold">
                  {item.muted
                    ? t('watching.muted')
                    : isInstant
                      ? t('watching.instant')
                      : t('watching.normal')}
                </Text>
              </View>
            </View>

            {src?.unsupported ? (
              <Text variant="caption" color="primary" weight="medium">
                {t('watching.unsupported')}
              </Text>
            ) : null}

            <View style={styles.actions}>
              <Button
                size="sm"
                variant={item.muted ? 'tonal' : 'outlined'}
                icon={item.muted ? 'notifications-off-outline' : 'notifications-outline'}
                label={item.muted ? t('watching.muted') : t('watching.mute')}
                onPress={() => onToggleMute(item)}
              />
              <Button
                size="sm"
                variant={isInstant ? 'filled' : 'outlined'}
                icon="flash-outline"
                label={isInstant ? t('watching.instant') : t('watching.normal')}
                onPress={() => onTogglePriority(item)}
              />
              <Button
                size="sm"
                variant="outlined"
                icon="refresh-outline"
                loading={isRefreshing}
                disabled={isRefreshing || inCooldown}
                label={inCooldown ? t('watching.refreshCooldown') : t('watching.refresh')}
                onPress={() => onRefresh(item.id)}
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
      </ReanimatedSwipeable>
    </View>
  );
}

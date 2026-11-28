/**
 * @file Shared watches list, watch-add shortcuts, and Circle member roster section.
 */
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { SectionHeader } from '@/components/Header';
import { ListRow } from '@/components/ListRow';
import { SourceAvatar } from '@/components/SourceAvatar';
import { Surface } from '@/components/Surface';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  group: {
    gap: theme.spacing.sm,
  },
  listCard: {
    borderRadius: theme.radii.lg,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
    overflow: 'hidden',
  },
});

/**
 * Renders shared Circle sources, unshared user watches available to add, and removable members.
 *
 * @param {object} props - Component props.
 * @param {object} props.circle - Detailed Circle payload with `watches`, `members`, and caller `role`.
 * @param {Array<object>} props.userWatches - Caller's active watches eligible to share.
 * @param {Function} props.t - Translation helper.
 * @param {boolean} props.isAddingWatch - Disables add buttons while mutation runs.
 * @param {Function} props.onAddWatch - Shares a watched source into the Circle.
 * @param {Function} props.onRemoveMember - Removes a non-owner member (owner-only).
 * @returns {JSX.Element} Circle watches and members sections.
 */
export function CircleWatchesAndMembers({
  circle,
  userWatches,
  t,
  isAddingWatch,
  onAddWatch,
  onRemoveMember,
}) {
  const styles = useStyles(createStyles);

  return (
    <>
      <View style={styles.group}>
        <SectionHeader title={t('circles.sharedWatches')} />
        {circle.watches.length > 0 ? (
          <Surface tone="surface" border="hairline" padding="none">
            {circle.watches.map((w, idx) => (
              <ListRow
                key={w.id}
                title={w.name}
                subtitle={`${w.category} · ${w.state}`}
                leading={<SourceAvatar name={w.name} url={w.url} size="sm" />}
                divider={idx < circle.watches.length - 1}
              />
            ))}
          </Surface>
        ) : null}
      </View>

      {userWatches.length > 0 ? (
        <View style={styles.group}>
          <SectionHeader title={t('circles.addFromWatching')} />
          {userWatches
            .filter((uw) => !circle.watches.some((cw) => cw.id === uw.sourceId))
            .slice(0, 5)
            .map((uw) => (
              <Button
                key={uw.id}
                size="sm"
                variant="tonal"
                icon="add"
                disabled={isAddingWatch}
                label={uw.title}
                onPress={() => onAddWatch(uw.sourceId)}
                fullWidth
              />
            ))}
        </View>
      ) : null}

      <View style={styles.group}>
        <SectionHeader title={t('circles.membersTitle', { count: circle.memberCount })} />
        <Surface tone="surface" border="hairline" padding="none">
          {circle.members.map((m, idx) => (
            <ListRow
              key={m.userId}
              title={m.name}
              subtitle={m.role}
              leading={<SourceAvatar name={m.name} size="sm" />}
              divider={idx < circle.members.length - 1}
              trailing={
                circle.role === 'owner' && m.role !== 'owner' ? (
                  <Button
                    size="sm"
                    variant="outlined"
                    label={t('watching.remove')}
                    onPress={() => onRemoveMember(m.userId)}
                  />
                ) : null
              }
            />
          ))}
        </Surface>
      </View>
    </>
  );
}

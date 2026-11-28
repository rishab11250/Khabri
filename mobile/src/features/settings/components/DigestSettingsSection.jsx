/**
 * @file Daily digest schedule picker and quiet-hours / urgent-bypass SwitchRow controls.
 */
import { View } from 'react-native';

import { SectionHeader } from '@/components/Header';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Surface } from '@/components/Surface';
import { SwitchRow } from '@/components/SwitchRow';
import { Text } from '@/components/Text';
import { DIGEST_TIMES } from '@/features/settings/constants';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  root: {
    gap: theme.spacing.md,
  },
  group: {
    gap: theme.spacing.sm,
  },
});

/**
 * Renders digest delivery time selection and quiet-hours toggle settings.
 *
 * @param {object} props - Component props.
 * @param {Function} props.t - Translation helper.
 * @param {string} props.digestTime - Preferred IST digest slot (`08:00`, `09:00`, `20:00`).
 * @param {object} props.quietHours - Quiet-hours config (`enabled`, `start`, `end`, `bypassUrgent`).
 * @param {Function} props.onSelectDigestTime - Updates preferred digest time.
 * @param {Function} props.onToggleQuietHours - Toggles quiet-hours suppression on or off.
 * @param {Function} props.onToggleBypassUrgent - Toggles urgent-deadline quiet-hours bypass.
 * @returns {JSX.Element} Digest settings section.
 */
export function DigestSettingsSection({
  t,
  digestTime,
  quietHours,
  onSelectDigestTime,
  onToggleQuietHours,
  onToggleBypassUrgent,
}) {
  const styles = useStyles(createStyles);

  return (
    <View style={styles.root}>
      <SectionHeader title={t('me.digestSection')} />
      <View style={styles.group}>
        <Text variant="caption" color="inkMuted">
          {t('me.digestTimeHelp')}
        </Text>
        <SegmentedControl
          options={DIGEST_TIMES.map((d) => ({ value: d.time, label: d.label }))}
          value={digestTime}
          onChange={onSelectDigestTime}
          accessibilityLabel={t('me.digestSection')}
        />
      </View>

      <Surface tone="surface" border="hairline" padding="none">
        <SwitchRow
          label={t('me.quietHoursTitle')}
          description={t('me.quietHoursHours', { start: quietHours.start, end: quietHours.end })}
          icon="moon-outline"
          value={quietHours.enabled}
          onValueChange={onToggleQuietHours}
          divider={quietHours.enabled}
        />
        {quietHours.enabled ? (
          <SwitchRow
            label={t('me.quietHoursBypass')}
            icon="alarm-outline"
            value={quietHours.bypassHighUrgent}
            onValueChange={onToggleBypassUrgent}
            divider={false}
          />
        ) : null}
      </Surface>
    </View>
  );
}

/**
 * @file Invite-code copy, system share, and contact-picker actions for a Circle detail screen.
 */
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  contactsBody: {
    gap: theme.spacing.xs,
  },
});

/**
 * Renders Circle invite actions and an optional quick-share phonebook contact list.
 *
 * @param {object} props - Component props.
 * @param {Function} props.t - Translation helper.
 * @param {boolean} props.copied - Shows confirmation checkmark briefly after code copy.
 * @param {Array<object>} props.contacts - Selected device contacts eligible for invite sharing.
 * @param {string | null} [props.error] - Optional invite or contacts permission error text.
 * @param {Function} props.onCopyCode - Copies the Circle invite code to the clipboard.
 * @param {Function} props.onShareInvite - Opens the OS share sheet with the invite message.
 * @param {Function} props.onPickContacts - Loads device contacts for quick invites.
 * @returns {JSX.Element} Share actions fragment.
 */
export function CircleShareActions({
  t,
  copied,
  contacts,
  error,
  onCopyCode,
  onShareInvite,
  onPickContacts,
}) {
  const styles = useStyles(createStyles);

  return (
    <>
      <View style={styles.actionsRow}>
        <Button
          size="sm"
          variant="tonal"
          icon={copied ? 'checkmark' : 'copy-outline'}
          label={copied ? t('circles.copied') : t('circles.copyCode')}
          onPress={onCopyCode}
        />
        <Button
          size="sm"
          variant="filled"
          icon="share-social-outline"
          label={t('circles.shareInvite')}
          onPress={onShareInvite}
        />
        <Button
          size="sm"
          variant="outlined"
          icon="person-add-outline"
          label={t('circles.inviteContact')}
          onPress={onPickContacts}
        />
      </View>

      {contacts.length > 0 ? (
        <Surface tone="surface" border="hairline" padding="md">
          <View style={styles.contactsBody}>
            {contacts.slice(0, 6).map((c) => (
              <Button
                key={c.id}
                size="sm"
                variant="tonal"
                label={`${c.name} -> ${t('circles.shareInvite')}`}
                onPress={onShareInvite}
                fullWidth
              />
            ))}
          </View>
        </Surface>
      ) : null}

      {error ? (
        <Text variant="caption" color="primary" weight="medium">
          {error}
        </Text>
      ) : null}
    </>
  );
}

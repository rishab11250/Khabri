/**
 * @file Preview card showing server-verified portal classification before confirming a link watch.
 */
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { TrustTag } from '@/components/TrustTag';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  wrap: {
    marginTop: theme.spacing.md,
  },
  body: {
    gap: theme.spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
});

/**
 * Renders intake check results (`type`, `trust`, extracted snippet) and the watch confirmation button.
 *
 * @param {object} props - Component props.
 * @param {object | null} props.checked - Link intake response from `/v1/intake/link`.
 * @param {Function} props.t - Translation helper.
 * @param {boolean} props.isConfirming - Disables confirmation while watch creation runs.
 * @param {Function} props.onConfirm - Creates a watch for the checked source (or search fallback).
 * @returns {JSX.Element | null} Verification preview card or `null` before link check.
 */
export function CheckedLinkCard({ checked, t, isConfirming, onConfirm }) {
  const styles = useStyles(createStyles);

  if (!checked) return null;

  return (
    <View style={styles.wrap}>
      <Surface tone="surface" border="strong" padding="md">
        <View style={styles.body}>
          <Text variant="title" color="ink">
            {checked.source.name}
          </Text>
          <View style={styles.metaRow}>
            <TrustTag trust={checked.source.trust} />
            <Text variant="caption" color="inkMuted">
              {checked.supported ? checked.source.type : t('add.jsUnsupported')}
            </Text>
          </View>
          {checked.preview ? (
            <Text variant="caption" color="ink" numberOfLines={4}>
              {checked.preview}
            </Text>
          ) : null}
          <Button
            variant="filled"
            loading={isConfirming}
            disabled={isConfirming}
            icon="checkmark-circle-outline"
            label={checked.supported ? t('add.confirmWatch') : t('add.confirmSearchWatch')}
            onPress={onConfirm}
            fullWidth
          />
        </View>
      </Surface>
    </View>
  );
}

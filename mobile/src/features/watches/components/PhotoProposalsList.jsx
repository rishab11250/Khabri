/**
 * @file List of official source candidates and extracted notice dates returned from circular photo scanning.
 */
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { TrustTag } from '@/components/TrustTag';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  stack: {
    gap: theme.spacing.md,
  },
  body: {
    gap: theme.spacing.xs,
  },
  proposalBody: {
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
 * Renders the scanned exam/scheme header and tappable proposed portal cards.
 *
 * @param {object} props - Component props.
 * @param {object | null} props.extracted - Structured fields extracted from the uploaded notice photo.
 * @param {Array<object>} props.proposals - Ranked candidate sources (`title`, `kind`, `trust`, `url`).
 * @param {string | null} [props.error] - Inline watch creation error text.
 * @param {Function} props.t - Translation helper.
 * @param {boolean} props.isConfirming - Disables confirm buttons while watch creation runs.
 * @param {Function} props.onConfirm - Creates a watch from the selected proposal.
 * @returns {JSX.Element} Photo proposals list fragment.
 */
export function PhotoProposalsList({ extracted, proposals, error, t, isConfirming, onConfirm }) {
  const styles = useStyles(createStyles);

  return (
    <View style={styles.stack}>
      {extracted ? (
        <Surface tone="surfaceVariant" border="hairline" padding="md">
          <View style={styles.body}>
            <Text variant="title" color="ink">
              {extracted.examOrScheme || extracted.organization}
            </Text>
            {extracted.dates?.length > 0 ? (
              <Text variant="caption" color="inkMuted" tabular>
                {extracted.dates.join(' · ')}
              </Text>
            ) : null}
          </View>
        </Surface>
      ) : null}

      {error ? (
        <Text variant="caption" color="primary" weight="medium">
          {error}
        </Text>
      ) : null}

      {proposals.map((p, idx) => (
        <Surface key={idx} tone="surface" border="hairline" padding="md">
          <View style={styles.proposalBody}>
            <Text variant="title" color="ink">
              {p.title}
            </Text>
            <View style={styles.metaRow}>
              <TrustTag trust={p.trust} />
              <Text variant="caption" color="inkMuted">
                {p.kind}
              </Text>
            </View>
            <Button
              variant="filled"
              icon="checkmark-circle-outline"
              loading={isConfirming}
              disabled={isConfirming}
              label={t('add.confirmWatch')}
              onPress={() => onConfirm(p)}
              fullWidth
            />
          </View>
        </Surface>
      ))}
    </View>
  );
}

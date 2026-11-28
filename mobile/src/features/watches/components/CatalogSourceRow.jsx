/**
 * @file Discover catalog row displaying SourceAvatar, category/state badge, demo pill, and follow toggle.
 */
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { SourceAvatar } from '@/components/SourceAvatar';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  wrapper: {
    marginBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  leftCol: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  demoBadge: {
    backgroundColor: theme.colors.warningContainer,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.radii.sm,
  },
});

const CATEGORY_COLOR = {
  recruitment: 'secondary',
  scholarship: 'warning',
  scheme: 'tertiary',
};

/**
 * Renders a verified catalog source with a follow/following action button.
 *
 * @param {object} props - Component props.
 * @param {object} props.item - Catalog source metadata (`name`, `category`, `state`, `isDemo`).
 * @param {object | undefined} props.existingWatch - Active watch if the user already follows this source.
 * @param {Function} props.t - Translation helper.
 * @param {boolean} props.isToggling - Disables button while watch mutation runs.
 * @param {Function} props.onToggle - Follow/unfollow toggle handler.
 * @returns {JSX.Element} Catalog source row card.
 */
export function CatalogSourceRow({ item, existingWatch, t, isToggling, onToggle }) {
  const styles = useStyles(createStyles);
  const catColor = CATEGORY_COLOR[item.category] || 'primary';

  return (
    <View style={styles.wrapper}>
      <Card tone="surface" border={existingWatch ? 'strong' : 'hairline'} padding="md">
        <View style={styles.row}>
          <SourceAvatar name={item.name} url={item.url} size="md" />
          <View style={styles.leftCol}>
            <View style={styles.metaRow}>
              <Text variant="caption" color={catColor} weight="bold">
                {item.category || 'notice'}
              </Text>
              <Text variant="caption" color="inkMuted">
                · {item.state}
              </Text>
              {item.isDemo ? (
                <View style={styles.demoBadge}>
                  <Text variant="caption" color="warning" weight="bold">
                    {t('discover.demoBadge')}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text variant="title" color="ink">
              {item.name}
            </Text>
          </View>
          <Button
            size="sm"
            variant={existingWatch ? 'tonal' : 'filled'}
            icon={existingWatch ? 'checkmark' : 'add'}
            disabled={isToggling}
            label={existingWatch ? t('discover.following') : t('discover.follow')}
            onPress={() => onToggle(item, existingWatch)}
          />
        </View>
      </Card>
    </View>
  );
}

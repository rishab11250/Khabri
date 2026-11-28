/**
 * @file Horizontal carousel highlighting top-followed portals in the Discover tab.
 */
import { ScrollView, View } from 'react-native';

import { SectionHeader } from '@/components/Header';
import { SourceAvatar } from '@/components/SourceAvatar';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  root: {
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  scrollContent: {
    gap: theme.spacing.sm,
    paddingRight: theme.spacing.md,
  },
  cardWrap: {
    width: 204,
  },
  cardBody: {
    gap: theme.spacing.xs,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
});

/**
 * Renders quick-follow cards for up to 6 trending catalog sources.
 *
 * @param {object} props - Component props.
 * @param {Array<object>} props.sources - Ordered list of trending catalog sources.
 * @param {Map<string, object>} props.watchBySourceId - Lookup map of currently followed source IDs.
 * @param {Function} props.t - Translation helper.
 * @param {Function} props.onToggleFollow - Follow/unfollow press handler.
 * @returns {JSX.Element | null} Horizontal carousel or `null` when trending list is empty.
 */
export function TrendingCarousel({ sources, watchBySourceId, t, onToggleFollow }) {
  const styles = useStyles(createStyles);

  if (!sources || sources.length === 0) return null;

  return (
    <View style={styles.root}>
      <SectionHeader title={t('discover.trendingTitle')} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sources.slice(0, 6).map((src, idx) => {
          const watched = watchBySourceId.get(src.id);
          return (
            <View key={src.id} style={styles.cardWrap}>
              <Card
                tone={watched ? 'tertiaryContainer' : 'surface'}
                border={watched ? 'strong' : 'hairline'}
                padding="md"
                onPress={() => onToggleFollow(src, watched)}
                accessibilityLabel={src.name}
              >
                <View style={styles.cardBody}>
                  <View style={styles.topRow}>
                    <SourceAvatar name={src.name} url={src.url} size="sm" />
                    <Text variant="caption" color="inkMuted" weight="bold" tabular>
                      #{idx + 1} · {src.category || 'notice'}
                    </Text>
                  </View>
                  <Text variant="bodyLg" color="ink" weight="bold" numberOfLines={2}>
                    {src.name}
                  </Text>
                  <Text variant="caption" color={watched ? 'tertiary' : 'primary'} weight="bold">
                    {watched ? `✓ ${t('discover.following')}` : `+ ${t('discover.follow')}`}
                  </Text>
                </View>
              </Card>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

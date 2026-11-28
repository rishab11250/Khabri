/**
 * @file Horizontal scope FilterChip bar for filtering Ask Khabri queries across all or one watched source.
 */
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';

import { FilterChip } from '@/components/Chip';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  scroll: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: theme.spacing.md,
  },
  scrollContent: {
    gap: theme.spacing.xs,
    alignItems: 'center',
    paddingRight: theme.spacing.md,
  },
});

/**
 * Renders scrollable source filter chips for Ask Khabri context grounding.
 *
 * @param {object} props - Component props.
 * @param {string} props.scope - Active scope identifier (`'all'` or a `sourceId`).
 * @param {Array<object>} props.watches - User's active watched sources.
 * @param {Function} props.onSelect - Callback invoked with the tapped scope ID.
 * @returns {JSX.Element} Horizontal chip scroller.
 */
export function AskScopeFilter({ scope, watches, onSelect }) {
  const { t } = useTranslation();
  const styles = useStyles(createStyles);

  const items = [
    { id: 'all', label: t('ask.scopeAll') },
    ...watches.map((w) => ({ id: w.sourceId, label: w.title })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
    >
      {items.map((item) => (
        <FilterChip
          key={item.id}
          label={item.label}
          selected={scope === item.id}
          onPress={() => onSelect(item.id)}
        />
      ))}
    </ScrollView>
  );
}

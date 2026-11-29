/**
 * @file Interactive action-step checklist card rendered on change detail screens.
 */
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { PressableScale } from '@/components/PressableScale';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  wrap: {
    marginBottom: theme.spacing.md,
  },
  inner: {
    gap: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    minHeight: theme.touchTarget.minSize,
  },
  checkIcon: {
    marginTop: 2,
  },
  itemText: {
    flex: 1,
    flexShrink: 1,
  },
  itemDoneText: {
    textDecorationLine: 'line-through',
  },
});

/**
 * Renders persisted or synthetic checklist items with optimistic local completion state.
 *
 * @param {object} props - Component props.
 * @param {Array<object>} [props.items] - Checklist item objects (`id`, `text`, `done`).
 * @param {object} props.localChecklistDone - Optimistic done-state map keyed by item ID.
 * @param {Function} props.onToggle - Toggle handler invoked with the pressed checklist item.
 * @returns {JSX.Element | null} Checklist card or `null` when empty.
 */
export function ActionChecklist({ items, localChecklistDone, onToggle }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <View style={styles.wrap}>
      <Surface tone="surface" border="hairline" padding="md">
        <View style={styles.inner}>
          <Text variant="title" color="ink">
            {t('card.checklistTitle')}
          </Text>
          {items.map((item) => {
            const isDone =
              localChecklistDone[item.id] !== undefined ? localChecklistDone[item.id] : item.done;
            // Synthetic raw-/tr- fallback items have no ChecklistItem document to toggle in backend.
            const canToggle =
              !String(item.id).startsWith('raw-') && !String(item.id).startsWith('tr-');
            return (
              <PressableScale
                key={item.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isDone, disabled: !canToggle }}
                accessibilityLabel={item.text}
                disabled={!canToggle}
                haptic="selection"
                onPress={() => onToggle(item)}
                style={styles.row}
              >
                <Ionicons
                  name={isDone ? 'checkbox' : 'square-outline'}
                  size={20}
                  color={isDone ? theme.colors.tertiary : theme.colors.primary}
                  style={styles.checkIcon}
                />
                <Text
                  variant="body"
                  color={isDone ? 'inkMuted' : 'ink'}
                  style={[styles.itemText, isDone ? styles.itemDoneText : null]}
                >
                  {item.text}
                </Text>
              </PressableScale>
            );
          })}
        </View>
      </Surface>
    </View>
  );
}

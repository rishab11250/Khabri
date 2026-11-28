/**
 * @file Chat bubble component displaying user questions, grounded answers, and cited change links.
 */
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { PressableScale } from '@/components/PressableScale';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  wrapper: {
    marginBottom: theme.spacing.sm,
  },
  body: {
    gap: theme.spacing.xs,
  },
  citationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.xs,
    minHeight: theme.touchTarget.minSize,
  },
  citationText: {
    flex: 1,
    flexShrink: 1,
  },
});

/**
 * Renders an Ask Khabri conversation message and tappable source citations.
 *
 * @param {object} props - Component props.
 * @param {object} props.item - Message entry containing `role`, `text`, and optional `citations`.
 * @returns {JSX.Element} Chat bubble view.
 */
export function AskMessageBubble({ item }) {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const isUser = item.role === 'user';

  return (
    <View style={styles.wrapper}>
      <Surface
        tone={isUser ? 'primaryContainer' : 'surface'}
        border={isUser ? 'primary' : 'hairline'}
        padding="md"
      >
        <View style={styles.body}>
          <Text variant="body" color="ink" weight={isUser ? 'medium' : 'regular'}>
            {item.text}
          </Text>
          {!isUser ? (
            <Text variant="caption" color="inkMuted">
              {t('card.aiNote')}
            </Text>
          ) : null}
          {item.citations?.map((c) => (
            <PressableScale
              key={c.changeId}
              accessibilityRole="link"
              haptic="selection"
              onPress={() => router.push(`/change/${c.changeId}`)}
              style={styles.citationRow}
            >
              <Ionicons name="document-text-outline" size={16} color={theme.colors.secondary} />
              <Text variant="caption" color="secondary" weight="bold" style={styles.citationText}>
                {c.sourceName} · {c.after.slice(0, 60)}
              </Text>
            </PressableScale>
          ))}
        </View>
      </Surface>
    </View>
  );
}

/**
 * @file Editorial Khabar news card presenting source trust, before/after diff, impact, and swipe actions.
 */
import { Ionicons } from '@expo/vector-icons';
import { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import {
  KhabarCardDiff,
  KhabarCardFooter,
  KhabarCardHeader,
} from '@/features/changes/components/KhabarCardParts';
import { triggerHaptic } from '@/lib/haptics';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

function formatRelativeTime(iso) {
  if (!iso) return '';
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

function deriveHeadline(card) {
  const explicit = card?.analysis?.headline;
  if (explicit && typeof explicit === 'string' && explicit.trim()) {
    return explicit.trim();
  }
  const source = (card?.after || '').trim();
  if (!source) return card?.source?.name || card?.sourceName || '';
  const firstSentence = source.split(/(?<=[.?!।\n])\s+/)[0] || source;
  if (firstSentence.length <= 90) return firstSentence;
  const truncated = firstSentence.slice(0, 90);
  const lastSpace = truncated.lastIndexOf(' ');
  return (lastSpace > 40 ? truncated.slice(0, lastSpace) : truncated).trim();
}

const createStyles = (theme) => ({
  wrapper: {
    marginBottom: theme.spacing.md,
  },
  leadBar: {
    height: 4,
    backgroundColor: theme.colors.primary,
    marginHorizontal: -theme.spacing.lg,
    marginTop: -theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  body: {
    gap: theme.spacing.md,
  },
  swipeLeft: {
    backgroundColor: theme.colors.tertiaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 92,
    borderRadius: theme.radii.lg,
    marginRight: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  swipeRight: {
    backgroundColor: theme.colors.warningContainer,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 92,
    borderRadius: theme.radii.lg,
    marginLeft: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders a detected change card in compact feed mode or expanded detail/share-capture mode.
 *
 * @param {object} props - Component props.
 * @param {object} props.card - Change feed/detail payload.
 * @param {Function} [props.onPress] - Optional tap handler; renders static view when omitted.
 * @param {boolean} [props.compact=true] - Truncates text to two lines when true and not lead.
 * @param {boolean} [props.lead=false] - Highlights card as the top edition story with an accent bar.
 * @param {string} [props.overrideWhy] - Translated "why it matters" string replacing the default analysis.
 * @param {number} [props.index] - Optional list index driving first-8 staggered entrance.
 * @param {Function} [props.onSwipeRead] - Optional right-swipe handler to mark read.
 * @param {Function} [props.onSwipeMute] - Optional left-swipe handler to mute source.
 * @returns {JSX.Element} Khabar card container.
 */
export function KhabarCard({
  card,
  onPress,
  compact = true,
  lead = false,
  overrideWhy,
  index: _index,
  onSwipeRead,
  onSwipeMute,
}) {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const swipeableRef = useRef(null);

  const trust = card.trust ?? 'OFFICIAL';
  const impact = card.impact ?? 'LOW';
  const isHigh = impact === 'HIGH';
  const isCompact = compact && !lead;
  const headline = deriveHeadline(card);
  const timeAgo = formatRelativeTime(card.detectedAt);
  const whyText = overrideWhy || card.analysis?.why;

  const renderLeftActions = useCallback(() => {
    if (!onSwipeRead) return null;
    return (
      <Pressable
        onPress={() => {
          triggerHaptic('success');
          swipeableRef.current?.close();
          onSwipeRead(card);
        }}
        style={styles.swipeLeft}
        accessibilityRole="button"
        accessibilityLabel="Mark read"
      >
        <Ionicons name="checkmark-done-outline" size={20} color={theme.colors.tertiary} />
        <Text variant="caption" color="tertiary" weight="bold">
          {t('deadlines.markDone')}
        </Text>
      </Pressable>
    );
  }, [card, onSwipeRead, styles.swipeLeft, t, theme.colors.tertiary]);

  const renderRightActions = useCallback(() => {
    if (!onSwipeMute) return null;
    return (
      <Pressable
        onPress={() => {
          triggerHaptic('warning');
          swipeableRef.current?.close();
          onSwipeMute(card);
        }}
        style={styles.swipeRight}
        accessibilityRole="button"
        accessibilityLabel={t('watching.mute')}
      >
        <Ionicons name="notifications-off-outline" size={20} color={theme.colors.warning} />
        <Text variant="caption" color="warning" weight="bold">
          {t('watching.mute')}
        </Text>
      </Pressable>
    );
  }, [card, onSwipeMute, styles.swipeRight, t, theme.colors.warning]);

  const cardElement = (
    <Card
      tone="surface"
      border={isHigh ? 'primary' : 'hairline'}
      padding="md"
      onPress={onPress}
      accessibilityLabel={headline}
    >
      {lead ? <View style={styles.leadBar} /> : null}
      <View style={styles.body}>
        <KhabarCardHeader
          trust={trust}
          sourceName={card.source?.name || card.sourceName}
          sourceUrl={card.source?.url || card.sourceUrl || card.evidence?.[0]?.url}
          timeAgo={timeAgo}
          impact={impact}
          t={t}
        />

        <Text
          variant={lead ? 'headlineLg' : 'title'}
          color="ink"
          numberOfLines={isCompact ? 2 : undefined}
        >
          {headline}
        </Text>

        <KhabarCardDiff
          before={card.before}
          after={card.after}
          impact={impact}
          isCompact={isCompact}
          t={t}
        />

        <KhabarCardFooter
          whyText={whyText}
          showWhy={Boolean(whyText)}
          showReadMore={Boolean(isCompact && onPress)}
          isCompact={isCompact}
          t={t}
        />
      </View>
    </Card>
  );

  const swipeWrapped =
    onSwipeRead || onSwipeMute ? (
      <ReanimatedSwipeable
        ref={swipeableRef}
        friction={2}
        activeOffsetX={[-20, 20]}
        failOffsetY={[-10, 10]}
        overshootLeft={false}
        overshootRight={false}
        renderLeftActions={onSwipeRead ? renderLeftActions : undefined}
        renderRightActions={onSwipeMute ? renderRightActions : undefined}
      >
        {cardElement}
      </ReanimatedSwipeable>
    ) : (
      cardElement
    );

  return <View style={styles.wrapper}>{swipeWrapped}</View>;
}

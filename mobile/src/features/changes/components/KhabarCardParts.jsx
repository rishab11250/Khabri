/**
 * @file Sub-components for KhabarCard: source/impact header, before/after rail diff, and why footer.
 */
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { ImpactBadge } from '@/components/ImpactBadge';
import { SourceAvatar } from '@/components/SourceAvatar';
import { Text } from '@/components/Text';
import { TrustTag } from '@/components/TrustTag';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
  },
  sourceWrap: {
    flex: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  sourceMeta: {
    flex: 1,
    flexShrink: 1,
    gap: 2,
  },
  datelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  diffBox: {
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  diffRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  railWrap: {
    alignItems: 'center',
    paddingTop: 5,
  },
  dotBefore: {
    width: 8,
    height: 8,
    borderRadius: theme.radii.pill,
    borderWidth: theme.borders.rule,
    borderColor: theme.colors.outlineStrong,
  },
  railLine: {
    width: 1.5,
    flex: 1,
    backgroundColor: theme.colors.outline,
    marginTop: 4,
  },
  dotAfterBase: {
    width: 8,
    height: 8,
    borderRadius: theme.radii.pill,
  },
  dotHigh: { backgroundColor: theme.colors.primary },
  dotMed: { backgroundColor: theme.colors.warning },
  dotLow: { backgroundColor: theme.colors.tertiary },
  beforeCol: {
    flex: 1,
    flexShrink: 1,
    gap: 2,
  },
  afterCard: {
    flex: 1,
    flexShrink: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.sm,
    borderCurve: 'continuous',
    padding: theme.spacing.sm,
    borderLeftWidth: 3,
    gap: 2,
  },
  borderHigh: { borderLeftColor: theme.colors.primary },
  borderMed: { borderLeftColor: theme.colors.warning },
  borderLow: { borderLeftColor: theme.colors.tertiary },
  whyRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    alignItems: 'flex-start',
  },
  whyIcon: {
    marginTop: 3,
  },
  whyWrap: {
    flex: 1,
    flexShrink: 1,
    gap: 2,
  },
  footer: {
    borderTopWidth: theme.borders.hairline,
    borderTopColor: theme.colors.outline,
    paddingTop: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 32,
  },
});

/**
 * Renders the top metadata row showing SourceAvatar, source name, age, trust tag, and impact badge.
 *
 * @param {object} props - Component props.
 * @param {string} props.trust - Deterministic trust classification (`OFFICIAL`, `REPORTED`, etc.).
 * @param {string} props.sourceName - Human-readable portal title.
 * @param {string} [props.sourceUrl] - Optional source portal URL for favicon lookup.
 * @param {string} props.timeAgo - Compact relative detection age (e.g. `12m`).
 * @param {string} props.impact - Impact severity (`HIGH`, `MEDIUM`, `LOW`).
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} Card header row.
 */
export function KhabarCardHeader({ trust, sourceName, sourceUrl, timeAgo, impact, t }) {
  const styles = useStyles(createStyles);
  const label = sourceName || t('card.unknownSource');

  return (
    <View style={styles.headerRow}>
      <View style={styles.sourceWrap}>
        <SourceAvatar name={label} url={sourceUrl} size="sm" />
        <View style={styles.sourceMeta}>
          <View style={styles.datelineRow}>
            <Text variant="label" color="ink" numberOfLines={1}>
              {label}
            </Text>
            {timeAgo ? (
              <Text variant="caption" color="inkMuted" tabular>
                · {timeAgo}
              </Text>
            ) : null}
          </View>
          <TrustTag trust={trust} />
        </View>
      </View>
      <ImpactBadge impact={impact} />
    </View>
  );
}

function HighlightedDiffText({ before, after, isCompact, highlightColor }) {
  if (!before || !after) {
    return (
      <Text variant="body" color="ink" weight="medium" numberOfLines={isCompact ? 2 : undefined}>
        {after}
      </Text>
    );
  }
  const beforeWords = new Set(
    before
      .toLowerCase()
      .split(/\s+/)
      .map((w) => w.replace(/[^a-z0-9\u0900-\u097F\u0A80-\u0AFF]/gi, ''))
      .filter(Boolean),
  );
  const tokens = after.split(/(\s+)/);
  return (
    <Text variant="body" color="ink" weight="medium" numberOfLines={isCompact ? 2 : undefined}>
      {tokens.map((token, idx) => {
        const clean = token
          .toLowerCase()
          .replace(/[^a-z0-9\u0900-\u097F\u0A80-\u0AFF]/gi, '');
        const isChanged = clean.length > 1 && !beforeWords.has(clean);
        return (
          <Text
            key={idx}
            variant="body"
            color={isChanged ? highlightColor : 'ink'}
            weight={isChanged ? 'bold' : 'medium'}
          >
            {token}
          </Text>
        );
      })}
    </Text>
  );
}

/**
 * Renders the vertical-rail before/after diff block for a detected change.
 *
 * @param {object} props - Component props.
 * @param {string | null | undefined} props.before - Previous official text (omitted on baseline notices).
 * @param {string} props.after - Updated official text.
 * @param {string} props.impact - Severity controlling indicator dot and border colors.
 * @param {boolean} props.isCompact - Clamps snippets to 2 lines when true.
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} Diff comparison panel.
 */
export function KhabarCardDiff({ before, after, impact, isCompact, t }) {
  const styles = useStyles(createStyles);
  const dotTone =
    impact === 'HIGH' ? styles.dotHigh : impact === 'MEDIUM' ? styles.dotMed : styles.dotLow;
  const borderTone =
    impact === 'HIGH'
      ? styles.borderHigh
      : impact === 'MEDIUM'
        ? styles.borderMed
        : styles.borderLow;
  const labelColor =
    impact === 'HIGH' ? 'primary' : impact === 'MEDIUM' ? 'warning' : 'tertiary';

  return (
    <View style={styles.diffBox}>
      {before ? (
        <View style={styles.diffRow}>
          <View style={styles.railWrap}>
            <View style={styles.dotBefore} />
            <View style={styles.railLine} />
          </View>
          <View style={styles.beforeCol}>
            <Text variant="caption" color="inkMuted" weight="bold">
              {t('card.before')}
            </Text>
            <Text variant="body" color="inkMuted" numberOfLines={isCompact ? 2 : undefined}>
              {before}
            </Text>
          </View>
        </View>
      ) : null}

      <View style={styles.diffRow}>
        <View style={styles.railWrap}>
          <View style={[styles.dotAfterBase, dotTone]} />
        </View>
        <View style={[styles.afterCard, borderTone]}>
          <Text variant="caption" color={labelColor} weight="bold">
            {t('card.after')}
          </Text>
          <HighlightedDiffText
            before={before}
            after={after}
            isCompact={isCompact}
            highlightColor={labelColor}
          />
        </View>
      </View>
    </View>
  );
}

/**
 * Renders the AI impact explanation and optional "read more" prompt below the diff.
 *
 * @param {object} props - Component props.
 * @param {string | undefined} props.whyText - Plain-language impact summary.
 * @param {boolean} props.showWhy - Whether to render the explanation block.
 * @param {boolean} props.showReadMore - Whether to show the navigation footer row.
 * @param {boolean} props.isCompact - Clamps explanation text to 2 lines when true.
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} Card footer fragment.
 */
export function KhabarCardFooter({ whyText, showWhy, showReadMore, isCompact, t }) {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  return (
    <>
      {showWhy ? (
        <View style={styles.whyRow}>
          <Ionicons
            name="sparkles-outline"
            size={15}
            color={theme.colors.primary}
            style={styles.whyIcon}
          />
          <View style={styles.whyWrap}>
            <Text variant="body" color="ink" numberOfLines={isCompact ? 2 : undefined}>
              {whyText}
            </Text>
            <Text variant="caption" color="inkMuted">
              {t('card.aiNote')}
            </Text>
          </View>
        </View>
      ) : null}

      {showReadMore ? (
        <View style={styles.footer}>
          <Text variant="label" color="primary" weight="bold">
            {t('card.readMore')}
          </Text>
          <Ionicons name="arrow-forward" size={16} color={theme.colors.primary} />
        </View>
      ) : null}
    </>
  );
}

/**
 * @file Editorial EmptyState and ErrorState views anchored by SVG Kabootar poses and single clear CTAs.
 */
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Kabootar } from '@/components/Kabootar';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxl,
    paddingHorizontal: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  textBlock: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    maxWidth: 320,
  },
  cta: {
    marginTop: theme.spacing.xs,
  },
});

/**
 * Explains why a screen or list is empty alongside a Kabootar pose and one optional next action.
 *
 * @param {object} props - Component props.
 * @param {string} props.title - Empty-state headline.
 * @param {string} [props.description] - Helpful context explaining why nothing appears yet.
 * @param {string} [props.actionLabel] - Optional single action button label.
 * @param {Function} [props.onAction] - Callback invoked when the action button is pressed.
 * @param {'perched'|'flying'|'sleeping'|'alert'|'thinking'} [props.pose='perched'] - Kabootar mascot pose.
 * @param {object|Array} [props.style] - Optional outer card style override.
 * @returns {JSX.Element} Editorial empty-state container.
 */
export function EmptyState({ title, description, actionLabel, onAction, pose = 'perched', style }) {
  const styles = useStyles(createStyles);

  return (
    <Surface tone="surfaceVariant" border="hairline" padding="lg" style={style}>
      <View style={styles.container}>
        <Kabootar pose={pose} size={88} />
        <View style={styles.textBlock}>
          <Text variant="title" color="ink" align="center">
            {title}
          </Text>
          {description ? (
            <Text variant="body" color="inkMuted" align="center">
              {description}
            </Text>
          ) : null}
        </View>
        {actionLabel && onAction ? (
          <View style={styles.cta}>
            <Button label={actionLabel} onPress={onAction} variant="tonal" size="md" />
          </View>
        ) : null}
      </View>
    </Surface>
  );
}

/**
 * Displays a recoverable error state with an alert Kabootar pose, plain message, and retry button.
 *
 * @param {object} props - Component props.
 * @param {string} props.title - Concise error title.
 * @param {string} props.message - Human-readable reason or troubleshooting hint.
 * @param {string} props.retryLabel - Label for the retry action button.
 * @param {Function} [props.onRetry] - Handler invoked when retrying the failed request.
 * @param {'alert'|'thinking'|'perched'} [props.pose='alert'] - Kabootar pose key.
 * @param {object|Array} [props.style] - Optional outer card style override.
 * @returns {JSX.Element} Editorial error-state container.
 */
export function ErrorState({ title, message, retryLabel, onRetry, pose = 'alert', style }) {
  const styles = useStyles(createStyles);

  return (
    <Surface tone="primaryContainer" border="hairline" padding="lg" style={style}>
      <View style={styles.container} accessibilityRole="alert">
        <Kabootar pose={pose} size={84} />
        <View style={styles.textBlock}>
          <Text variant="title" color="ink" align="center">
            {title}
          </Text>
          <Text variant="body" color="inkMuted" align="center">
            {message}
          </Text>
        </View>
        {onRetry ? (
          <View style={styles.cta}>
            <Button
              label={retryLabel}
              onPress={onRetry}
              variant="filled"
              size="md"
              icon="refresh-outline"
            />
          </View>
        ) : null}
      </View>
    </Surface>
  );
}

/**
 * @file Accessible confirmation Dialog with optional destructive alert treatment and warning haptic.
 */
import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, View } from 'react-native';

import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.scrim,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.screen,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderCurve: 'continuous',
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outlineStrong,
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
    ...theme.shadows.overlay,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
});

/**
 * Renders a centered modal confirmation dialog matching the warm editorial palette.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.visible - Controls dialog visibility.
 * @param {Function} props.onClose - Callback invoked on backdrop press or OS back action.
 * @param {string} props.title - Concise dialog headline.
 * @param {string} props.message - Descriptive consequence or explanation text.
 * @param {string} props.confirmLabel - Confirm action button label.
 * @param {Function} props.onConfirm - Confirm callback invoked on primary button press.
 * @param {string} [props.cancelLabel] - Optional cancel button text; hidden if omitted.
 * @param {Function} [props.onCancel] - Cancel handler (defaults to `onClose`).
 * @param {boolean} [props.destructive=false] - Uses warning icon badge and warning haptic when true.
 * @param {boolean} [props.loading=false] - Shows loading state on the confirm button when true.
 * @returns {JSX.Element} Confirmation modal dialog.
 */
export function Dialog({
  visible,
  onClose,
  title,
  message,
  confirmLabel,
  onConfirm,
  cancelLabel,
  onCancel,
  destructive = false,
  loading = false,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  const handleCancel = () => {
    onCancel?.();
    onClose?.();
  };

  return (
    <Modal visible={Boolean(visible)} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} accessibilityViewIsModal onPress={() => {}}>
          <View style={styles.badgeRow}>
            {destructive ? (
              <View style={styles.iconWrap}>
                <Ionicons name="warning-outline" size={20} color={theme.colors.primary} />
              </View>
            ) : null}
            <View style={styles.titleWrap}>
              <Text variant="title" color="ink">
                {title}
              </Text>
            </View>
          </View>
          <Text variant="body" color="inkMuted">
            {message}
          </Text>
          <View style={styles.actions}>
            {cancelLabel ? (
              <Button
                label={cancelLabel}
                onPress={handleCancel}
                variant="outlined"
                size="md"
                disabled={loading}
              />
            ) : null}
            <Button
              label={confirmLabel}
              onPress={onConfirm}
              variant={destructive ? 'filled' : 'tonal'}
              size="md"
              loading={loading}
              haptic={destructive ? 'warning' : 'light'}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

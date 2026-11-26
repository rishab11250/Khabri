/**
 * @file Editorial bottom Sheet modal overlay and native Expo Router formSheet presentation presets.
 */
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { radii } from '@/theme/tokens';
import { useStyles } from '@/theme/useStyles';

export const SHEET_PRESENTATION_OPTIONS = {
  presentation: 'formSheet',
  sheetAllowedDetents: [0.55, 0.92],
  sheetGrabberVisible: true,
  sheetCornerRadius: radii.xl,
};

const createStyles = (theme) => ({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.scrim,
  },
  container: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    borderCurve: 'continuous',
    borderTopWidth: theme.borders.hairline,
    borderLeftWidth: theme.borders.hairline,
    borderRightWidth: theme.borders.hairline,
    borderColor: theme.colors.outlineStrong,
    maxHeight: '88%',
    ...theme.shadows.overlay,
  },
  detentMedium: {
    minHeight: '45%',
  },
  detentLarge: {
    minHeight: '72%',
  },
  detentFull: {
    minHeight: '86%',
  },
  handleRow: {
    alignItems: 'center',
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xs,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.outlineStrong,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.screen,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: theme.borders.hairline,
    borderBottomColor: theme.colors.outline,
  },
  headerCopy: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  body: {
    paddingHorizontal: theme.spacing.screen,
    paddingVertical: theme.spacing.lg,
  },
  footer: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    borderTopWidth: theme.borders.hairline,
    borderTopColor: theme.colors.outline,
  },
});

/**
 * Renders a rounded editorial sheet with detent sizing, keyboard avoidance, and 48dp dismiss button.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.visible - Controls sheet modal visibility.
 * @param {Function} props.onClose - Callback triggered on backdrop press, close button, or back gesture.
 * @param {string} [props.title] - Sheet header headline.
 * @param {string} [props.subtitle] - Optional supporting header copy.
 * @param {'medium'|'large'|'full'} [props.detent='medium'] - Minimum height detent preset.
 * @param {*} [props.footer] - Optional sticky action bar below the scroll area.
 * @param {*} props.children - Scrollable sheet body content.
 * @param {object|Array} [props.style] - Optional sheet container style override.
 * @returns {JSX.Element} Sheet modal element.
 */
export function Sheet({
  visible,
  onClose,
  title,
  subtitle,
  detent = 'medium',
  footer,
  children,
  style,
}) {
  const { t } = useTranslation();
  const styles = useStyles(createStyles);
  const reducedMotion = useReducedMotion();
  const insets = useSafeAreaInsets();

  const detentStyle =
    detent === 'full'
      ? styles.detentFull
      : detent === 'large'
        ? styles.detentLarge
        : styles.detentMedium;

  return (
    <Modal
      visible={Boolean(visible)}
      transparent
      animationType={reducedMotion ? 'fade' : 'slide'}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.root}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
        />
        <View
          accessibilityViewIsModal
          style={[
            styles.container,
            detentStyle,
            { paddingBottom: Math.max(insets.bottom, 16) },
            style,
          ]}
        >
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>
          {title || subtitle ? (
            <View style={styles.header}>
              <View style={styles.headerCopy}>
                {title ? (
                  <Text variant="title" color="ink">
                    {title}
                  </Text>
                ) : null}
                {subtitle ? (
                  <Text variant="caption" color="inkMuted">
                    {subtitle}
                  </Text>
                ) : null}
              </View>
              <Button
                variant="icon"
                size="sm"
                icon="close"
                onPress={onClose}
                accessibilityLabel={t('common.close')}
              />
            </View>
          ) : null}
          <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

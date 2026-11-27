/**
 * @file Onboarding Step 4 screen explaining notification value before requesting permission and completing setup.
 */
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Kabootar } from '@/components/Kabootar';
import { ProgressSteps } from '@/components/ProgressSteps';
import { ScreenShell } from '@/components/ScreenShell';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useOnboardingPermissions } from '@/features/settings/hooks/useOnboarding';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: theme.spacing.lg,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyWrap: {
    gap: theme.spacing.xs,
  },
  whyList: {
    gap: theme.spacing.sm,
  },
  whyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  whyText: {
    flex: 1,
    flexShrink: 1,
  },
  errorWrap: {
    marginBottom: theme.spacing.md,
  },
  actions: {
    gap: theme.spacing.sm,
    paddingBottom: theme.spacing.lg,
  },
});

/**
 * Explains why Khabri asks for notifications, prompts OS opt-in, and persists onboarding completion.
 *
 * @returns {JSX.Element} Onboarding permissions screen.
 */
export default function OnboardingPermissionsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const { saving, error, completeOnboarding } = useOnboardingPermissions();

  return (
    <ScreenShell>
      <ProgressSteps totalSteps={4} currentStep={4} label="4 / 4" />

      <View style={styles.content}>
        <View style={styles.heroRow}>
          <View style={styles.iconCircle}>
            <Ionicons name="notifications-outline" size={30} color={theme.colors.primary} />
          </View>
          <Kabootar pose="alert" size={72} />
        </View>

        <View style={styles.copyWrap}>
          <Text variant="headlineLg" color="ink">
            {t('onboarding.permissionsTitle')}
          </Text>
          <Text variant="body" color="inkMuted">
            {t('onboarding.permissionsSubtitle')}
          </Text>
        </View>

        <Surface tone="surfaceVariant" border="hairline" padding="md">
          <View style={styles.whyList}>
            <View style={styles.whyRow}>
              <Ionicons name="alarm-outline" size={18} color={theme.colors.primary} />
              <Text variant="label" color="ink" style={styles.whyText}>
                {t('deadlines.remindersActive')}
              </Text>
            </View>
            <View style={styles.whyRow}>
              <Ionicons name="moon-outline" size={18} color={theme.colors.secondary} />
              <Text variant="label" color="ink" style={styles.whyText}>
                {t('me.quietHoursTitle')}
              </Text>
            </View>
          </View>
        </Surface>
      </View>

      {error ? (
        <View style={styles.errorWrap}>
          <Text variant="caption" color="primary" weight="medium">
            {error}
          </Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        <Button
          variant="filled"
          size="lg"
          fullWidth
          loading={saving}
          disabled={saving}
          icon="notifications-outline"
          label={saving ? t('onboarding.savingProfile') : t('onboarding.enableNotifications')}
          onPress={() => completeOnboarding(true)}
        />
        <Button
          variant="outlined"
          size="md"
          fullWidth
          disabled={saving}
          label={t('onboarding.skipNotifications')}
          onPress={() => completeOnboarding(false)}
        />
      </View>
    </ScreenShell>
  );
}

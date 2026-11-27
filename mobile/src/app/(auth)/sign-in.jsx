/**
 * @file Email/password sign-in screen with Supabase configuration warning and keyboard-aware layout.
 */
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { ScreenShell } from '@/components/ScreenShell';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { AuthHeader } from '@/features/settings/components/AuthHeader';
import { SignInFormCard } from '@/features/settings/components/SignInFormCard';
import { useAuthSignIn } from '@/features/settings/hooks/useAuthSignIn';
import { isSupabaseConfigured } from '@/lib/env';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xxl,
    paddingTop: theme.spacing.md,
    gap: theme.spacing.lg,
  },
  bannerCopy: {
    gap: theme.spacing.xs,
  },
});

/**
 * Renders the user sign-in view and link to account registration.
 *
 * @returns {JSX.Element} Sign-in screen.
 */
export default function SignInScreen() {
  const { t } = useTranslation();
  const styles = useStyles(createStyles);
  const { language, setLanguage, control, errors, isSubmitting, submitError, submitSignIn } =
    useAuthSignIn();

  return (
    <ScreenShell>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <AuthHeader language={language} onSelectLanguage={setLanguage} t={t} />

          {!isSupabaseConfigured ? (
            <Surface tone="warningContainer" border="hairline" padding="md">
              <View style={styles.bannerCopy}>
                <Text variant="body" color="warning" weight="bold">
                  {t('common.setupMissingTitle')}
                </Text>
                <Text variant="caption" color="warning">
                  {t('common.setupMissingBody')}
                </Text>
              </View>
            </Surface>
          ) : null}

          <SignInFormCard
            control={control}
            errors={errors}
            isSubmitting={isSubmitting}
            submitError={submitError}
            onSubmit={submitSignIn}
            t={t}
          />

          <Link href="/(auth)/sign-up" asChild>
            <Button label={t('auth.switchToSignUp')} variant="tonal" fullWidth />
          </Link>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenShell>
  );
}

/**
 * @file Account registration screen with password-strength validation and keyboard-aware layout.
 */
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

import { Button } from '@/components/Button';
import { ScreenShell } from '@/components/ScreenShell';
import { AuthHeader } from '@/features/settings/components/AuthHeader';
import { SignUpFormCard } from '@/features/settings/components/SignUpFormCard';
import { useAuthSignUp } from '@/features/settings/hooks/useAuthSignUp';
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
});

/**
 * Renders the sign-up form and link back to sign-in.
 *
 * @returns {JSX.Element} Sign-up screen.
 */
export default function SignUpScreen() {
  const { t } = useTranslation();
  const styles = useStyles(createStyles);
  const {
    language,
    setLanguage,
    control,
    errors,
    isSubmitting,
    passwordValue,
    strength,
    submitError,
    notice,
    submitSignUp,
  } = useAuthSignUp();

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

          <SignUpFormCard
            control={control}
            errors={errors}
            isSubmitting={isSubmitting}
            passwordValue={passwordValue}
            strength={strength}
            submitError={submitError}
            notice={notice}
            onSubmit={submitSignUp}
            t={t}
          />

          <Link href="/(auth)/sign-in" asChild>
            <Button label={t('auth.switchToSignIn')} variant="tonal" fullWidth />
          </Link>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenShell>
  );
}

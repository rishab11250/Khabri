/**
 * @file Controlled email/password sign-in form card backed by React Hook Form.
 */
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Controller } from 'react-hook-form';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  title: {
    marginBottom: theme.spacing.lg,
  },
  errorWrap: {
    marginBottom: theme.spacing.md,
  },
  eyeBtn: {
    width: theme.touchTarget.minSize,
    height: theme.touchTarget.minSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

/**
 * Renders email and password fields, error copy, and submit action for sign-in.
 *
 * @param {object} props - Component props.
 * @param {object} props.control - React Hook Form control instance.
 * @param {object} props.errors - Validation errors keyed by field name.
 * @param {boolean} props.isSubmitting - Disables submit button during auth request.
 * @param {string | null} [props.submitError] - Supabase authentication error message.
 * @param {Function} props.onSubmit - Validated form submit handler.
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} Sign-in form card.
 */
export function SignInFormCard({ control, errors, isSubmitting, submitError, onSubmit, t }) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Surface tone="surface" border="hairline" padding="lg">
      <Text variant="headline" color="ink" style={styles.title}>
        {t('auth.signInTitle')}
      </Text>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormField
            label={t('auth.emailLabel')}
            placeholder={t('auth.emailPlaceholder')}
            keyboardType="email-address"
            autoComplete="email"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormField
            label={t('auth.passwordLabel')}
            placeholder={t('auth.passwordPlaceholder')}
            secureTextEntry={!showPassword}
            autoComplete="password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
            trailing={
              <Pressable
                onPress={() => setShowPassword((prev) => !prev)}
                accessibilityRole="button"
                accessibilityLabel={t('auth.passwordLabel')}
                style={styles.eyeBtn}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={theme.colors.inkMuted}
                />
              </Pressable>
            }
          />
        )}
      />

      {submitError ? (
        <View style={styles.errorWrap}>
          <Text variant="caption" color="primary" weight="medium">
            {submitError}
          </Text>
        </View>
      ) : null}

      <Button
        variant="filled"
        size="lg"
        fullWidth
        loading={isSubmitting}
        disabled={isSubmitting}
        label={isSubmitting ? t('common.loading') : t('auth.signInButton')}
        onPress={onSubmit}
      />
    </Surface>
  );
}

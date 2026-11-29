/**
 * @file Controlled sign-up form card featuring password-strength meter and verification notice.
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
  strengthWrap: {
    marginBottom: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  strengthBars: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
  },
  barBase: {
    flex: 1,
    height: 4,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surfaceVariant,
  },
  bar1: { backgroundColor: theme.colors.primary },
  bar2: { backgroundColor: theme.colors.warning },
  bar3: { backgroundColor: theme.colors.secondary },
  bar4: { backgroundColor: theme.colors.tertiary },
  errorWrap: {
    marginBottom: theme.spacing.md,
  },
  noticeWrap: {
    marginBottom: theme.spacing.md,
  },
  eyeBtn: {
    width: theme.touchTarget.minSize,
    height: theme.touchTarget.minSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const STRENGTH_COLOR_ROLE = {
  1: 'primary',
  2: 'warning',
  3: 'secondary',
  4: 'tertiary',
};

/**
 * Renders registration inputs, live 4-segment password strength indicator, and submission controls.
 *
 * @param {object} props - Component props.
 * @param {object} props.control - React Hook Form control instance.
 * @param {object} props.errors - Validation errors keyed by field name.
 * @param {boolean} props.isSubmitting - Disables submit button while creating the account.
 * @param {string} props.passwordValue - Current password input used to decide meter visibility.
 * @param {object} props.strength - Computed password strength score (`0-4`) and label.
 * @param {string | null} [props.submitError] - Registration API error message.
 * @param {string | null} [props.notice] - Email-confirmation notice shown after sign-up.
 * @param {Function} props.onSubmit - Validated form submit handler.
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} Sign-up form card.
 */
export function SignUpFormCard({
  control,
  errors,
  isSubmitting,
  passwordValue,
  strength,
  submitError,
  notice,
  onSubmit,
  t,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [showPassword, setShowPassword] = useState(false);

  const clampedScore = Math.max(1, Math.min(4, strength.score || 1));
  const barTone = styles[`bar${clampedScore}`];
  const labelColor = STRENGTH_COLOR_ROLE[clampedScore] || 'primary';

  return (
    <Surface tone="surface" border="hairline" padding="lg">
      <Text variant="headline" color="ink" style={styles.title}>
        {t('auth.signUpTitle')}
      </Text>

      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormField
            label={t('auth.nameLabel')}
            placeholder={t('auth.namePlaceholder')}
            autoCapitalize="words"
            autoComplete="name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.name?.message}
          />
        )}
      />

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
            autoComplete="new-password"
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

      {passwordValue.length > 0 ? (
        <View style={styles.strengthWrap}>
          <View style={styles.strengthBars}>
            {[1, 2, 3, 4].map((level) => (
              <View
                key={level}
                style={[styles.barBase, level <= strength.score ? barTone : null]}
              />
            ))}
          </View>
          <Text variant="caption" color={labelColor} weight="bold">
            {t('auth.passwordStrengthLabel', { level: strength.label })}
          </Text>
        </View>
      ) : null}

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormField
            label={t('auth.confirmPasswordLabel')}
            placeholder={t('auth.confirmPasswordPlaceholder')}
            secureTextEntry={!showPassword}
            autoComplete="new-password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.confirmPassword?.message}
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

      {notice ? (
        <View style={styles.noticeWrap}>
          <Surface tone="tertiaryContainer" border="hairline" padding="md">
            <Text variant="body" color="tertiary" weight="medium">
              {notice}
            </Text>
          </Surface>
        </View>
      ) : null}

      <Button
        variant="filled"
        size="lg"
        fullWidth
        loading={isSubmitting}
        disabled={isSubmitting}
        label={isSubmitting ? t('common.loading') : t('auth.signUpButton')}
        onPress={onSubmit}
      />
    </Surface>
  );
}

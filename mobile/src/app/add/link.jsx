/**
 * @file Paste-link intake screen validating an official URL and previewing extractability before watching.
 */
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { Header } from '@/components/Header';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { CheckedLinkCard } from '@/features/watches/components/CheckedLinkCard';
import { useAddLink } from '@/features/watches/hooks/useAddLink';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
    gap: theme.spacing.md,
  },
});

/**
 * Validates user-submitted URLs via `/v1/intake/link` and confirms watch subscription.
 *
 * @returns {JSX.Element} Add-by-link screen.
 */
export default function AddLinkScreen() {
  const { url: paramUrl } = useLocalSearchParams();
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);
  const { control, errors, checked, errMsg, isChecking, isConfirming, submitCheck, confirmWatch } =
    useAddLink(paramUrl);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('add.linkTitle')}
        leftAction={
          <Button
            variant="icon"
            size="sm"
            icon="arrow-back"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace('/(tabs)/discover')
            }
            accessibilityLabel={t('common.back')}
          />
        }
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <Surface tone="surface" border="hairline" padding="lg">
            <View>
              <Controller
                control={control}
                name="url"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label={t('add.urlLabel')}
                    placeholder={t('add.urlPlaceholder')}
                    keyboardType="url"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.url?.message}
                  />
                )}
              />

              <Button
                variant="filled"
                size="lg"
                loading={isChecking}
                disabled={isChecking}
                icon="search-outline"
                label={isChecking ? t('common.loading') : t('add.checkUrl')}
                onPress={submitCheck}
                fullWidth
              />
            </View>
          </Surface>

          {errMsg ? (
            <Text variant="caption" color="primary" weight="medium">
              {errMsg}
            </Text>
          ) : null}

          <CheckedLinkCard
            checked={checked}
            t={t}
            isConfirming={isConfirming}
            onConfirm={confirmWatch}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

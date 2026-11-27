/**
 * @file Circle invite-code redemption screen.
 */
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { Header } from '@/components/Header';
import { Surface } from '@/components/Surface';
import { useJoinCircle } from '@/features/circles/hooks/useJoinCircle';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.lg,
  },
});

/**
 * Accepts a Circle invite code (optionally deep-linked) and joins the group.
 *
 * @returns {JSX.Element} Join Circle screen.
 */
export default function JoinCircleScreen() {
  const { code: paramCode } = useLocalSearchParams();
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);
  const { code, setCode, error, isJoining, joinCircle } = useJoinCircle(paramCode);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/circles');
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('circles.joinTitle')}
        leftAction={
          <Button
            variant="icon"
            size="sm"
            icon="arrow-back"
            onPress={handleBack}
            accessibilityLabel={t('common.back')}
          />
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Surface tone="surface" border="hairline" padding="lg">
            <FormField
              label={t('circles.codeLabel')}
              placeholder={t('circles.codePlaceholder')}
              autoCapitalize="characters"
              value={code}
              onChangeText={setCode}
              error={error}
            />

            <Button
              variant="filled"
              size="lg"
              loading={isJoining}
              disabled={isJoining || code.trim().length < 4}
              label={isJoining ? t('common.loading') : t('circles.joinBtn')}
              onPress={joinCircle}
              fullWidth
            />
          </Surface>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/**
 * @file Onboarding Step 1 screen for choosing UI and Samjhao explanation language.
 */
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { Kabootar } from '@/components/Kabootar';
import { ProgressSteps } from '@/components/ProgressSteps';
import { ScreenShell } from '@/components/ScreenShell';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { ONBOARDING_LANGUAGES } from '@/features/settings/constants';
import { useOnboardingLanguage } from '@/features/settings/hooks/useOnboarding';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.md,
  },
  headerCopy: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  list: {
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  scroll: {
    flex: 1,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  cardCopy: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
  footer: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
});

/**
 * Renders English, Hindi, and Gujarati language selection cards.
 *
 * @returns {JSX.Element} Onboarding language screen.
 */
export default function OnboardingLanguageScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const { selected, choose, handleContinue } = useOnboardingLanguage();

  return (
    <ScreenShell>
      <ProgressSteps totalSteps={4} currentStep={1} label="1 / 4" />

      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text variant="headlineLg" color="ink">
            {t('onboarding.languageTitle')}
          </Text>
          <Text variant="body" color="inkMuted">
            {t('onboarding.languageSubtitle')}
          </Text>
        </View>
        <Kabootar pose="perched" size={64} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {ONBOARDING_LANGUAGES.map((item) => {
            const active = selected === item.code;
            return (
              <Card
                key={item.code}
                tone={active ? 'primaryContainer' : 'surface'}
                border={active ? 'primary' : 'hairline'}
                padding="md"
                onPress={() => choose(item.code)}
                accessibilityLabel={item.title}
              >
                <View style={styles.cardRow}>
                  <View style={styles.cardCopy}>
                    <Text variant="title" color="ink">
                      {item.title}
                    </Text>
                    <Text variant="caption" color="inkMuted">
                      {item.subtitle}
                    </Text>
                  </View>
                  <Ionicons
                    name={active ? 'checkmark-circle' : 'ellipse-outline'}
                    size={24}
                    color={active ? theme.colors.primary : theme.colors.inkMuted}
                  />
                </View>
              </Card>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={t('common.continue')}
          onPress={handleContinue}
          variant="filled"
          size="lg"
          fullWidth
        />
      </View>
    </ScreenShell>
  );
}

/**
 * @file Onboarding Step 3 screen for selecting tracked government/exam topic categories.
 */
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { ProgressSteps } from '@/components/ProgressSteps';
import { ScreenShell } from '@/components/ScreenShell';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { INTEREST_CATEGORIES } from '@/constants/india';
import { INTEREST_CATEGORY_ICONS } from '@/features/settings/constants';
import { useOnboardingInterests } from '@/features/settings/hooks/useOnboarding';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  header: {
    marginTop: theme.spacing.lg,
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  scroll: {
    flex: 1,
  },
  list: {
    gap: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  leftRow: {
    flex: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeActive: {
    backgroundColor: theme.colors.primary,
  },
  labelText: {
    flex: 1,
    flexShrink: 1,
  },
  errorWrap: {
    marginBottom: theme.spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.lg,
  },
  backWrap: {
    flex: 1,
  },
  continueWrap: {
    flex: 2,
  },
});

/**
 * Renders multi-select interest category cards during initial profile setup.
 *
 * @returns {JSX.Element} Onboarding interests screen.
 */
export default function OnboardingInterestsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const { selected, error, toggle, handleContinue } = useOnboardingInterests();

  return (
    <ScreenShell>
      <ProgressSteps totalSteps={4} currentStep={3} label="3 / 4" />

      <View style={styles.header}>
        <Text variant="headlineLg" color="ink">
          {t('onboarding.interestsTitle')}
        </Text>
        <Text variant="body" color="inkMuted">
          {t('onboarding.interestsSubtitle')}
        </Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {INTEREST_CATEGORIES.map((cat) => {
            const active = selected.includes(cat);
            const catLabel = t(`onboarding.categories.${cat}`);
            return (
              <Card
                key={cat}
                tone={active ? 'primaryContainer' : 'surface'}
                border={active ? 'primary' : 'hairline'}
                padding="md"
                onPress={() => toggle(cat)}
                accessibilityLabel={catLabel}
              >
                <View style={styles.cardRow}>
                  <View style={styles.leftRow}>
                    <View style={[styles.iconBadge, active && styles.iconBadgeActive]}>
                      <Ionicons
                        name={INTEREST_CATEGORY_ICONS[cat] || 'bookmark-outline'}
                        size={20}
                        color={active ? theme.colors.onPrimary : theme.colors.ink}
                      />
                    </View>
                    <Text variant="bodyLg" color="ink" weight="bold" style={styles.labelText}>
                      {catLabel}
                    </Text>
                  </View>
                  <Ionicons
                    name={active ? 'checkmark-circle' : 'ellipse-outline'}
                    size={22}
                    color={active ? theme.colors.primary : theme.colors.inkMuted}
                  />
                </View>
              </Card>
            );
          })}
        </View>
      </ScrollView>

      {error ? (
        <View style={styles.errorWrap}>
          <Text variant="caption" color="primary" weight="medium">
            {error}
          </Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        <View style={styles.backWrap}>
          <Button
            variant="outlined"
            label={t('common.back')}
            onPress={() => router.back()}
            fullWidth
          />
        </View>
        <View style={styles.continueWrap}>
          <Button
            variant="filled"
            label={t('common.continue')}
            onPress={handleContinue}
            fullWidth
          />
        </View>
      </View>
    </ScreenShell>
  );
}

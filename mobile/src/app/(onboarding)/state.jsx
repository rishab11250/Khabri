/**
 * @file Onboarding Step 2 screen for selecting user state/UT manually or via GPS detection.
 */
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, View } from 'react-native';

import { Button } from '@/components/Button';
import { ProgressSteps } from '@/components/ProgressSteps';
import { ScreenShell } from '@/components/ScreenShell';
import { SearchField } from '@/components/SearchField';
import { Card } from '@/components/Surface';
import { Text } from '@/components/Text';
import { INDIAN_STATES } from '@/constants/india';
import { useOnboardingState } from '@/features/settings/hooks/useOnboarding';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  header: {
    marginTop: theme.spacing.lg,
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  controls: {
    gap: theme.spacing.sm,
  },
  list: {
    flex: 1,
    marginVertical: theme.spacing.md,
  },
  listContent: {
    gap: theme.spacing.xs,
    paddingBottom: theme.spacing.sm,
  },
  stateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  stateName: {
    flex: 1,
    flexShrink: 1,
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
 * Renders the Indian states list with location-detection shortcut and quick filter.
 *
 * @returns {JSX.Element} Onboarding state screen.
 */
export default function OnboardingStateScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [query, setQuery] = useState('');
  const { selectedState, selectState, detecting, statusMessage, detectLocation, handleContinue } =
    useOnboardingState();

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDIAN_STATES;
    return INDIAN_STATES.filter((st) => st.toLowerCase().includes(q));
  }, [query]);

  return (
    <ScreenShell>
      <ProgressSteps totalSteps={4} currentStep={2} label="2 / 4" />

      <View style={styles.header}>
        <Text variant="headlineLg" color="ink">
          {t('onboarding.stateTitle')}
        </Text>
        <Text variant="body" color="inkMuted">
          {t('onboarding.stateSubtitle')}
        </Text>
      </View>

      <View style={styles.controls}>
        <Button
          variant="tonal"
          icon="locate-outline"
          loading={detecting}
          disabled={detecting}
          label={detecting ? t('onboarding.detectingLocation') : t('onboarding.detectLocation')}
          onPress={detectLocation}
          fullWidth
        />
        {statusMessage ? (
          <Text variant="caption" color="secondary" weight="medium">
            {statusMessage}
          </Text>
        ) : null}
        <SearchField value={query} onChangeText={setQuery} placeholder={t('onboarding.allIndia')} />
      </View>

      <FlatList
        data={filteredStates}
        keyExtractor={(item) => item}
        showsVerticalScrollIndicator={false}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const active = selectedState === item;
          const label = item === 'All India' ? t('onboarding.allIndia') : item;
          return (
            <Card
              tone={active ? 'primaryContainer' : 'surface'}
              border={active ? 'primary' : 'hairline'}
              padding="sm"
              onPress={() => selectState(item)}
              accessibilityLabel={label}
            >
              <View style={styles.stateRow}>
                <Text
                  variant="body"
                  color="ink"
                  weight={active ? 'bold' : 'regular'}
                  style={styles.stateName}
                >
                  {label}
                </Text>
                <Ionicons
                  name={active ? 'checkmark-circle' : 'ellipse-outline'}
                  size={20}
                  color={active ? theme.colors.primary : theme.colors.inkMuted}
                />
              </View>
            </Card>
          );
        }}
      />

      <View style={styles.actions}>
        <View style={styles.backWrap}>
          <Button
            variant="outlined"
            label={t('common.back')}
            onPress={() => router.replace('/(onboarding)/language')}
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

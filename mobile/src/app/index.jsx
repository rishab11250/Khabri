/**
 * @file Root launch gate showing an animated Kabootar editorial splash until stores hydrate, then routing.
 */
import { Redirect } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Kabootar } from '@/components/Kabootar';
import { Text } from '@/components/Text';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSessionStore } from '@/store/session';
import { useSettingsStore } from '@/store/settings';
import { durations } from '@/theme/motion';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  splash: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.screen,
    gap: theme.spacing.lg,
  },
  copy: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    maxWidth: 300,
  },
});

/**
 * Holds on an editorial splash screen while session/settings hydrate, then redirects to entry route.
 *
 * @returns {JSX.Element} Splash screen or Redirect element.
 */
export default function IndexGate() {
  const { t } = useTranslation();
  const styles = useStyles(createStyles);
  const reducedMotion = useReducedMotion();

  const hydrated = useSessionStore((s) => s.hydrated);
  const session = useSessionStore((s) => s.session);
  const profile = useSessionStore((s) => s.profile);
  const settingsHydrated = useSettingsStore((s) => s.hydrated);
  const languageChosen = useSettingsStore((s) => s.languageChosen);

  if (!hydrated || !settingsHydrated) {
    return (
      <View style={styles.splash}>
        <Animated.View
          entering={FadeIn.duration(reducedMotion ? durations.reducedFade : durations.base)}
          style={styles.copy}
        >
          <Kabootar pose="flying" size={96} />
          <Text variant="display" color="ink" align="center">
            {t('app.name')}
          </Text>
          <Text variant="body" color="inkMuted" align="center">
            {t('app.tagline')}
          </Text>
        </Animated.View>
      </View>
    );
  }

  if (!session) {
    if (!languageChosen) {
      return <Redirect href="/(onboarding)/language" />;
    }
    return <Redirect href="/(auth)/sign-in" />;
  }

  if (!profile?.onboardingComplete) {
    return <Redirect href="/(onboarding)/state" />;
  }

  return <Redirect href="/(tabs)/today" />;
}

/**
 * @file Account and settings tab managing language, theme, digest schedule, accessibility toggles, and sign-out.
 */
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Header, SectionHeader } from '@/components/Header';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Surface } from '@/components/Surface';
import { SwitchRow } from '@/components/SwitchRow';
import { Text } from '@/components/Text';
import { DigestSettingsSection } from '@/features/settings/components/DigestSettingsSection';
import { ProfileSummaryCard } from '@/features/settings/components/ProfileSummaryCard';
import { SettingsNavList } from '@/features/settings/components/SettingsNavList';
import { SETTINGS_LANGUAGES } from '@/features/settings/constants';
import { useMeSettings } from '@/features/settings/hooks/useMeSettings';
import { sendTestLocalNotification } from '@/lib/push';
import { useSettingsStore } from '@/store/settings';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
    gap: theme.spacing.lg,
  },
  section: {
    gap: theme.spacing.sm,
  },
});

/**
 * Renders profile summary, preferences controls, sub-navigation links, and sign-out button.
 *
 * @returns {JSX.Element} Account settings tab screen.
 */
export default function MeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);
  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const hapticsEnabled = useSettingsStore((s) => s.hapticsEnabled);
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled);
  const reduceMotion = useSettingsStore((s) => s.reduceMotion);
  const setReduceMotion = useSettingsStore((s) => s.setReduceMotion);

  const {
    session,
    profile,
    userEmail,
    avatarInitial,
    language,
    themePreference,
    setThemePreference,
    themeOptions,
    digestTime,
    quietHours,
    navItems,
    handleLanguageChange,
    handleToggleQuietHours,
    handleToggleBypassUrgent,
    handleDigestTimeChange,
    handleSignOut,
  } = useMeSettings();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header title={t('me.title')} scrollY={scrollY} />

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {session ? (
          <ProfileSummaryCard
            profile={profile}
            userEmail={userEmail}
            avatarInitial={avatarInitial}
            t={t}
          />
        ) : null}

        <View style={styles.section}>
          <SectionHeader title={t('me.language')} />
          <SegmentedControl
            options={SETTINGS_LANGUAGES.map((item) => ({ value: item.code, label: item.label }))}
            value={language}
            onChange={handleLanguageChange}
            accessibilityLabel={t('me.language')}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader title={t('me.theme')} />
          <SegmentedControl
            options={themeOptions.map((item) => ({ value: item.key, label: item.label }))}
            value={themePreference}
            onChange={setThemePreference}
            accessibilityLabel={t('me.theme')}
          />
        </View>

        <DigestSettingsSection
          t={t}
          digestTime={digestTime}
          quietHours={quietHours}
          onSelectDigestTime={handleDigestTimeChange}
          onToggleQuietHours={handleToggleQuietHours}
          onToggleBypassUrgent={handleToggleBypassUrgent}
        />

        <Surface tone="surface" border="hairline" padding="none">
          <SwitchRow
            label={t('me.hapticFeedback')}
            icon="pulse-outline"
            value={hapticsEnabled}
            onValueChange={setHapticsEnabled}
          />
          <SwitchRow
            label={t('me.reduceMotion')}
            icon="speedometer-outline"
            value={reduceMotion}
            onValueChange={setReduceMotion}
            divider={false}
          />
        </Surface>

        <Button
          variant="tonal"
          icon="notifications-outline"
          label="Send test notification"
          onPress={() => sendTestLocalNotification().catch(() => {})}
          fullWidth
        />

        <SettingsNavList items={navItems} onNavigate={(route) => router.push(route)} />

        {session ? (
          <Button
            variant="outlined"
            icon="log-out-outline"
            label={t('auth.signOut')}
            onPress={handleSignOut}
            fullWidth
          />
        ) : null}

        <Text variant="caption" color="inkMuted">
          {t('app.unofficialDisclaimer')}
        </Text>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

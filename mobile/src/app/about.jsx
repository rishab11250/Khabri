/**
 * @file About screen displaying version metadata, independence disclaimer, privacy note, and catalog link.
 */
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { AboutContent } from '@/features/settings/components/AboutContent';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
    gap: theme.spacing.lg,
  },
});

/**
 * Renders app attribution, non-government disclaimer, and shortcut to the verified catalog.
 *
 * @returns {JSX.Element} About screen.
 */
export default function AboutScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('about.title')}
        leftAction={
          <Button
            variant="icon"
            size="sm"
            icon="arrow-back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/me'))}
            accessibilityLabel={t('common.back')}
          />
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <AboutContent t={t} />

        <Button
          variant="filled"
          size="lg"
          icon="compass-outline"
          label={t('about.viewCatalog')}
          onPress={() => router.push('/(tabs)/discover')}
          fullWidth
        />
      </ScrollView>
    </SafeAreaView>
  );
}

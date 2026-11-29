/**
 * @file Watch-addition hub letting users pick paste-link intake, photo scan, or catalog browsing.
 */
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { Surface } from '@/components/Surface';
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
  cardInner: {
    gap: theme.spacing.md,
  },
});

/**
 * Renders the three entry routes for monitoring a new official notice source.
 *
 * @returns {JSX.Element} Add-watch hub screen.
 */
export default function AddHubScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('add.title')}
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
      <View style={styles.content}>
        <Surface tone="surface" border="hairline" padding="lg">
          <View style={styles.cardInner}>
            <Button
              variant="filled"
              size="lg"
              icon="link-outline"
              label={t('add.pasteLink')}
              onPress={() => router.push('/add/link')}
              fullWidth
            />
            <Button
              variant="tonal"
              size="lg"
              icon="camera-outline"
              label={t('add.scanPhoto')}
              onPress={() => router.push('/add/photo')}
              fullWidth
            />
            <Button
              variant="outlined"
              size="lg"
              icon="compass-outline"
              label={t('add.browseCatalog')}
              onPress={() => router.replace('/(tabs)/discover')}
              fullWidth
            />
          </View>
        </Surface>
      </View>
    </SafeAreaView>
  );
}

/**
 * @file Review screen listing AI-proposed portal matches extracted from a scanned notice photo.
 */
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { PhotoProposalsList } from '@/features/watches/components/PhotoProposalsList';
import { usePhotoResult } from '@/features/watches/hooks/usePhotoResult';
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
  },
});

/**
 * Displays extracted notice entities and lets the user confirm a proposed watch.
 *
 * @returns {JSX.Element} Photo scan results screen.
 */
export default function AddPhotoResultScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);
  const { extracted, proposals, error, isConfirming, confirmProposal } = usePhotoResult();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('add.proposalsTitle')}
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <PhotoProposalsList
          extracted={extracted}
          proposals={proposals}
          error={error}
          t={t}
          isConfirming={isConfirming}
          onConfirm={confirmProposal}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

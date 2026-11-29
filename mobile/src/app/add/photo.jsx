/**
 * @file Notice/circular camera & gallery scanner screen feeding Gemini Vision source discovery.
 */
import { CameraView } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { Kabootar } from '@/components/Kabootar';
import { Text } from '@/components/Text';
import { useAddPhoto } from '@/features/watches/hooks/useAddPhoto';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  body: {
    flex: 1,
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  previewBox: {
    flex: 1,
    borderColor: theme.colors.outlineStrong,
    borderWidth: theme.borders.hairline,
    borderRadius: theme.radii.lg,
    borderCurve: 'continuous',
    backgroundColor: theme.colors.surface,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  permissionBox: {
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
    alignItems: 'center',
  },
  actions: {
    gap: theme.spacing.sm,
  },
});

/**
 * Captures or selects an exam/notice image and submits it to `/v1/intake/photo`.
 *
 * @returns {JSX.Element} Photo intake screen.
 */
export default function AddPhotoScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);
  const { cameraRef, permission, requestPermission, busy, error, capturePhoto, pickFromGallery } =
    useAddPhoto();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        title={t('add.photoTitle')}
        subtitle={t('add.photoSubtitle')}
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

      <View style={styles.body}>
        <View style={styles.previewBox}>
          {permission?.granted ? (
            <CameraView ref={cameraRef} style={styles.camera} facing="back" />
          ) : (
            <View style={styles.permissionBox}>
              <Kabootar pose="thinking" size={76} />
              <Text variant="body" color="ink" align="center">
                {t('add.cameraPermissionText')}
              </Text>
              <Button
                variant="tonal"
                icon="camera-outline"
                label={t('add.allowCamera')}
                onPress={requestPermission}
              />
            </View>
          )}
        </View>

        {error ? (
          <Text variant="caption" color="primary" weight="medium">
            {error}
          </Text>
        ) : null}

        <View style={styles.actions}>
          {permission?.granted ? (
            <Button
              variant="filled"
              size="lg"
              icon="camera"
              loading={busy}
              disabled={busy}
              label={busy ? t('add.scanningPhoto') : t('add.capturePhoto')}
              onPress={capturePhoto}
              fullWidth
            />
          ) : null}
          <Button
            variant="tonal"
            size="lg"
            icon="images-outline"
            disabled={busy}
            label={t('add.pickGallery')}
            onPress={pickFromGallery}
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

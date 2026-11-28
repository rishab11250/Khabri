/**
 * @file Branded masthead and language switcher rendered above sign-in and sign-up cards.
 */
import { View } from 'react-native';

import { Kabootar } from '@/components/Kabootar';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Text } from '@/components/Text';
import { SETTINGS_LANGUAGES } from '@/features/settings/constants';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  root: {
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  titleCol: {
    flex: 1,
    flexShrink: 1,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders the Khabri title, perched mascot emblem, and quick UI language selector bar.
 *
 * @param {object} props - Component props.
 * @param {string} props.language - Active UI language code (`en`, `hi`, `gu`).
 * @param {Function} props.onSelectLanguage - Language change callback.
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} Auth header block.
 */
export function AuthHeader({ language, onSelectLanguage, t }) {
  const styles = useStyles(createStyles);

  return (
    <View style={styles.root}>
      <View style={styles.headerRow}>
        <View style={styles.titleCol}>
          <Text variant="display" color="ink">
            {t('app.name')}
          </Text>
          <Text variant="body" color="inkMuted">
            {t('auth.subtitle')}
          </Text>
        </View>
        <Kabootar pose="perched" size={64} />
      </View>

      <SegmentedControl
        options={SETTINGS_LANGUAGES.map((l) => ({ value: l.code, label: l.label }))}
        value={language}
        onChange={onSelectLanguage}
        accessibilityLabel={t('me.language')}
      />
    </View>
  );
}

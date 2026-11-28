/**
 * @file Language switcher ("Samjhao") for translating change summaries into English, Hindi, or Gujarati.
 */
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { SegmentedControl } from '@/components/SegmentedControl';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const SAMJHAO_LANGS = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'gu', label: 'ગુજરાતી' },
];

const createStyles = (theme) => ({
  wrap: {
    marginBottom: theme.spacing.md,
    gap: theme.spacing.xs,
  },
});

/**
 * Renders a segmented selector triggering plain-language change translation.
 *
 * @param {object} props - Component props.
 * @param {string} props.explainLang - Currently active explanation language code.
 * @param {boolean} props.disabled - Disables switching while translation request runs.
 * @param {Function} props.onSelect - Callback invoked with selected language code (`en`, `hi`, `gu`).
 * @returns {JSX.Element} Language selector block.
 */
export function SamjhaoSelector({ explainLang, disabled, onSelect }) {
  const { t } = useTranslation();
  const styles = useStyles(createStyles);

  return (
    <View style={styles.wrap}>
      <Text variant="label" color="inkMuted" weight="bold">
        {t('card.explainIn')}
      </Text>
      <SegmentedControl
        options={SAMJHAO_LANGS}
        value={explainLang}
        disabled={disabled}
        onChange={onSelect}
        accessibilityLabel={t('card.explainIn')}
      />
    </View>
  );
}

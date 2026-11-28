/**
 * @file Bottom input bar for submitting natural-language questions to Ask Khabri.
 */
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput, View } from 'react-native';

import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { getFontFamilies, getScriptLineHeight, typeScale } from '@/theme/typography';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  root: {
    gap: theme.spacing.xs,
    paddingTop: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: theme.colors.ink,
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.outlineStrong,
    borderWidth: theme.borders.hairline,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    minHeight: theme.touchTarget.minSize,
    fontSize: typeScale.body.fontSize,
  },
  inputFocused: {
    borderColor: theme.colors.ink,
    borderWidth: theme.borders.double,
  },
});

/**
 * Renders the question text input, inline error label, and send button.
 *
 * @param {object} props - Component props.
 * @param {string} props.question - Controlled question draft text.
 * @param {Function} props.onChangeQuestion - Text update callback.
 * @param {boolean} props.isSending - True while an Ask Khabri request is in flight.
 * @param {string | null} [props.error] - Optional API error banner message.
 * @param {Function} props.onSend - Submit callback.
 * @returns {JSX.Element} Question composer container.
 */
export function AskComposer({ question, onChangeQuestion, isSending, error, onSend }) {
  const { i18n, t } = useTranslation();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [focused, setFocused] = useState(false);

  const fontStyle = useMemo(
    () => ({
      fontFamily: getFontFamilies(i18n.language).body,
      lineHeight: getScriptLineHeight(typeScale.body.lineHeight, i18n.language),
    }),
    [i18n.language],
  );

  return (
    <View style={styles.root}>
      {error ? (
        <Text variant="caption" color="primary" weight="medium">
          {error}
        </Text>
      ) : null}
      <View style={styles.row}>
        <TextInput
          value={question}
          onChangeText={onChangeQuestion}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={t('ask.placeholder')}
          placeholderTextColor={theme.colors.inkMuted}
          style={[styles.input, fontStyle, focused && styles.inputFocused]}
        />
        <Button
          loading={isSending}
          disabled={isSending || question.trim().length < 2}
          icon="send"
          label={isSending ? t('common.loading') : t('ask.send')}
          onPress={onSend}
        />
      </View>
    </View>
  );
}

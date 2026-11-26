/**
 * @file Styled labelled text input with label above field, helper/error text, and 48dp focus boundaries.
 */
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput, View } from 'react-native';

import { Text } from '@/components/Text';
import { getFontFamilies, getScriptLineHeight, typeScale } from '@/theme/typography';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  field: {
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.xs,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.touchTarget.minSize,
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.outlineStrong,
    borderWidth: theme.borders.hairline,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    paddingHorizontal: theme.spacing.lg,
  },
  inputFocused: {
    borderColor: theme.colors.ink,
    borderWidth: theme.borders.double,
  },
  inputError: {
    borderColor: theme.colors.primary,
    borderWidth: theme.borders.double,
  },
  inputDisabled: {
    backgroundColor: theme.colors.surfaceVariant,
    opacity: 0.55,
  },
  input: {
    flex: 1,
    minHeight: theme.touchTarget.minSize,
    color: theme.colors.ink,
    fontSize: typeScale.body.fontSize,
    paddingVertical: theme.spacing.md,
  },
  trailing: {
    marginLeft: theme.spacing.sm,
  },
});

/**
 * Renders a newspaper-styled text input field with focus/error/disabled states and inline feedback.
 *
 * @param {object} props - Component props.
 * @param {string} props.label - Visible field label and accessibility label.
 * @param {string} props.value - Controlled input text value.
 * @param {Function} props.onChangeText - Text change handler.
 * @param {Function} [props.onBlur] - Optional blur handler.
 * @param {Function} [props.onFocus] - Optional focus handler.
 * @param {string} [props.placeholder] - Placeholder text.
 * @param {string} [props.helperText] - Optional guidance displayed when no validation error exists.
 * @param {string | null} [props.error] - Validation error message to show below input.
 * @param {boolean} [props.disabled=false] - Disables editing and reduces contrast when true.
 * @param {boolean} [props.secureTextEntry=false] - Masks input characters when true.
 * @param {string} [props.keyboardType='default'] - Virtual keyboard mode.
 * @param {string} [props.autoCapitalize='none'] - Auto-capitalization mode.
 * @param {string} [props.autoComplete] - Platform autofill hint.
 * @param {*} [props.trailing] - Optional trailing accessory inside the input frame.
 * @param {object|Array} [props.style] - Optional field container style override.
 * @returns {JSX.Element} Labelled form field view.
 */
export function FormField({
  label,
  value,
  onChangeText,
  onBlur,
  onFocus,
  placeholder,
  helperText,
  error,
  disabled = false,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  autoComplete,
  trailing,
  style,
}) {
  const { i18n } = useTranslation();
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

  const handleFocus = (event) => {
    setFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event) => {
    setFocused(false);
    onBlur?.(event);
  };

  return (
    <View style={[styles.field, style]}>
      <Text variant="label" color="ink" weight="medium">
        {label}
      </Text>
      <View
        style={[
          styles.inputWrap,
          focused ? styles.inputFocused : null,
          error ? styles.inputError : null,
          disabled ? styles.inputDisabled : null,
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.inkMuted}
          editable={!disabled}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          accessibilityLabel={label}
          style={[styles.input, fontStyle]}
        />
        {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
      </View>
      {error ? (
        <Text variant="caption" color="primary" weight="medium">
          {error}
        </Text>
      ) : helperText ? (
        <Text variant="caption" color="inkMuted">
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

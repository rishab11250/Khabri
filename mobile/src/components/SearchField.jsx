/**
 * @file Accessible search input field with clear action, focus boundary, and helper/error messaging.
 */
import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, TextInput, View } from 'react-native';

import { Text } from '@/components/Text';
import { triggerHaptic } from '@/lib/haptics';
import { getFontFamilies, getScriptLineHeight, typeScale } from '@/theme/typography';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  wrapper: {
    gap: theme.spacing.xs,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.touchTarget.minSize,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.md,
    borderCurve: 'continuous',
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outlineStrong,
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.xs,
    gap: theme.spacing.sm,
  },
  focused: {
    borderWidth: theme.borders.double,
    borderColor: theme.colors.ink,
  },
  errored: {
    borderWidth: theme.borders.double,
    borderColor: theme.colors.primary,
  },
  disabled: {
    opacity: 0.45,
    backgroundColor: theme.colors.surfaceVariant,
  },
  input: {
    flex: 1,
    minHeight: theme.touchTarget.minSize,
    color: theme.colors.ink,
    fontSize: typeScale.body.fontSize,
    paddingVertical: theme.spacing.sm,
  },
  clearButton: {
    width: theme.touchTarget.minSize,
    height: theme.touchTarget.minSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

function FieldFeedback({ error, helperText }) {
  if (error) {
    return (
      <Text variant="caption" color="primary" weight="medium">
        {error}
      </Text>
    );
  }
  if (helperText) {
    return (
      <Text variant="caption" color="inkMuted">
        {helperText}
      </Text>
    );
  }
  return null;
}

/**
 * Renders a themed search field with leading search glyph, 48dp clear button, and focus/error rings.
 *
 * @param {object} props - Component props.
 * @param {string} props.value - Controlled query text.
 * @param {Function} props.onChangeText - Handler invoked on input text change.
 * @param {string} [props.placeholder] - Placeholder copy.
 * @param {string} [props.label] - Optional visible label above the search bar.
 * @param {string} [props.helperText] - Optional guidance shown below the input.
 * @param {string|null} [props.error] - Optional validation error message shown below the input.
 * @param {Function} [props.onSubmitEditing] - Handler invoked when keyboard search/submit is pressed.
 * @param {Function} [props.onClear] - Optional extra callback invoked after clearing text.
 * @param {boolean} [props.disabled=false] - Disables input editing when true.
 * @param {boolean} [props.autoFocus=false] - Automatically focuses on mount when true.
 * @param {string} [props.accessibilityLabel] - Screen reader label override.
 * @param {object|Array} [props.style] - Optional wrapper style override.
 * @returns {JSX.Element} Styled search input component.
 */
export function SearchField({
  value,
  onChangeText,
  placeholder,
  label,
  helperText,
  error,
  onSubmitEditing,
  onClear,
  disabled = false,
  autoFocus = false,
  accessibilityLabel,
  style,
}) {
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

  const iconColor = error
    ? theme.colors.primary
    : focused
      ? theme.colors.ink
      : theme.colors.inkMuted;

  const handleClear = () => {
    triggerHaptic('selection');
    onChangeText?.('');
    onClear?.();
  };

  return (
    <View style={[styles.wrapper, style]}>
      {label ? (
        <Text variant="label" color="ink">
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.container,
          focused && styles.focused,
          error && styles.errored,
          disabled && styles.disabled,
        ]}
      >
        <Ionicons name="search-outline" size={18} color={iconColor} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onSubmitEditing={onSubmitEditing}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.inkMuted}
          editable={!disabled}
          autoFocus={autoFocus}
          returnKeyType="search"
          accessibilityLabel={accessibilityLabel || label || placeholder}
          style={[styles.input, fontStyle]}
        />
        {value && !disabled ? (
          <Pressable
            onPress={handleClear}
            accessibilityRole="button"
            accessibilityLabel={t('common.clear', { defaultValue: 'Clear search' })}
            style={styles.clearButton}
          >
            <Ionicons name="close-circle" size={18} color={theme.colors.inkMuted} />
          </Pressable>
        ) : null}
      </View>
      <FieldFeedback error={error} helperText={helperText} />
    </View>
  );
}

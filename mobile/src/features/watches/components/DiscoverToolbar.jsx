/**
 * @file Discover header toolbar combining Link/Photo intake buttons, clipboard suggestion, search input, and category filter chips.
 */
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { FilterChip } from '@/components/Chip';
import { SearchField } from '@/components/SearchField';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { INTEREST_CATEGORIES } from '@/constants/india';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  root: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  flexOne: {
    flex: 1,
  },
  clipboardBody: {
    gap: theme.spacing.xs,
  },
  clipboardHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  clipboardBtns: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  },
  pillsScroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  pillsContent: {
    gap: theme.spacing.xs,
    alignItems: 'center',
    paddingRight: theme.spacing.md,
  },
});

/**
 * Renders intake entry actions, optional clipboard URL prompt, search bar, and category filter chips.
 *
 * @param {object} props - Component props.
 * @param {Function} props.t - Translation helper.
 * @param {string | null} props.clipboardUrl - Detected HTTP(S) URL read from device clipboard.
 * @param {Function} props.onClearClipboard - Dismisses the clipboard prompt.
 * @param {Function} props.onWatchClipboard - Navigates directly to link intake with the clipboard URL.
 * @param {Function} props.onPressPasteLink - Opens manual paste-link intake flow.
 * @param {Function} props.onPressScanPhoto - Opens circular photo scanner flow.
 * @param {string} props.search - Controlled catalog search text.
 * @param {Function} props.onChangeSearch - Updates catalog search query.
 * @param {string | null} props.category - Selected category slug or `null` for all.
 * @param {Function} props.onChangeCategory - Selects active category filter.
 * @param {string | null} [props.actionError] - Inline follow/unfollow error message.
 * @returns {JSX.Element} Discover screen filter toolbar.
 */
export function DiscoverToolbar({
  t,
  clipboardUrl,
  onClearClipboard,
  onWatchClipboard,
  onPressPasteLink,
  onPressScanPhoto,
  search,
  onChangeSearch,
  category,
  onChangeCategory,
  actionError,
}) {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  return (
    <View style={styles.root}>
      <View style={styles.ctaRow}>
        <View style={styles.flexOne}>
          <Button
            variant="tonal"
            size="md"
            icon="link-outline"
            label={t('add.pasteLink')}
            onPress={onPressPasteLink}
            fullWidth
          />
        </View>
        <View style={styles.flexOne}>
          <Button
            variant="filled"
            size="md"
            icon="camera-outline"
            label={t('add.scanPhoto')}
            onPress={onPressScanPhoto}
            fullWidth
          />
        </View>
      </View>

      {clipboardUrl ? (
        <Surface tone="primaryContainer" border="primary" padding="md">
          <View style={styles.clipboardBody}>
            <View style={styles.clipboardHead}>
              <Ionicons name="clipboard-outline" size={16} color={theme.colors.primary} />
              <Text variant="caption" color="primary" weight="bold">
                {t('add.clipboardTitle')}
              </Text>
            </View>
            <Text variant="caption" color="ink" numberOfLines={1}>
              {clipboardUrl}
            </Text>
            <View style={styles.clipboardBtns}>
              <Button
                size="sm"
                variant="filled"
                label={t('add.watchLink')}
                onPress={onWatchClipboard}
              />
              <Button
                size="sm"
                variant="outlined"
                label={t('common.skip')}
                onPress={onClearClipboard}
              />
            </View>
          </View>
        </Surface>
      ) : null}

      <SearchField
        value={search}
        onChangeText={onChangeSearch}
        placeholder={t('discover.searchPlaceholder')}
      />

      {actionError ? (
        <Text variant="caption" color="primary" weight="medium">
          {actionError}
        </Text>
      ) : null}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.pillsScroll}
        contentContainerStyle={styles.pillsContent}
      >
        {['', ...INTEREST_CATEGORIES].map((cat) => (
          <FilterChip
            key={cat || 'all'}
            label={cat ? t(`onboarding.categories.${cat}`) : t('discover.allCategories')}
            selected={category === cat}
            onPress={() => onChangeCategory(cat)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

/**
 * @file Dev-only Component Gallery showcasing every Phase 1 token, state, script, and Kabootar pose.
 */
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Chip, FilterChip } from '@/components/Chip';
import { CountdownPill } from '@/components/CountdownPill';
import { Dialog } from '@/components/Dialog';
import { FormField } from '@/components/FormField';
import { Header, SectionHeader } from '@/components/Header';
import { ImpactBadge } from '@/components/ImpactBadge';
import { Kabootar } from '@/components/Kabootar';
import { ListRow } from '@/components/ListRow';
import { OfflineBanner } from '@/components/OfflineBanner';
import { ProgressSteps } from '@/components/ProgressSteps';
import { SearchField } from '@/components/SearchField';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Sheet } from '@/components/Sheet';
import { CardSkeleton, RowSkeleton } from '@/components/Skeleton';
import { Snackbar } from '@/components/Snackbar';
import { SourceAvatar } from '@/components/SourceAvatar';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { Card, Surface } from '@/components/Surface';
import { SwitchRow } from '@/components/SwitchRow';
import { TabBar } from '@/components/TabBar';
import { Text } from '@/components/Text';
import { TrustTag } from '@/components/TrustTag';
import { useSettingsStore } from '@/store/settings';
import { getFontFamilies, getScriptLineHeight, typeScale } from '@/theme/typography';
import { useStyles } from '@/theme/useStyles';
import { useTheme } from '@/theme/useTheme';

const createStyles = (theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  scrollContent: {
    paddingHorizontal: theme.spacing.screen,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xxxl * 2,
    gap: theme.spacing.xl,
  },
  section: { gap: theme.spacing.md },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: theme.spacing.sm },
  stackSm: { gap: theme.spacing.sm },
  stackMd: { gap: theme.spacing.md },
  swatchGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  swatchBox: { width: '47%' },
  swatchColor: {
    height: 36,
    borderRadius: theme.radii.sm,
    marginBottom: theme.spacing.xs,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
  },
  poseCard: { width: '47%', alignItems: 'center', gap: theme.spacing.xs },
  snackbarDock: {
    position: 'absolute',
    left: theme.spacing.screen,
    right: theme.spacing.screen,
    bottom: theme.spacing.xl,
  },
  switchGroup: {
    borderRadius: theme.radii.lg,
    borderWidth: theme.borders.hairline,
    borderColor: theme.colors.outline,
    overflow: 'hidden',
  },
});

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

const LANG_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'gu', label: 'ગુજરાતી' },
];

const SCALE_OPTIONS = [
  { value: '1', label: '1x scale' },
  { value: '2', label: '2x preview' },
];

const PREVIEW_TABS = [
  {
    key: 'today',
    label: 'Today',
    icon: 'newspaper-outline',
    activeIcon: 'newspaper',
    badgeCount: 3,
  },
  { key: 'watching', label: 'Watching', icon: 'eye-outline', activeIcon: 'eye' },
  { key: 'deadlines', label: 'Deadlines', icon: 'calendar-outline', activeIcon: 'calendar' },
  { key: 'discover', label: 'Discover', icon: 'compass-outline', activeIcon: 'compass' },
  { key: 'me', label: 'Me', icon: 'person-outline', activeIcon: 'person' },
];

const KABOOTAR_POSES = ['perched', 'flying', 'sleeping', 'alert', 'thinking'];

const SCRIPT_SPECIMENS = {
  en: {
    headline: 'SSC CGL Tier-II application window extended by seven days',
    body: 'Applicants who submitted incomplete fee receipts before 14 April can now upload corrected documents on the official portal without penalty.',
  },
  hi: {
    headline: 'एसएससी सीजीएल टियर-2 आवेदन तिथि सात दिन बढ़ाई गई',
    body: 'जिन अभ्यर्थियों ने 14 अप्रैल से पहले अपूर्ण शुल्क रसीद अपलोड की थी, वे अब आधिकारिक पोर्टल पर बिना किसी अतिरिक्त शुल्क के दस्तावेज़ सुधार सकते हैं।',
  },
  gu: {
    headline: 'SSC CGL ટિયર-2 અરજીની અંતિમ તારીખ સાત દિવસ લંબાવાઈ',
    body: 'જે ઉમેદવારોએ 14 એપ્રિલ પહેલાં અધૂરી ફી રસીદ અપલોડ કરી હતી, તેઓ હવે કોઈ વધારાના શુલ્ક વિના સત્તાવાર પોર્ટલ પર દસ્તાવેજો સુધારી શકે છે.',
  },
};

function EnvironmentPanel({ styles, scaleMode, setScaleMode, onLanguageChange }) {
  const language = useSettingsStore((s) => s.language);
  const themePreference = useSettingsStore((s) => s.themePreference);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const hapticsEnabled = useSettingsStore((s) => s.hapticsEnabled);
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled);
  const reduceMotion = useSettingsStore((s) => s.reduceMotion);
  const setReduceMotion = useSettingsStore((s) => s.setReduceMotion);

  return (
    <Surface tone="surfaceVariant" border="hairline" padding="md">
      <View style={styles.stackMd}>
        <Text variant="label" color="ink" weight="bold">
          Environment Toggles
        </Text>
        <SegmentedControl
          options={THEME_OPTIONS}
          value={themePreference}
          onChange={setThemePreference}
          accessibilityLabel="Theme switcher"
        />
        <SegmentedControl
          options={LANG_OPTIONS}
          value={language}
          onChange={onLanguageChange}
          accessibilityLabel="Language switcher"
        />
        <SegmentedControl
          options={SCALE_OPTIONS}
          value={scaleMode}
          onChange={setScaleMode}
          accessibilityLabel="Typography scale preview"
        />
        <View style={styles.switchGroup}>
          <SwitchRow
            label="Haptic feedback"
            description="Selection, light impact, success, warning"
            icon="pulse-outline"
            value={hapticsEnabled}
            onValueChange={setHapticsEnabled}
          />
          <SwitchRow
            label="Reduce motion"
            description="Replaces springs with 120ms fades"
            icon="speedometer-outline"
            value={reduceMotion}
            onValueChange={setReduceMotion}
            divider={false}
          />
        </View>
      </View>
    </Surface>
  );
}

function SwatchesAndBadgesSection({ styles, swatches }) {
  return (
    <View style={styles.section}>
      <SectionHeader
        title="1. Tonal Surfaces & Badges"
        subtitle="Contrast-verified light & dark pairs"
      />
      <View style={styles.swatchGrid}>
        {swatches.map((item) => (
          <Surface
            key={item.name}
            tone="surface"
            border="hairline"
            padding="sm"
            style={styles.swatchBox}
          >
            <View style={[styles.swatchColor, { backgroundColor: item.hex }]} />
            <Text variant="caption" color="ink" weight="bold" numberOfLines={1}>
              {item.name}
            </Text>
            <Text variant="caption" color="inkMuted" tabular>
              {item.hex}
            </Text>
          </Surface>
        ))}
      </View>
      <View style={styles.rowWrap}>
        <ImpactBadge impact="HIGH" />
        <ImpactBadge impact="MEDIUM" />
        <ImpactBadge impact="LOW" />
      </View>
      <View style={styles.rowWrap}>
        <TrustTag trust="OFFICIAL" />
        <TrustTag trust="REPORTED" />
        <TrustTag trust="UNVERIFIED" />
      </View>
      <View style={styles.rowWrap}>
        <SourceAvatar name="UPSC" size="sm" />
        <SourceAvatar name="NTA" url="https://nta.ac.in/favicon.ico" size="md" />
        <SourceAvatar name="CBSE Board" size="lg" />
      </View>
    </View>
  );
}

function TypographySection({ styles, language, scaleMode }) {
  const specimen = SCRIPT_SPECIMENS[language] || SCRIPT_SPECIMENS.en;
  const specimenScaleStyle = useMemo(() => {
    const multiplier = scaleMode === '2' ? 1.85 : 1;
    const families = getFontFamilies(language);
    return {
      headline: {
        fontFamily: families.headline,
        fontSize: Math.round(typeScale.title.fontSize * multiplier),
        lineHeight: getScriptLineHeight(
          Math.round(typeScale.title.lineHeight * multiplier),
          language,
        ),
      },
      body: {
        fontFamily: families.body,
        fontSize: Math.round(typeScale.body.fontSize * multiplier),
        lineHeight: getScriptLineHeight(
          Math.round(typeScale.body.lineHeight * multiplier),
          language,
        ),
      },
    };
  }, [language, scaleMode]);

  return (
    <View style={styles.section}>
      <SectionHeader
        title="2. Typography & Script Line-Height"
        subtitle={`Active script: ${language.toUpperCase()} (${scaleMode}x preview)`}
      />
      <Surface tone="surface" border="hairline" padding="md">
        <View style={styles.stackSm}>
          <Text variant="display">Display 32/40</Text>
          <Text variant="headlineLg">HeadlineLg 26/34</Text>
          <Text variant="headline">Headline 22/30</Text>
          <Text variant="title">Title 18/26</Text>
          <Text variant="bodyLg">BodyLg 16/24</Text>
          <Text variant="body">Body 15/22 — readable notice copy</Text>
          <Text variant="label" color="inkMuted">
            Label 13/18 · Medium weight
          </Text>
          <Text variant="caption" color="inkMuted" tabular>
            Caption 12/16 · 2026-04-18 · 04:30 PM
          </Text>
        </View>
      </Surface>
      <Card tone="surfaceVariant" border="hairline" padding="md">
        <View style={styles.stackSm}>
          <Text variant="caption" color="primary" weight="bold">
            LIVE SCRIPT GLYPH CHECK ({language.toUpperCase()} · {scaleMode}x)
          </Text>
          <Text variant="title" color="ink" style={specimenScaleStyle.headline}>
            {specimen.headline}
          </Text>
          <Text variant="body" color="inkMuted" style={specimenScaleStyle.body}>
            {specimen.body}
          </Text>
        </View>
      </Card>
    </View>
  );
}

function ButtonsChipsSection({ styles, showNotice }) {
  const [selectedChip, setSelectedChip] = useState('all');
  const [loadingBtn, setLoadingBtn] = useState(false);

  return (
    <View style={styles.section}>
      <SectionHeader title="3. Buttons & Chips" subtitle="Spring 0.98 press, 48dp touch targets" />
      <View style={styles.rowWrap}>
        <Button
          label="Filled"
          variant="filled"
          onPress={() => showNotice('Primary action pressed', 'success')}
        />
        <Button label="Tonal" variant="tonal" onPress={() => showNotice('Tonal action pressed')} />
        <Button
          label="Outlined"
          variant="outlined"
          onPress={() => showNotice('Outlined pressed')}
        />
        <Button label="Text" variant="text" onPress={() => showNotice('Text pressed')} />
        <Button
          variant="icon"
          icon="bookmark-outline"
          onPress={() => showNotice('Bookmarked')}
          accessibilityLabel="Bookmark"
        />
      </View>
      <View style={styles.rowWrap}>
        <Button label="Small" size="sm" variant="tonal" onPress={() => {}} />
        <Button
          label={loadingBtn ? 'Saving...' : 'Toggle Loading'}
          size="md"
          variant="filled"
          loading={loadingBtn}
          onPress={() => setLoadingBtn((prev) => !prev)}
        />
        <Button label="Disabled" size="md" variant="filled" disabled onPress={() => {}} />
      </View>
      <View style={styles.rowWrap}>
        <Chip label="Quick Link" icon="link-outline" onPress={() => showNotice('Chip tapped')} />
        <FilterChip
          label="All"
          selected={selectedChip === 'all'}
          onPress={() => setSelectedChip('all')}
        />
        <FilterChip
          label="Exams"
          count={4}
          selected={selectedChip === 'exams'}
          onPress={() => setSelectedChip('exams')}
        />
        <FilterChip
          label="Scholarships"
          count={2}
          selected={selectedChip === 'scholarships'}
          onPress={() => setSelectedChip('scholarships')}
        />
        <FilterChip label="Disabled" disabled selected={false} onPress={() => {}} />
      </View>
    </View>
  );
}

function InputsSection({ styles, placeholder }) {
  const [searchQuery, setSearchQuery] = useState('NTA NEET');
  const [formValue, setFormValue] = useState('aarav@example.com');
  const [notifEnabled, setNotifEnabled] = useState(true);

  return (
    <View style={styles.section}>
      <SectionHeader
        title="4. Fields, Segments & Switches"
        subtitle="Default, focus, error, disabled"
      />
      <SearchField
        label="Search sources"
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={placeholder}
        helperText="Supports 48dp clear touch target"
      />
      <SearchField
        value="bad query"
        onChangeText={() => {}}
        error="Network unavailable while searching"
      />
      <FormField
        label="Email address"
        value={formValue}
        onChangeText={setFormValue}
        placeholder="aarav@example.com"
        helperText="Official digest updates go here"
      />
      <FormField
        label="Validation error state"
        value="invalid-url"
        onChangeText={() => {}}
        error="Enter a valid https:// official portal URL"
      />
      <FormField
        label="Disabled field"
        value="Locked verified source"
        onChangeText={() => {}}
        disabled
      />
      <Surface tone="surface" border="hairline" padding="none">
        <SwitchRow
          label="Instant exam alerts"
          description="Push notifications when deadlines shift"
          icon="notifications-outline"
          value={notifEnabled}
          onValueChange={setNotifEnabled}
        />
        <SwitchRow
          label="Disabled preference"
          description="Requires OS notification permission"
          value={false}
          onValueChange={() => {}}
          disabled
          divider={false}
        />
      </Surface>
    </View>
  );
}

function RowsCountdownSection({ styles, showNotice }) {
  return (
    <View style={styles.section}>
      <SectionHeader
        title="5. ListRow, Swipe & Countdown"
        subtitle="Swipe row right/left for actions"
      />
      <Surface tone="surface" border="hairline" padding="none">
        <ListRow
          title="UPSC Civil Services Prelims"
          subtitle="Admit card window verified 2h ago"
          leading={<SourceAvatar name="UPSC" size="md" />}
          trailing={<CountdownPill daysLeft={3} size="sm" />}
          leftAction={{
            label: 'Mark Read',
            icon: 'checkmark-done-outline',
            tone: 'tertiary',
            onPress: () => showNotice('Marked as read', 'success'),
          }}
          rightAction={{
            label: 'Mute',
            icon: 'notifications-off-outline',
            tone: 'warning',
            onPress: () => showNotice('Source muted', 'warning'),
          }}
          onPress={() => showNotice('Opened UPSC watch')}
        />
        <ListRow
          title="Disabled watch entry"
          subtitle="Archived cycle"
          leading={<SourceAvatar name="SSC" size="md" />}
          trailing={<CountdownPill daysLeft={-2} size="sm" />}
          disabled
          divider={false}
          onPress={() => {}}
        />
      </Surface>
      <View style={styles.rowWrap}>
        <CountdownPill daysLeft={0} />
        <CountdownPill daysLeft={5} />
        <CountdownPill daysLeft={21} />
        <CountdownPill daysLeft={-3} />
      </View>
    </View>
  );
}

function OverlaysSection({ styles, onOpenSheet, onOpenDialog, showNotice }) {
  const [activeTab, setActiveTab] = useState('today');
  const [step, setStep] = useState(2);

  return (
    <View style={styles.section}>
      <SectionHeader
        title="6. Progress, TabBar & Overlays"
        subtitle="Native overlays & undo feedback"
      />
      <ProgressSteps totalSteps={4} currentStep={step} label={`Step ${step} of 4`} />
      <View style={styles.rowWrap}>
        <Button
          label="Prev Step"
          size="sm"
          variant="outlined"
          disabled={step <= 1}
          onPress={() => setStep((s) => Math.max(1, s - 1))}
        />
        <Button
          label="Next Step"
          size="sm"
          variant="tonal"
          disabled={step >= 4}
          onPress={() => setStep((s) => Math.min(4, s + 1))}
        />
      </View>
      <Surface tone="surface" border="hairline" padding="none">
        <TabBar items={PREVIEW_TABS} activeKey={activeTab} onSelect={setActiveTab} />
      </Surface>
      <View style={styles.rowWrap}>
        <Button label="Open Sheet" variant="tonal" onPress={onOpenSheet} />
        <Button label="Open Dialog" variant="outlined" onPress={onOpenDialog} />
        <Button
          label="Trigger Snackbar"
          variant="filled"
          onPress={() => showNotice('Notice archived', 'default')}
        />
      </View>
    </View>
  );
}

function StatesPosesSection({ styles, showNotice }) {
  return (
    <View style={styles.section}>
      <SectionHeader
        title="7. States, Offline & Kabootar Poses"
        subtitle="5 editorial vector poses"
      />
      <OfflineBanner forceVisible />
      <CardSkeleton />
      <Surface tone="surface" border="hairline" padding="md">
        <RowSkeleton />
        <RowSkeleton />
      </Surface>
      <EmptyState
        pose="perched"
        title="You are all caught up"
        description="No unread notices today. New verified changes appear here every morning."
        actionLabel="Browse Sources"
        onAction={() => showNotice('Would navigate to Discover')}
      />
      <ErrorState
        pose="alert"
        title="Could not refresh portal"
        message="The official server timed out while fetching notices. Cached items stay available."
        retryLabel="Retry fetch"
        onRetry={() => showNotice('Retrying fetch...', 'success')}
      />
      <View style={styles.swatchGrid}>
        {KABOOTAR_POSES.map((pose) => (
          <Surface key={pose} tone="surface" border="hairline" padding="md" style={styles.poseCard}>
            <Kabootar pose={pose} size={80} />
            <Text variant="label" color="ink" weight="bold">
              {pose}
            </Text>
          </Surface>
        ))}
      </View>
    </View>
  );
}

/**
 * Renders the dev-only Phase 1 interactive component gallery for mobile verification.
 *
 * @returns {JSX.Element | null} Component showcase in development, or `null` in production builds.
 */
export default function ComponentGalleryScreen() {
  const router = useRouter();
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const { i18n, t } = useTranslation();

  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  const [scaleMode, setScaleMode] = useState('1');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackbarState, setSnackbarState] = useState({
    visible: false,
    message: '',
    tone: 'default',
  });

  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const swatches = useMemo(
    () => [
      { name: 'background', hex: theme.colors.background },
      { name: 'surface', hex: theme.colors.surface },
      { name: 'surfaceVariant', hex: theme.colors.surfaceVariant },
      { name: 'primaryContainer', hex: theme.colors.primaryContainer },
      { name: 'secondaryContainer', hex: theme.colors.secondaryContainer },
      { name: 'tertiaryContainer', hex: theme.colors.tertiaryContainer },
      { name: 'warningContainer', hex: theme.colors.warningContainer },
      { name: 'primary', hex: theme.colors.primary },
    ],
    [theme.colors],
  );

  if (!__DEV__) {
    return null;
  }

  const showNotice = (message, tone = 'default') => {
    setSnackbarState({ visible: true, message, tone });
  };

  const handleLanguageChange = (nextLang) => {
    setLanguage(nextLang);
    i18n.changeLanguage(nextLang);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Header
        eyebrow="PHASE 1 · DEV GALLERY"
        title={t('gallery.title')}
        subtitle="Morning paper, modern app — live device check"
        scrollY={scrollY}
        leftAction={
          <Button
            variant="icon"
            size="sm"
            icon="arrow-back"
            onPress={() => router.back()}
            accessibilityLabel={t('common.back')}
          />
        }
        rightAction={<ImpactBadge impact="HIGH" />}
      />

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      >
        <EnvironmentPanel
          styles={styles}
          scaleMode={scaleMode}
          setScaleMode={setScaleMode}
          onLanguageChange={handleLanguageChange}
        />
        <SwatchesAndBadgesSection styles={styles} swatches={swatches} />
        <TypographySection styles={styles} language={language} scaleMode={scaleMode} />
        <ButtonsChipsSection styles={styles} showNotice={showNotice} />
        <InputsSection styles={styles} placeholder={t('discover.searchPlaceholder')} />
        <RowsCountdownSection styles={styles} showNotice={showNotice} />
        <OverlaysSection
          styles={styles}
          onOpenSheet={() => setSheetOpen(true)}
          onOpenDialog={() => setDialogOpen(true)}
          showNotice={showNotice}
        />
        <StatesPosesSection styles={styles} showNotice={showNotice} />
      </Animated.ScrollView>

      <View style={styles.snackbarDock} pointerEvents="box-none">
        <Snackbar
          visible={snackbarState.visible}
          message={snackbarState.message}
          tone={snackbarState.tone}
          actionLabel={t('common.undo')}
          onAction={() => {}}
          onDismiss={() => setSnackbarState((prev) => ({ ...prev, visible: false }))}
        />
      </View>

      <Sheet
        visible={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Source & Trust Details"
        subtitle="Why am I seeing this notice?"
        detent="medium"
        footer={
          <Button label="Done" variant="filled" fullWidth onPress={() => setSheetOpen(false)} />
        }
      >
        <View style={styles.stackMd}>
          <TrustTag trust="OFFICIAL" />
          <Text variant="body" color="inkMuted">
            Fetched directly from ssc.gov.in PDF circulars and diffed against last verified
            snapshot.
          </Text>
        </View>
      </Sheet>

      <Dialog
        visible={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Remove this watch?"
        message="You will stop receiving change digests and deadline alerts for SSC CGL Notices."
        cancelLabel={t('common.back')}
        confirmLabel={t('watching.remove')}
        destructive
        onConfirm={() => {
          setDialogOpen(false);
          showNotice('Watch removed', 'warning');
        }}
      />
    </SafeAreaView>
  );
}

/**
 * @file Grounded conversational Q&A screen ("Ask Khabri") scoped to user's watched portals.
 */
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Header } from '@/components/Header';
import { EmptyState } from '@/components/StateViews';
import { Text } from '@/components/Text';
import { AskComposer } from '@/features/changes/components/AskComposer';
import { AskMessageBubble } from '@/features/changes/components/AskMessageBubble';
import { AskScopeFilter } from '@/features/changes/components/AskScopeFilter';
import { useAskKhabri } from '@/features/changes/hooks/useAskKhabri';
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
  },
  list: {
    flex: 1,
  },
  suggestionsScroll: {
    flexGrow: 0,
    flexShrink: 0,
    paddingTop: theme.spacing.sm,
  },
  suggestionsRow: {
    gap: theme.spacing.xs,
    paddingRight: theme.spacing.md,
  },
});

const SUGGESTION_PROMPTS = [
  'What changed this week?',
  'Any upcoming deadlines?',
  'Summarize high-impact notices',
  'What documents do I need?',
];

/**
 * Renders scope filters, chat transcript with clickable citations, remaining quota, and composer.
 *
 * @returns {JSX.Element} Ask Khabri screen.
 */
export default function AskKhabriScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useStyles(createStyles);
  const insets = useSafeAreaInsets();

  const {
    scope,
    setScope,
    question,
    setQuestion,
    messages,
    remaining,
    error,
    watches,
    isSending,
    sendQuestion,
  } = useAskKhabri();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Header
        title={t('ask.title')}
        subtitle={t('ask.subtitle')}
        leftAction={
          <Button
            variant="icon"
            size="sm"
            icon="arrow-back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/today'))}
            accessibilityLabel={t('common.back')}
          />
        }
        rightAction={
          <Text variant="caption" color="inkMuted" weight="bold" tabular>
            {t('ask.remaining', { count: remaining })}
          </Text>
        }
      />

      <KeyboardAvoidingView
        style={[styles.body, { paddingBottom: Math.max(insets.bottom, 12) }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <AskScopeFilter scope={scope} watches={watches} onSelect={setScope} />

        <View style={styles.list}>
          <FlashList
            data={messages}
            keyExtractor={(m) => m.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <AskMessageBubble item={item} />}
            ListEmptyComponent={
              <EmptyState pose="thinking" title={t('ask.title')} description={t('ask.empty')} />
            }
            ListFooterComponent={
              isSending ? (
                <View style={{ paddingVertical: 12 }}>
                  <Text variant="caption" color="inkMuted" weight="medium">
                    {t('common.loading')}
                  </Text>
                </View>
              ) : null
            }
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.suggestionsScroll}
          contentContainerStyle={styles.suggestionsRow}
        >
          {SUGGESTION_PROMPTS.map((prompt) => (
            <Chip
              key={prompt}
              label={prompt}
              icon="sparkles-outline"
              disabled={isSending}
              onPress={() => sendQuestion(prompt)}
            />
          ))}
        </ScrollView>

        <AskComposer
          question={question}
          onChangeQuestion={setQuestion}
          isSending={isSending}
          error={error}
          onSend={() => sendQuestion()}
        />
      </KeyboardAvoidingView>
    </View>
  );
}

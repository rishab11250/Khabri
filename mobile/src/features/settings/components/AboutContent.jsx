/**
 * @file Brand hero and disclosure cards rendered on the About screen.
 */
import { View } from 'react-native';

import { Kabootar } from '@/components/Kabootar';
import { Surface } from '@/components/Surface';
import { Text } from '@/components/Text';
import { useStyles } from '@/theme/useStyles';

const createStyles = (theme) => ({
  stack: {
    gap: theme.spacing.md,
  },
  heroInner: {
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  versionPill: {
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radii.pill,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  sectionInner: {
    gap: theme.spacing.xs,
  },
});

/**
 * Renders app version, independent disclaimer, privacy pledge, and source attribution sections.
 *
 * @param {object} props - Component props.
 * @param {Function} props.t - Translation helper.
 * @returns {JSX.Element} About content fragment.
 */
export function AboutContent({ t }) {
  const styles = useStyles(createStyles);

  const sections = [
    { heading: t('about.disclaimerHeading'), body: t('about.disclaimerBody'), accent: true },
    { heading: t('about.privacyHeading'), body: t('about.privacyBody'), accent: false },
    { heading: t('about.sourcesHeading'), body: t('about.sourcesBody'), accent: false },
  ];

  return (
    <View style={styles.stack}>
      <Surface tone="surface" border="hairline" padding="lg">
        <View style={styles.heroInner}>
          <Kabootar pose="perched" size={76} />
          <Text variant="display" color="ink" align="center">
            {t('app.name')}
          </Text>
          <Text variant="bodyLg" color="inkMuted" align="center">
            {t('app.tagline')}
          </Text>
          <View style={styles.versionPill}>
            <Text variant="caption" color="inkMuted" weight="bold" tabular>
              {t('about.version', { version: '0.1.0' })}
            </Text>
          </View>
        </View>
      </Surface>

      {sections.map((section) => (
        <Surface
          key={section.heading}
          tone={section.accent ? 'primaryContainer' : 'surface'}
          border={section.accent ? 'primary' : 'hairline'}
          padding="md"
        >
          <View style={styles.sectionInner}>
            <Text variant="title" color={section.accent ? 'primary' : 'ink'}>
              {section.heading}
            </Text>
            <Text variant="body" color={section.accent ? 'ink' : 'inkMuted'}>
              {section.body}
            </Text>
          </View>
        </Surface>
      ))}
    </View>
  );
}

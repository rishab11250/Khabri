/**
 * Centralizes semantic color roles, tonal containers, Ionicons glyphs, and label keys for impact and trust tags.
 */

const IMPACT_MAP = {
  HIGH: {
    colorRole: 'primary',
    containerRole: 'primaryContainer',
    icon: 'alert-circle-outline',
    labelKey: 'card.impactHigh',
    fallbackLabel: 'HIGH',
  },
  MEDIUM: {
    colorRole: 'warning',
    containerRole: 'warningContainer',
    icon: 'time-outline',
    labelKey: 'card.impactMedium',
    fallbackLabel: 'MEDIUM',
  },
  LOW: {
    colorRole: 'inkMuted',
    containerRole: 'surfaceVariant',
    icon: 'information-circle-outline',
    labelKey: 'card.impactLow',
    fallbackLabel: 'LOW',
  },
};

const TRUST_MAP = {
  OFFICIAL: {
    colorRole: 'tertiary',
    containerRole: 'tertiaryContainer',
    icon: 'shield-checkmark-outline',
    labelKey: 'card.trustOfficial',
    fallbackLabel: 'OFFICIAL',
  },
  REPORTED: {
    colorRole: 'secondary',
    containerRole: 'secondaryContainer',
    icon: 'newspaper-outline',
    labelKey: 'card.trustReported',
    fallbackLabel: 'REPORTED',
  },
  UNVERIFIED: {
    colorRole: 'inkMuted',
    containerRole: 'surfaceVariant',
    icon: 'help-circle-outline',
    labelKey: 'card.trustUnverified',
    fallbackLabel: 'UNVERIFIED',
  },
};

/**
 * Resolves icon, accessible text key, foreground color, and container color for a notice impact level.
 *
 * @param {string} [impact='LOW'] - Change impact tier (`HIGH`, `MEDIUM`, `LOW`).
 * @param {object} colors - Active resolved `theme.colors` map.
 * @returns {{ key: string, labelKey: string, fallbackLabel: string, icon: string, color: string, container: string }} Impact presentation metadata.
 */
export function getImpactMeta(impact, colors) {
  const key = String(impact || 'LOW').toUpperCase();
  const entry = IMPACT_MAP[key] || IMPACT_MAP.LOW;
  return {
    key,
    labelKey: entry.labelKey,
    fallbackLabel: entry.fallbackLabel,
    icon: entry.icon,
    color: colors[entry.colorRole],
    container: colors[entry.containerRole],
  };
}

/**
 * Resolves icon, accessible text key, foreground color, and container color for a source trust classification.
 *
 * @param {string} [trust='UNVERIFIED'] - Deterministic source trust tier (`OFFICIAL`, `REPORTED`, `UNVERIFIED`).
 * @param {object} colors - Active resolved `theme.colors` map.
 * @returns {{ key: string, labelKey: string, fallbackLabel: string, icon: string, color: string, container: string }} Trust presentation metadata.
 */
export function getTrustMeta(trust, colors) {
  const key = String(trust || 'UNVERIFIED').toUpperCase();
  const entry = TRUST_MAP[key] || TRUST_MAP.UNVERIFIED;
  return {
    key,
    labelKey: entry.labelKey,
    fallbackLabel: entry.fallbackLabel,
    icon: entry.icon,
    color: colors[entry.colorRole],
    container: colors[entry.containerRole],
  };
}

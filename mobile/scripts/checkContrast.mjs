/* eslint-disable no-console */
/* global console, process */
/**
 * Verifies WCAG 2.1/2.2 contrast ratios across all declared light and dark theme token pairs.
 * Fails non-zero if any text pair falls below 4.5:1 or UI boundary pair falls below 3.0:1.
 */
import { darkPalette, lightPalette } from '../src/theme/tokens.js';

function relativeLuminance(hex) {
  const channels = [1, 3, 5].map((offset) => {
    const c = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(hexA, hexB) {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

function evaluateTheme(label, c) {
  const textPairs = [
    ['ink on background', c.ink, c.background],
    ['ink on surface', c.ink, c.surface],
    ['ink on surfaceVariant', c.ink, c.surfaceVariant],
    ['inkMuted on background', c.inkMuted, c.background],
    ['inkMuted on surface', c.inkMuted, c.surface],
    ['inkMuted on surfaceVariant', c.inkMuted, c.surfaceVariant],
    ['primary on background', c.primary, c.background],
    ['primary on surface', c.primary, c.surface],
    ['onPrimary on primary', c.onPrimary, c.primary],
    ['ink on primaryContainer', c.ink, c.primaryContainer],
    ['primary on primaryContainer', c.primary, c.primaryContainer],
    ['secondary on background', c.secondary, c.background],
    ['secondary on secondaryContainer', c.secondary, c.secondaryContainer],
    ['tertiary on background', c.tertiary, c.background],
    ['tertiary on tertiaryContainer', c.tertiary, c.tertiaryContainer],
    ['warning on background', c.warning, c.background],
    ['warning on warningContainer', c.warning, c.warningContainer],
  ];

  const uiPairs = [
    ['outlineStrong on background', c.outlineStrong, c.background],
    ['outlineStrong on surface', c.outlineStrong, c.surface],
    ['outlineStrong on surfaceVariant', c.outlineStrong, c.surfaceVariant],
    ['primary on primaryContainer (border)', c.primary, c.primaryContainer],
    ['secondary on secondaryContainer (border)', c.secondary, c.secondaryContainer],
    ['tertiary on tertiaryContainer (border)', c.tertiary, c.tertiaryContainer],
  ];

  let failed = 0;
  console.log(`\n=== WCAG Contrast Audit: ${label} ===`);

  for (const [name, fg, bg] of textPairs) {
    const ratio = contrastRatio(fg, bg);
    const pass = ratio >= 4.5;
    if (!pass) failed += 1;
    console.log(`[TEXT >=4.5] ${name.padEnd(36)} ${ratio.toFixed(2)}:1 ${pass ? 'PASS' : 'FAIL'}`);
  }

  for (const [name, fg, bg] of uiPairs) {
    const ratio = contrastRatio(fg, bg);
    const pass = ratio >= 3.0;
    if (!pass) failed += 1;
    console.log(`[UI   >=3.0] ${name.padEnd(36)} ${ratio.toFixed(2)}:1 ${pass ? 'PASS' : 'FAIL'}`);
  }

  const decorativeRatio = contrastRatio(c.outline, c.surface);
  console.log(`[INFO      ] outline on surface (decorative)   ${decorativeRatio.toFixed(2)}:1`);

  return failed;
}

const failures =
  evaluateTheme('Light (Morning Paper)', lightPalette) +
  evaluateTheme('Dark (Evening Paper)', darkPalette);

if (failures > 0) {
  console.error(`\nContrast check FAILED (${failures} pair(s) below WCAG threshold).`);
  process.exit(1);
}

console.log('\nAll light & dark text (>=4.5:1) and UI boundary (>=3.0:1) pairs PASS.');

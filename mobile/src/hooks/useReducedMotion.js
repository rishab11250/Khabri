/**
 * Combines the OS Accessibility Reduce Motion setting with the user's in-app preference.
 */
import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

import { useSettingsStore } from '@/store/settings';

/**
 * Returns `true` when either OS Reduce Motion or the in-app Reduce Motion preference is active.
 *
 * @returns {boolean} True when animations should degrade to quick fades.
 */
export function useReducedMotion() {
  const userPref = useSettingsStore((s) => s.reduceMotion);
  const [osReduced, setOsReduced] = useState(false);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setOsReduced(Boolean(enabled));
      })
      .catch(() => {});

    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      setOsReduced(Boolean(enabled));
    });
    return () => {
      active = false;
      sub.remove();
    };
  }, []);

  return Boolean(userPref || osReduced);
}

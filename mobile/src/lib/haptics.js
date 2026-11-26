/**
 * Provides preference-aware tactile haptic feedback wrappers backed by `expo-haptics`.
 * Deliberately no-ops on web and when the user disables haptics in Me settings.
 */
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { useSettingsStore } from '@/store/settings';

/**
 * Triggers a semantic haptic cue if running on native hardware and user haptics are enabled.
 *
 * @param {'selection'|'light'|'success'|'warning'} [kind='selection'] - Semantic haptic feedback type.
 * @returns {void}
 */
export function triggerHaptic(kind = 'selection') {
  if (Platform.OS === 'web' || !useSettingsStore.getState().hapticsEnabled) {
    return;
  }

  try {
    if (kind === 'light') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else if (kind === 'success') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (kind === 'warning') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } else {
      Haptics.selectionAsync();
    }
  } catch {
    // Non-fatal on devices/emulators lacking a haptic actuator
  }
}

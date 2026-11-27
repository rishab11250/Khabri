/**
 * @file Bottom tab navigator mounting the custom warm-paper TabBar across the 5 primary screens.
 */
import { Tabs, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { TabBar } from '@/components/TabBar';

const TAB_META = {
  today: { labelKey: 'tabs.today', icon: 'newspaper-outline', activeIcon: 'newspaper' },
  watching: { labelKey: 'tabs.watching', icon: 'eye-outline', activeIcon: 'eye' },
  deadlines: { labelKey: 'tabs.deadlines', icon: 'calendar-outline', activeIcon: 'calendar' },
  discover: { labelKey: 'tabs.discover', icon: 'compass-outline', activeIcon: 'compass' },
  me: { labelKey: 'tabs.me', icon: 'person-outline', activeIcon: 'person' },
};

const SCREEN_OPTIONS = { headerShown: false };

/**
 * Configures the Today, Watching, Deadlines, Discover, and Me bottom tabs.
 *
 * @returns {JSX.Element} Bottom tab layout.
 */
export default function TabsLayout() {
  const { t } = useTranslation();
  const router = useRouter();

  const renderTabBar = useCallback(
    ({ state, navigation }) => {
      const items = state.routes.map((route) => {
        const meta = TAB_META[route.name] || TAB_META.me;
        return {
          key: route.name,
          label: t(meta.labelKey),
          icon: meta.icon,
          activeIcon: meta.activeIcon,
        };
      });
      const activeKey = state.routes[state.index]?.name || 'today';

      return (
        <TabBar
          items={items}
          activeKey={activeKey}
          includeBottomInset
          onSelect={(key) => {
            if (navigation?.emit) {
              const target = state.routes.find((r) => r.name === key);
              if (!target) return;
              const event = navigation.emit({
                type: 'tabPress',
                target: target.key,
                canPreventDefault: true,
              });
              if (!event.defaultPrevented) {
                navigation.navigate(target.name);
              }
              return;
            }
            router.navigate(`/(tabs)/${key}`);
          }}
        />
      );
    },
    [router, t],
  );

  return (
    <Tabs screenOptions={SCREEN_OPTIONS} tabBar={renderTabBar}>
      <Tabs.Screen name="today" options={{ title: t('tabs.today') }} />
      <Tabs.Screen name="watching" options={{ title: t('tabs.watching') }} />
      <Tabs.Screen name="deadlines" options={{ title: t('tabs.deadlines') }} />
      <Tabs.Screen name="discover" options={{ title: t('tabs.discover') }} />
      <Tabs.Screen name="me" options={{ title: t('tabs.me') }} />
    </Tabs>
  );
}

/**
 * @file Grouped navigation list linking settings items (Circles, Ask, About, Dev Gallery).
 */
import { Ionicons } from '@expo/vector-icons';

import { ListRow } from '@/components/ListRow';
import { Surface } from '@/components/Surface';
import { useTheme } from '@/theme/useTheme';

/**
 * Renders a bordered Surface of navigation ListRows with leading icons and trailing chevrons.
 *
 * @param {object} props - Component props.
 * @param {Array<{route: string, icon: string, label: string}>} props.items - Navigation destinations.
 * @param {Function} props.onNavigate - Route navigation handler.
 * @returns {JSX.Element} Navigation list card.
 */
export function SettingsNavList({ items, onNavigate }) {
  const theme = useTheme();

  return (
    <Surface tone="surface" border="hairline" padding="none">
      {items.map((item, idx) => (
        <ListRow
          key={item.route}
          title={item.label}
          leading={<Ionicons name={item.icon} size={20} color={theme.colors.ink} />}
          trailing={<Ionicons name="chevron-forward" size={18} color={theme.colors.inkMuted} />}
          divider={idx < items.length - 1}
          onPress={() => onNavigate(item.route)}
        />
      ))}
    </Surface>
  );
}

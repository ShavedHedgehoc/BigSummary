import { useTheme } from '@/shared/theme';
import { IconButton } from './icon-button';
import { Moon, Sun } from 'lucide-react-native';

export function ThemeSwitcher({ variant = 'default' }: { variant?: 'default' | 'header' }) {
  const { isDark, toggleTheme } = useTheme();
  return (
    <IconButton
      icon={isDark ? Sun : Moon}
      variant={variant}
      onPress={toggleTheme}
      accessibilityLabel="Переключить тему"
    />
  );
}

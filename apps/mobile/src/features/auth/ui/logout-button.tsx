import { LogOut } from 'lucide-react-native';
import { IconButton } from '@/shared/ui';
import { useAuth } from '../use-auth';

interface LogoutButtonProps {
  variant?: 'default' | 'header' | 'danger';
}

export function LogoutButton({ variant = 'header' }: LogoutButtonProps) {
  const { logout } = useAuth();

  return (
    <IconButton
      icon={LogOut}
      variant={variant}
      size={18}
      onPress={logout}
      accessibilityLabel="Выйти"
    />
  );
}

import { useState } from 'react';
import { Settings } from 'lucide-react-native';
import { IconButton } from '@/shared/ui';
import { ServerSettingsModal } from './server-settings-modal';

export function ServerSettingsButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconButton
        icon={Settings}
        onPress={() => setIsOpen(true)}
        accessibilityLabel="Настройки сервера"
      />
      {isOpen && <ServerSettingsModal visible onClose={() => setIsOpen(false)} />}
    </>
  );
}

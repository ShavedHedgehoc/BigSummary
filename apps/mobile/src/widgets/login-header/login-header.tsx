import { StyleSheet, View } from 'react-native';
import { ServerSettingsButton } from '@/widgets/server-settings';
import { spacing } from '@/shared/theme';
import { ThemeSwitcher, VersionBadge } from '@/shared/ui';

export function LoginHeader() {
  return (
    <View style={styles.topBar}>
      <VersionBadge />
      <View style={styles.actions}>
        <ThemeSwitcher />
        <ServerSettingsButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});

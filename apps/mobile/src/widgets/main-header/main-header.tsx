import { StyleSheet, View } from 'react-native';
import { LogoutButton } from '@/features/auth';
import { spacing, useTheme } from '@/shared/theme';
import { ThemeSwitcher } from '@/shared/ui';
import { UserInfo } from '@/entities/user';

export function MainHeader() {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: colors.headerBg,
          borderBottomColor: colors.headerBorder,
        },
      ]}
    >
      <View style={styles.leftGroup}>
        <LogoutButton />
        <UserInfo />
      </View>
      <ThemeSwitcher variant="header" />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.md,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
});

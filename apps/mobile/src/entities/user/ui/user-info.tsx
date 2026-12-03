import { StyleSheet, Text, View } from 'react-native';
import { VersionBadge } from '@/shared/ui';
import { spacing, useTheme } from '@/shared/theme';
import { useAuth } from '@/features/auth';

export function UserInfo() {
  const { user } = useAuth();
  const { colors } = useTheme();

  const displayName = user?.name || user?.email || (user ? `ID: ${user.id}` : 'Пользователь');

  return (
    <View style={styles.userInfo}>
      <View style={styles.labelRow}>
        <Text style={[styles.userLabel, { color: colors.headerMuted }]}>Оператор</Text>
        <VersionBadge variant="header" size="sm" />
      </View>
      <Text style={[styles.userName, { color: colors.headerText }]} numberOfLines={1}>
        {displayName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  userInfo: {
    flex: 1,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  userLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
});

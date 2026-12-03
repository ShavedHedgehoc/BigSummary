import { StyleSheet, Text, View } from 'react-native';
import Constants from 'expo-constants';
import { radius, spacing, useTheme } from '@/shared/theme';
import pkg from '../../../package.json';

interface VersionBadgeProps {
  variant?: 'default' | 'header';
  size?: 'sm' | 'md';
}

export function VersionBadge({ variant = 'default', size = 'md' }: VersionBadgeProps) {
  const { colors } = useTheme();
  const appVersion = Constants.expoConfig?.version ?? pkg.version;

  const isHeader = variant === 'header';
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        isSmall ? styles.badgeSm : styles.badgeMd,
        {
          backgroundColor: isHeader ? colors.headerControlBg : colors.surface,
          borderColor: isHeader ? colors.headerBorder : colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          isSmall ? styles.textSm : styles.textMd,
          { color: isHeader ? colors.headerMuted : colors.textMuted },
        ]}
      >
        v{appVersion}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  badgeMd: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  text: {
    fontWeight: '600',
  },
  textSm: {
    fontSize: 10,
  },
  textMd: {
    fontSize: 12,
  },
});

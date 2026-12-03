import { Pressable } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '@/shared/theme';

interface IconButtonProps {
  icon: LucideIcon;
  onPress: () => void;
  accessibilityLabel: string;
  variant?: 'default' | 'header' | 'danger' | 'modal';
  size?: number;
}

export function IconButton({
  icon: Icon,
  onPress,
  accessibilityLabel,
  variant = 'default',
  size = 20,
}: IconButtonProps) {
  const { colors, commonStyles } = useTheme();

  const palette = {
    default: {
      bg: colors.surface,
      pressedBg: colors.border,
      border: colors.border,
      iconColor: colors.textPrimary,
    },
    header: {
      bg: colors.headerControlBg,
      pressedBg: colors.headerBorder,
      border: colors.headerBorder,
      iconColor: colors.headerText,
    },
    danger: {
      bg: colors.dangerBg,
      pressedBg: colors.dangerBgPressed,
      border: colors.dangerBorder,
      iconColor: colors.danger,
    },
    modal: {
      bg: colors.background,
      pressedBg: colors.border,
      border: colors.border,
      iconColor: colors.textPrimary,
    },
  }[variant];

  return (
    <Pressable
      style={({ pressed }) => [
        variant === 'modal' ? commonStyles.modalIconButton : commonStyles.iconButton,

        {
          backgroundColor: pressed ? palette.pressedBg : palette.bg,
          borderColor: palette.border,
        },
      ]}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
    >
      <Icon size={size} color={palette.iconColor} />
    </Pressable>
  );
}

import { StyleSheet } from 'react-native';
import { radius, spacing, type ThemeColors } from './tokens';

export const createCommonStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    paddingScreen: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.lg,
    },
    centeredScreen: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.lg,
      backgroundColor: colors.background,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      padding: spacing.xl,
      borderWidth: 1,
      borderColor: colors.border,
    },
    centerContent: {
      flex: 1,
      justifyContent: 'center',
    },
    fullCenterContent: {
      flex: 1,
      justifyContent: 'center',
    },
    flex: {
      flex: 1,
    },
    iconButton: {
      width: 40,
      height: 40,
      borderRadius: radius.sm,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalIconButton: {
      width: 36,
      height: 36,
      borderRadius: radius.sm,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

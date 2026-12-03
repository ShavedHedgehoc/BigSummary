import type { ComponentRef, Ref } from 'react';
import { StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';
import { radius, spacing, useTheme } from '@/shared/theme';

interface TextFieldProps extends TextInputProps {
  label: string;
  inputRef?: Ref<ComponentRef<typeof TextInput>>;
}

export function TextField({ label, inputRef, style, ...props }: TextFieldProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      <TextInput
        ref={inputRef}
        style={[
          styles.input,
          {
            borderColor: colors.inputBorder,
            color: colors.textPrimary,
            backgroundColor: colors.surface,
          },
          style,
        ]}
        placeholderTextColor={colors.textPlaceholder}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: spacing.lg },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    fontSize: 16,
  },
});

import { useState, type ComponentRef, type Ref } from 'react';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';
import { radius, spacing, useTheme } from '@/shared/theme';

interface PasswordFieldProps extends Omit<TextInputProps, 'secureTextEntry'> {
  label: string;
  inputRef?: Ref<ComponentRef<typeof TextInput>>;
}

export function PasswordField({ label, inputRef, style, ...props }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { colors } = useTheme();

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      <View
        style={[
          styles.wrapper,
          {
            borderColor: colors.inputBorder,
            backgroundColor: colors.surface,
          },
        ]}
      >
        <TextInput
          ref={inputRef}
          style={[styles.input, { color: colors.textPrimary }, style]}
          placeholderTextColor={colors.textPlaceholder}
          secureTextEntry={!isVisible}
          {...props}
        />
        <Pressable style={styles.eyeButton} onPress={() => setIsVisible((prev) => !prev)}>
          <Text style={[styles.eyeText, { color: colors.textMuted }]}>
            {isVisible ? 'Скрыть' : 'Показать'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: spacing.lg },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.sm,
  },
  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: spacing.md,
    fontSize: 16,
  },
  eyeButton: {
    paddingHorizontal: spacing.md,
    height: 48,
    justifyContent: 'center',
  },
  eyeText: {
    fontSize: 13,
    fontWeight: '600',
  },
});

import { useRef, type ComponentRef } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useLoginForm } from '@/features/auth';
import { PasswordField, PrimaryButton, TextField } from '@/shared/ui';
import { radius, spacing, useTheme } from '@/shared/theme';

export function LoginForm() {
  const { colors, commonStyles } = useTheme();
  const passwordInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const { email, setEmail, password, setPassword, errorMessage, isPending, submit } =
    useLoginForm();

  return (
    <View style={commonStyles.card}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Электросводка 2.0</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>Вход в систему</Text>

      {errorMessage && (
        <View
          style={[
            styles.errorBox,
            { backgroundColor: colors.dangerSurface, borderColor: colors.dangerBorder },
          ]}
        >
          <Text style={[styles.errorText, { color: colors.danger }]}>{errorMessage}</Text>
        </View>
      )}

      <TextField
        label="Логин"
        placeholder="Введите логин"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
        onSubmitEditing={() => passwordInputRef.current?.focus()}
        editable={!isPending}
      />

      <PasswordField
        inputRef={passwordInputRef}
        label="Пароль"
        placeholder="Введите пароль"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
        onSubmitEditing={submit}
        editable={!isPending}
      />

      <PrimaryButton title="Войти" onPress={submit} isLoading={isPending} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  errorBox: {
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
  },
});

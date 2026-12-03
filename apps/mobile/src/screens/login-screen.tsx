import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { LoginForm } from '@/widgets/login-form';
import { LoginHeader } from '@/widgets/login-header';
import { useTheme } from '@/shared/theme';

export function LoginScreen() {
  const { commonStyles } = useTheme();

  return (
    <KeyboardAvoidingView
      style={commonStyles.paddingScreen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <LoginHeader />
      <View style={commonStyles.centerContent}>
        <LoginForm />
      </View>
    </KeyboardAvoidingView>
  );
}

import { useState } from 'react';
import { trpc } from '@/shared/api/trpc';
import { authStorage } from '@/shared/lib/auth-storage';
import { useAuth } from './use-auth';

export function useLoginForm() {
  const { onLoginSuccess } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loginMutation = trpc.auth.login.useMutation({
    onSuccess: async (data) => {
      if (!data?.accessToken) {
        setErrorMessage('Сервер не вернул токен доступа');
        return;
      }
      await authStorage.setTokens(data.accessToken, data.refreshToken);
      onLoginSuccess();
    },
    onError: (err) => {
      setErrorMessage(err.message || 'Ошибка авторизации');
    },
  });

  const submit = () => {
    setErrorMessage(null);
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setErrorMessage('Введите логин и пароль');
      return;
    }

    loginMutation.mutate({ email: trimmedEmail, password });
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    errorMessage,
    isPending: loginMutation.isPending,
    submit,
  };
}

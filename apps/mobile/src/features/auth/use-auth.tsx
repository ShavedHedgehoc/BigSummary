import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { TRPCClientErrorLike } from '@trpc/react-query';
import type { PublicAppRouter } from '@repo/trpc';
import { trpc, type RouterOutputs } from '@/shared/api';
import { authStorage } from '@/shared/lib';

interface AuthContextValue {
  isInitializing: boolean;
  isAuthenticated: boolean;
  user: RouterOutputs['auth']['me'] | undefined;
  userError: TRPCClientErrorLike<PublicAppRouter> | null;
  refetchUser: () => void;
  onLoginSuccess: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [hasToken, setHasToken] = useState(false);
  const [isStorageChecked, setIsStorageChecked] = useState(false);

  // 1. Check token in SecureStore / localStorage on mount
  useEffect(() => {
    authStorage
      .getAccessToken()
      .then((token) => setHasToken(Boolean(token)))
      .catch(() => setHasToken(false))
      .finally(() => setIsStorageChecked(true));
  }, []);

  // 2. Fetch user profile once we know a token exists
  const {
    data: user,
    isLoading: isUserLoading,
    error: userError,
    refetch: refetchUser,
  } = trpc.auth.me.useQuery(undefined, {
    enabled: isStorageChecked && hasToken,
    retry: false,
  });

  const logout = useCallback(async () => {
    await authStorage.clearTokens();
    queryClient.clear();
    setHasToken(false);
  }, [queryClient]);

  // 3. Auto-logout if the stored token is expired or invalid
  //   useEffect(() => {
  //     if (userError?.data?.code === 'UNAUTHORIZED') {
  //       logout();
  //     }
  //   }, [userError, logout]);

  const isUnauthorized = userError?.data?.code === 'UNAUTHORIZED';

  useEffect(() => {
    if (!isUnauthorized) return;
    authStorage.clearTokens();
    queryClient.removeQueries({ queryKey: [['auth', 'me']] });
  }, [isUnauthorized, queryClient]);

  const isInitializing = !isStorageChecked || (hasToken && isUserLoading && !isUnauthorized);
  const isAuthenticated = hasToken && Boolean(user) && !isUnauthorized;

  const onLoginSuccess = useCallback(() => {
    setHasToken(true);
  }, []);

  //   const isInitializing = !isStorageChecked || (hasToken && isUserLoading);
  //   const isAuthenticated = hasToken && Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        isInitializing,
        isAuthenticated,
        user,
        userError,
        refetchUser,
        onLoginSuccess,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

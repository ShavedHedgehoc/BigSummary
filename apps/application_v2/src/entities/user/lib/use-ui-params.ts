'use client';

import { useQueryStates } from 'nuqs';
import { userUiSchema } from '../model';

export function useUserUiParams() {
  const [params, setParams] = useQueryStates(userUiSchema, {
    shallow: true,
    history: 'replace',
  });

  const selectUser = (id: string | number) => setParams({ selectedUserId: String(id) });
  const clearSelectedUser = () => setParams({ selectedUserId: '' });

  const openResetPasswordDialog = (id: string | number) =>
    setParams({ resetPasswordUserId: String(id) });
  const closeResetPasswordDialog = () => setParams({ resetPasswordUserId: null });

  return {
    params,
    setParams,
    selectUser,
    clearSelectedUser,
    hasSelectedUser: params.selectedUserId !== '',
    resetPasswordUserId: params.resetPasswordUserId,
    openResetPasswordDialog,
    closeResetPasswordDialog,
  };
}

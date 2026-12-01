import { useIsMobile } from '@/shared/lib';
import { useMemo } from 'react';
import { userListColumns } from '../ui/columns';
import { ITablePaginationProps } from '@/shared/ui';
import {
  UserListParams,
  useUserListSearchParams,
  useUserUiParams,
} from '@/entities/user/index.server';

export function useUserList() {
  const isMobile = useIsMobile();

  const { userListData, isLoading, roleData, params, setParams } = useUserListSearchParams();
  const {
    params: uiParams,
    setParams: setUiParams,
    clearSelectedUser,
    hasSelectedUser: hasSelectedRow,
    closeResetPasswordDialog,
    resetPasswordUserId,
  } = useUserUiParams();

  const columns = useMemo(() => {
    const base = [...userListColumns];
    return base.filter((col) => (isMobile ? !col.meta?.hideOnMobile : !col.meta?.hideOnDesktop));
  }, [isMobile]);

  const targetId = uiParams.selectedUserId ? Number(uiParams.selectedUserId) : null;
  const selectedRow =
    userListData?.rows && targetId
      ? userListData.rows.find((row) => row.id === targetId)
      : undefined;

  const paginationProps: ITablePaginationProps<UserListParams> = {
    total: userListData?.total ?? 0,
    totalPages: userListData?.totalPages ?? 0,
    params: params,
    setParams: setParams,
    onClearSelection: clearSelectedUser,
  };

  return {
    params,
    setParams,
    uiParams,
    setUiParams,
    userListData,
    roleData,
    isLoading,
    columns,
    hasSelectedRow,
    selectedRow,
    clearSelected: clearSelectedUser,
    isMobile,
    paginationProps,
    resetId: resetPasswordUserId,
    onCloseResetDialog: closeResetPasswordDialog,
  };
}

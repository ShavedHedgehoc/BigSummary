import { TApplicationUserItem } from '@repo/schemas';
import { useChangeUserAccess } from '../api/use-change-user-access';
import { useResetUserPassword } from '../api/use-reset-user-password';
import { useUserUiParams } from '@/entities/user/index.server';

interface IUseUserActionTabProps {
  row?: TApplicationUserItem;
}

export const useUserActionTab = ({ row }: IUseUserActionTabProps) => {
  const { changeUserAccessAsync, isPending: changeAccessPending } = useChangeUserAccess();
  const { isPending: resetPasswordPending } = useResetUserPassword();
  const { clearSelectedUser, openResetPasswordDialog } = useUserUiParams();

  const handleChangeUserAccessClick = async () => {
    if (!row?.id) return;
    try {
      await changeUserAccessAsync({ id: row.id });

      clearSelectedUser();
    } catch (e) {
      console.error('Ошибка смены доступа', e);
    }
  };

  const handleResetUserPasswordClick = () => {
    if (row?.id) {
      openResetPasswordDialog(row.id);
    }
  };
  const isActionDisabled = !row || changeAccessPending || resetPasswordPending;
  return {
    handleChangeUserAccessClick,
    handleResetUserPasswordClick,
    isActionDisabled,
  };
};

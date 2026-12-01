'use client';

import { ColumnDef } from '@tanstack/react-table';
import { GenericSelectCell, GenericSelectHeader } from '@/shared/ui';
import { useUserUiParams } from '../lib';

function UserSelectHeader() {
  const { params, clearSelectedUser } = useUserUiParams();
  return <GenericSelectHeader selectedId={params.selectedUserId} onClear={clearSelectedUser} />;
}

function UserSelectCell({ userId }: { userId: number }) {
  const { params, selectUser } = useUserUiParams();
  return (
    <GenericSelectCell recordId={userId} selectedId={params.selectedUserId} onSelect={selectUser} />
  );
}

export function createUserSelectColumn<TData extends { id: number }>(): ColumnDef<TData> {
  return {
    id: 'select',
    meta: { grow: false },
    size: 40,
    header: () => <UserSelectHeader />,
    cell: ({ row }) => <UserSelectCell userId={row.original.id} />,
    enableSorting: false,
    enableHiding: false,
  };
}

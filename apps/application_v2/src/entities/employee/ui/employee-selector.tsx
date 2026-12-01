'use client';

import { ColumnDef } from '@tanstack/react-table';
import { GenericSelectCell, GenericSelectHeader } from '@/shared/ui';
import { useEmployeeUiParams } from '../lib';

function EmployeeSelectHeader() {
  const { params, clearSelectedEmployee } = useEmployeeUiParams();
  return (
    <GenericSelectHeader selectedId={params.selectedEmployeeId} onClear={clearSelectedEmployee} />
  );
}

function EmployeeSelectCell({ recordId }: { recordId: number }) {
  const { params, selectEmployee } = useEmployeeUiParams();
  return (
    <GenericSelectCell
      recordId={recordId}
      selectedId={params.selectedEmployeeId}
      onSelect={selectEmployee}
    />
  );
}

export function createEmployeeSelectColumn<TData extends { id: number }>(): ColumnDef<TData> {
  return {
    id: 'select',
    meta: { grow: false },
    size: 40,
    header: () => <EmployeeSelectHeader />,
    cell: ({ row }) => <EmployeeSelectCell recordId={row.original.id} />,
    enableSorting: false,
    enableHiding: false,
  };
}

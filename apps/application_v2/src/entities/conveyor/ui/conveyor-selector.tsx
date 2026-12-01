'use client';

import { ColumnDef } from '@tanstack/react-table';
import { GenericSelectCell, GenericSelectHeader } from '@/shared/ui';
import { useConveyorUiParams } from '../lib';

function ConveyorSelectHeader() {
  const { params, clearSelectedConveyor } = useConveyorUiParams();
  return (
    <GenericSelectHeader selectedId={params.selectedConveyorId} onClear={clearSelectedConveyor} />
  );
}

function ConveyorSelectCell({ conveyorId }: { conveyorId: number }) {
  const { params, selectConveyor } = useConveyorUiParams();
  return (
    <GenericSelectCell
      recordId={conveyorId}
      selectedId={params.selectedConveyorId}
      onSelect={selectConveyor}
    />
  );
}

export function createConveyorSelectColumn<TData extends { id: number }>(): ColumnDef<TData> {
  return {
    id: 'select',
    meta: { grow: false },
    size: 40,
    header: () => <ConveyorSelectHeader />,
    cell: ({ row }) => <ConveyorSelectCell conveyorId={row.original.id} />,
    enableSorting: false,
    enableHiding: false,
  };
}

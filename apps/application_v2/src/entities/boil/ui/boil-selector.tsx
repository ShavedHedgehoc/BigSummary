'use client';

import { ColumnDef } from '@tanstack/react-table';
import { GenericSelectCell, GenericSelectHeader } from '@/shared/ui';
import { useBoilUiParams } from '../lib';

function BoilSelectHeader() {
  const { params, clearSelectedBoil } = useBoilUiParams();
  return <GenericSelectHeader selectedId={params.selectedBoilId} onClear={clearSelectedBoil} />;
}

function BoilSelectCell({ recordId }: { recordId: number }) {
  const { params, selectBoil } = useBoilUiParams();
  return (
    <GenericSelectCell
      recordId={recordId}
      selectedId={params.selectedBoilId}
      onSelect={selectBoil}
    />
  );
}

export function createBoilSelectColumn<TData extends { id: number }>(): ColumnDef<TData> {
  return {
    id: 'select',
    meta: { grow: false },
    size: 40,
    header: () => <BoilSelectHeader />,
    cell: ({ row }) => <BoilSelectCell recordId={row.original.id} />,
    enableSorting: false,
    enableHiding: false,
  };
}

'use client';

import { ColumnDef } from '@tanstack/react-table';
import { GenericSelectCell, GenericSelectHeader } from '@/shared/ui';
import { useRecordUiParams } from '../lib';

function RecordSelectHeader() {
  const { params, clearSelectedRecord } = useRecordUiParams();
  return <GenericSelectHeader selectedId={params.selectedRecordId} onClear={clearSelectedRecord} />;
}

function RecordSelectCell({ recordId }: { recordId: number }) {
  const { params, selectRecord } = useRecordUiParams();
  return (
    <GenericSelectCell
      recordId={recordId}
      selectedId={params.selectedRecordId}
      onSelect={selectRecord}
    />
  );
}

export function createRecordSelectColumn<TData extends { id: number }>(): ColumnDef<TData> {
  return {
    id: 'select',
    meta: { grow: false },
    size: 40,
    header: () => <RecordSelectHeader />,
    cell: ({ row }) => <RecordSelectCell recordId={row.original.id} />,
    enableSorting: false,
    enableHiding: false,
  };
}

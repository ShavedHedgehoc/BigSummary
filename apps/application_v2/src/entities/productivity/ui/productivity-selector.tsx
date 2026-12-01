'use client';

import { ColumnDef } from '@tanstack/react-table';
import { GenericSelectCell, GenericSelectHeader } from '@/shared/ui';
import { useProductivityUiParams } from '../lib';

function ProductivitySelectHeader() {
  const { params, setParams } = useProductivityUiParams();

  return (
    <GenericSelectHeader
      selectedId={params.selectedAuthorId}
      onClear={() => setParams({ selectedAuthorId: null, page: 1 })}
    />
  );
}

function ProductivitySelectCell({ authorId }: { authorId: number }) {
  const { params, setParams } = useProductivityUiParams();

  return (
    <GenericSelectCell
      recordId={authorId}
      selectedId={params.selectedAuthorId}
      onSelect={(id) => setParams({ selectedAuthorId: id ? Number(id) : null, page: 1 })}
    />
  );
}

export function createProductivitySelectColumn<
  TData extends { authorId: number },
>(): ColumnDef<TData> {
  return {
    id: 'select',
    meta: { grow: false },
    size: 40,
    header: () => <ProductivitySelectHeader />,
    cell: ({ row }) => <ProductivitySelectCell authorId={row.original.authorId} />,
    enableSorting: false,
    enableHiding: false,
  };
}

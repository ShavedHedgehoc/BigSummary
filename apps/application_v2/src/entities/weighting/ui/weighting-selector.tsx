'use client';

import { ColumnDef } from '@tanstack/react-table';
import { GenericSelectCell, GenericSelectHeader } from '@/shared/ui';
import { getWeightingRowKey, useTraceWeightingUiParams } from '../lib';

function WeightingSelectHeader() {
  const { selectedRowKey, clearSelectedWeightingItem } = useTraceWeightingUiParams();

  return <GenericSelectHeader selectedId={selectedRowKey} onClear={clearSelectedWeightingItem} />;
}

function WeightingSelectCell({
  batchId,
  productId,
}: {
  batchId: string | number;
  productId: string | number;
}) {
  const { selectedRowKey, selectWeightingItem, clearSelectedWeightingItem } =
    useTraceWeightingUiParams();

  return (
    <GenericSelectCell
      recordId={getWeightingRowKey(batchId, productId)}
      selectedId={selectedRowKey}
      onSelect={(nextId) => {
        if (!nextId) {
          clearSelectedWeightingItem();
        } else {
          selectWeightingItem(batchId, productId);
        }
      }}
    />
  );
}

export function createWeightingSelectColumn<
  TData extends { batchId: string | number; productId: string | number },
>(): ColumnDef<TData> {
  return {
    id: 'select',
    meta: { grow: false },
    size: 40,
    header: () => <WeightingSelectHeader />,
    cell: ({ row }) => (
      <WeightingSelectCell batchId={row.original.batchId} productId={row.original.productId} />
    ),
    enableSorting: false,
    enableHiding: false,
  };
}

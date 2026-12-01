import { TApplicationTraceWeightingListRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { baseWeightingListColumns, createWeightingSelectColumn } from '@/entities/weighting';
import { HideCell } from './hide-cell';

export const weightingListColumns: ColumnDef<TApplicationTraceWeightingListRowItem>[] = [
  ...baseWeightingListColumns,
  {
    id: 'hide',
    meta: { grow: false },
    size: 40,
    cell: ({ row, table }) => {
      const meta = table.options.meta as {
        isFetching?: boolean;
        onHideProduct?: (id: string, name?: string | null) => void;
      };

      return (
        <HideCell
          productId={row.original.productId}
          productName={row.original.productName}
          disabled={meta?.isFetching}
          onHide={meta?.onHideProduct}
        />
      );
    },
  },
  /* Селектор. Показывается на всех экранах */
  createWeightingSelectColumn<TApplicationTraceWeightingListRowItem>(),
];

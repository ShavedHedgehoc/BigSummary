import { createSideColumn } from '@/shared/ui';
import { TApplicationTraceWeightingDetailItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { LoadStatus } from '../model/load-status';
import { WeightingDetailInfoCell } from './weighting-detail-info-cell';

export const baseWeightingDetailColumns: ColumnDef<TApplicationTraceWeightingDetailItem>[] = [
  createSideColumn({
    key: 'state',
    title: '?',
    align: 'center',
    renderValue: (item) => <LoadStatus item={item} />,
  }),

  createSideColumn({
    key: 'weighting',
    title: 'Взвешивание',
    grow: true,
    renderValue: (item) => <WeightingDetailInfoCell item={item} />,
  }),
  createSideColumn({
    key: 'quantity',
    title: 'К-во',
    align: 'right',
    cellClassName: 'font-mono tabular-nums flex items-center justify-end min-h-4',
    renderValue: (item) => item.quantity,
  }),
];

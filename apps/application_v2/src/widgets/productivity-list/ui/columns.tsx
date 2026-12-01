import { ColumnDef } from '@tanstack/react-table';
import { TApplicationTraceProductivityListRowItem } from '@repo/schemas';
import { baseProductivityColumns, createProductivitySelectColumn } from '@/entities/productivity';

export const productivityListColumns: ColumnDef<TApplicationTraceProductivityListRowItem>[] = [
  ...baseProductivityColumns,
  createProductivitySelectColumn<TApplicationTraceProductivityListRowItem>(),
];

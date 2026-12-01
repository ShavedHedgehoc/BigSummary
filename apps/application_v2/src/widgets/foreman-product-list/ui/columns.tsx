import { TApplicationDocDetailRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { baseRecordColumns, createRecordSelectColumn } from '@/entities/record';

export const foremanProductListColumns: ColumnDef<TApplicationDocDetailRowItem>[] = [
  ...baseRecordColumns,
  createRecordSelectColumn<TApplicationDocDetailRowItem>(),
];

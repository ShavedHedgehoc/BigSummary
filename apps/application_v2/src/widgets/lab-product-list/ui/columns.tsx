import { TApplicationDocDetailRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { baseRecordColumns, createRecordSelectColumn } from '@/entities/record';

export const labProductListColumns: ColumnDef<TApplicationDocDetailRowItem>[] = [
  ...baseRecordColumns,
  createRecordSelectColumn<TApplicationDocDetailRowItem>(),
];

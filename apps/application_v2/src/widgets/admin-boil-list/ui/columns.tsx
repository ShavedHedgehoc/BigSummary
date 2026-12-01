import { baseBoilListColumns, createBoilSelectColumn } from '@/entities/boil';
import { TApplicationBoilItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';

export const adminBoilListColumns: ColumnDef<TApplicationBoilItem>[] = [
  ...baseBoilListColumns,
  createBoilSelectColumn<TApplicationBoilItem>(),
];

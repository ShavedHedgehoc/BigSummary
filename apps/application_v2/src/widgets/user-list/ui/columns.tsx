import { baseUserColumns } from '@/entities/user/index.server';
import { TApplicationUserItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { createUserSelectColumn } from '@/entities/user/index.client';

export const userListColumns: ColumnDef<TApplicationUserItem>[] = [
  ...baseUserColumns,
  createUserSelectColumn<TApplicationUserItem>(),
];

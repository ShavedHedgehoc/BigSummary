import { TApplicationEmployeeItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { baseEmployeeColumns, createEmployeeSelectColumn } from '@/entities/employee';

export const employeeListColumns: ColumnDef<TApplicationEmployeeItem>[] = [
  ...baseEmployeeColumns,
  createEmployeeSelectColumn<TApplicationEmployeeItem>(),
];

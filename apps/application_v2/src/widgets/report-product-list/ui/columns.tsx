import { TApplicationDocReportRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { baseRecordReportColumns, createRecordSelectColumn } from '@/entities/record';

export const reportProductListColumns: ColumnDef<TApplicationDocReportRowItem>[] = [
  ...baseRecordReportColumns,
  createRecordSelectColumn<TApplicationDocReportRowItem>(),
];

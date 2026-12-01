import { baseBoilReportListColumns, createBoilSelectColumn } from '@/entities/boil';
import { TApplicationBoilReportItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';

export const reportBoilListColumns: ColumnDef<TApplicationBoilReportItem>[] = [
  ...baseBoilReportListColumns,
  createBoilSelectColumn<TApplicationBoilReportItem>(),
];

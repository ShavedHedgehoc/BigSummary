import { ColumnDef } from '@tanstack/react-table';
import { TCommonTraceCanRecordItem } from '@repo/schemas';
import { baseCanStateColumns } from '@/entities/can-state';

export const canStateViewColumns: ColumnDef<TCommonTraceCanRecordItem>[] = [...baseCanStateColumns];

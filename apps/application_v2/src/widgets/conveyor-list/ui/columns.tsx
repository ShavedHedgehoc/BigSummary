import { TApplicationConveyorItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { baseConveyorColumns, createConveyorSelectColumn } from '@/entities/conveyor';

export const conveyorListColumns: ColumnDef<TApplicationConveyorItem>[] = [
  ...baseConveyorColumns,
  createConveyorSelectColumn<TApplicationConveyorItem>(),
];

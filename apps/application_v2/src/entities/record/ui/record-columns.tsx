import { TApplicationDocDetailRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { TableStatus } from '@/entities/history';
import { createFullHdColumn, createMdColumn, createMobileColumn } from '@/shared/ui';
import { RecordConveyorInfoCell } from '../ui/record-conveyor-info-cell';
import { RecordNoteCell } from '../ui/record-note-cell';
import { RecordSummaryCell } from '../ui/record-summary-cell';

type RecordColumn = ColumnDef<TApplicationDocDetailRowItem>;

const mobileColumns: RecordColumn[] = [
  createMobileColumn({
    key: 'mobile-product-info',
    title: 'Продукт',
    grow: true,
    renderValue: (item) => <RecordSummaryCell item={item} variant="mobile" />,
  }),
  createMobileColumn({
    key: 'mobile-conveyor-info',
    title: 'Статус',
    grow: true,
    renderValue: (item) => <RecordConveyorInfoCell item={item} variant="mobile" />,
  }),
];

const mdColumns: RecordColumn[] = [
  createMdColumn({
    key: 'md-product-info',
    title: 'Продукт',
    grow: true,
    renderValue: (item) => <RecordSummaryCell item={item} />,
  }),
  createMdColumn({
    key: 'md-conveyor-info',
    title: 'Данные',
    grow: true,
    renderValue: (item) => <RecordConveyorInfoCell item={item} variant="md" />,
  }),
  createMdColumn({
    key: 'md-state',
    title: 'Статус',
    align: 'right',
    cellClassName: 'flex justify-end w-full',
    renderValue: (item) => <TableStatus state={item.stateValue} stateDescription={item.state} />,
  }),
];

const fullHdColumns: RecordColumn[] = [
  createFullHdColumn({
    key: 'code',
    title: 'Код 1С',
    cellClassName: 'font-mono',
    renderValue: (item) => item.productCode,
  }),
  createFullHdColumn({
    key: 'marking',
    title: 'Артикул',
    cellClassName: 'font-medium',
    renderValue: (item) => item.marking,
  }),
  createFullHdColumn({
    key: 'boil',
    title: 'Партия',
    renderValue: (item) => item.boil,
  }),
  createFullHdColumn({
    key: 'plan',
    title: 'План',
    align: 'right',
    cellClassName: 'font-medium tabular-nums',
    renderValue: (item) => item.plan?.toLocaleString(),
  }),
  createFullHdColumn({
    key: 'apparat',
    title: 'Аппарат',
    renderValue: (item) => item.apparatus,
  }),
  createFullHdColumn({
    key: 'can',
    title: 'Емкость',
    renderValue: (item) => item.can,
  }),
  createFullHdColumn({
    key: 'conveyor',
    title: 'Конвейер',
    renderValue: (item) => item.conveyor,
  }),
  createFullHdColumn({
    key: 'note',
    title: 'Прим.',
    renderValue: (item) => <RecordNoteCell note={item.note} />,
  }),
  createFullHdColumn({
    key: 'state',
    title: 'Статус',
    align: 'right',
    cellClassName: 'flex justify-end w-full',
    renderValue: (item) => <TableStatus state={item.stateValue} stateDescription={item.state} />,
  }),
];

export const baseRecordColumns: RecordColumn[] = [...mobileColumns, ...mdColumns, ...fullHdColumns];

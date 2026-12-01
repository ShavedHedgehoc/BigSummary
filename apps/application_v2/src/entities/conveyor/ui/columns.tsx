import { TApplicationConveyorItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { ConveyorRecordCell } from './conveyor-records-cell';
import { createFullHdColumn, createMdColumn, createMobileColumn } from '@/shared/ui';

export const baseConveyorColumns: ColumnDef<TApplicationConveyorItem>[] = [
  /* Мобильные колонки, показываются либо они, либо форма */
  createMobileColumn<TApplicationConveyorItem>({
    key: 'mobile-value',
    title: 'Конвейер',
    headerClassName: 'pl-3',
    cellClassName: 'pl-3 text-xs',
    grow: true,
    renderValue: (item) => item.value,
  }),
  createMobileColumn<TApplicationConveyorItem>({
    key: 'mobile-records',
    title: '',
    cellClassName: 'pl-3',
    grow: true,
    renderValue: (item) => <ConveyorRecordCell conveyor={item} showTitle={false} />,
  }),
  createMobileColumn<TApplicationConveyorItem>({
    key: 'mobile-barcode',
    title: 'Штрихкод',
    cellClassName: 'tabular-nums text-xs',
    grow: true,
    renderValue: (item) => item.barcode,
  }),
  /** 
  Колонки для экранов меньше FullHD, показываются вместе с формой, пока есть место. 
  Если места нет и форма активна - заменяются на форму.   
  */
  createMdColumn<TApplicationConveyorItem>({
    key: 'md-value',
    title: 'Конвейер',
    headerClassName: 'pl-3',
    cellClassName: 'pl-3',
    grow: false,
    renderValue: (item) => item.value,
  }),
  createMdColumn<TApplicationConveyorItem>({
    key: 'md-records',
    title: 'Записи',
    grow: false,
    headerClassName: 'pl-3',
    cellClassName: 'pl-3',
    renderValue: (item) => {
      return (
        <div className="flex items-start">
          <ConveyorRecordCell conveyor={item} showTitle={true} />
        </div>
      );
    },
  }),
  createMdColumn<TApplicationConveyorItem>({
    key: 'md-barcode',
    title: 'Штрихкод',
    grow: true,
    headerClassName: 'pl-3',
    cellClassName: 'pl-3 tabular-nums',
    renderValue: (item) => item.barcode,
  }),
  /* Колонки для FullHD и больше. Показываются всегда вместе с формой 
  header всегда text-xs text-muted-foreground
  */
  createFullHdColumn<TApplicationConveyorItem>({
    key: 'value',
    headerClassName: 'pl-3',
    cellClassName: 'pl-3',
    title: 'Конвейер',
    renderValue: (item) => item.value,
  }),
  createFullHdColumn<TApplicationConveyorItem>({
    key: 'records',
    title: 'Записи',
    renderValue: (item) => {
      return (
        <div className="flex items-start">
          <ConveyorRecordCell conveyor={item} showTitle={true} />
        </div>
      );
    },
  }),
  createFullHdColumn<TApplicationConveyorItem>({
    key: 'barcode',
    grow: true,
    title: 'Штрихкод',
    renderValue: (item) => item.barcode,
  }),

  /* 
  Селектор. Показывается на всех экранах 
  Перенесен в виджеты.
  */
];

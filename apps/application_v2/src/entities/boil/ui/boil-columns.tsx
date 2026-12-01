import { TApplicationBoilItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { TableStatus } from '@/entities/history';
import { createFullHdColumn, createMdColumn, createMobileColumn, TableNoteCell } from '@/shared/ui';
import { BoilMdDataCell } from '../ui/boil-md-data-cell';
import { BoilMobileStateCell } from '../ui/boil-mobile-state-cell';
import { BoilSummaryCell } from '../ui/boil-summary-cell';

type BoilColumn = ColumnDef<TApplicationBoilItem>;

const getCountTextClass = (count: number) =>
  count === 0 ? 'text-muted-foreground' : 'text-emerald-600 dark:text-emerald-400';

// Показываются на мобильных экранах (взаимоисключающе с формой)
const mobileColumns: BoilColumn[] = [
  createMobileColumn({
    key: 'mobile-boil-info',
    title: 'Продукт',
    grow: true,
    renderValue: (item) => <BoilSummaryCell item={item} variant="mobile" />,
  }),
  createMobileColumn({
    key: 'mobile-status-info',
    title: 'Статус',
    grow: true,
    renderValue: (item) => <BoilMobileStateCell item={item} />,
  }),
];

// Показываются на экранах меньше FullHD вместе с формой, пока хватает места
const mdColumns: BoilColumn[] = [
  createMdColumn({
    key: 'md-boil-info',
    title: 'Продукт',
    grow: true,
    renderValue: (item) => <BoilSummaryCell item={item} />,
  }),
  createMdColumn({
    key: 'md-conveyor-info',
    title: 'Данные',
    grow: true,
    renderValue: (item) => <BoilMdDataCell item={item} />,
  }),
  createMdColumn<TApplicationBoilItem>({
    key: 'md-state',
    title: 'Статус',
    align: 'right',
    headerClassName: 'pr-4',
    cellClassName: 'flex justify-end w-full pr-4',
    renderValue: (item) => <TableStatus state={item.stateValue} stateDescription={item.state} />,
  }),
];

// Показываются на FullHD+ всегда вместе с формой
const fullHdColumns: BoilColumn[] = [
  createFullHdColumn({
    key: 'boil',
    title: 'Партия',
    renderValue: (item) => item.boilValue,
  }),
  createFullHdColumn({
    key: 'marking',
    title: 'Артикул',
    renderValue: (item) => item.baseMarking,
  }),
  createFullHdColumn({
    key: 'code',
    title: 'Код 1С',
    renderValue: (item) => item.baseCode,
  }),
  createFullHdColumn({
    key: 'plant',
    title: 'Площадка',
    renderValue: (item) => item.plant,
  }),
  createFullHdColumn({
    key: 'recordsCount',
    title: 'В сводках',
    align: 'right',
    getTextClassName: (item) => getCountTextClass(item.recordsCount),
    renderValue: (item) => item.recordsCount,
  }),
  createFullHdColumn({
    key: 'historiesCount',
    title: 'Записей',
    align: 'right',
    getTextClassName: (item) => getCountTextClass(item.historiesCount),
    renderValue: (item) => item.historiesCount,
  }),
  createFullHdColumn({
    key: 'historiesNote',
    title: 'Прим.',
    align: 'center',
    renderValue: (item) => {
      const lastNote = item.histories?.at(-1)?.history_note ?? null;
      return <TableNoteCell note={lastNote} className="justify-center" />;
    },
  }),
  createFullHdColumn<TApplicationBoilItem>({
    key: 'state',
    title: 'Статус',
    align: 'right',
    headerClassName: 'pr-4',
    cellClassName: 'flex justify-end w-full pr-4',
    renderValue: (item) => <TableStatus state={item.stateValue} stateDescription={item.state} />,
  }),
];

export const baseBoilListColumns: BoilColumn[] = [...mobileColumns, ...mdColumns, ...fullHdColumns];

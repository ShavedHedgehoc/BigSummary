import { TApplicationBoilReportItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { TableStatus } from '@/entities/history';
import { createFullHdColumn, createMdColumn, createMobileColumn, TableNoteCell } from '@/shared/ui';
import { DiffCell } from './diff-cell';
import { BoilSummaryCell } from './boil-summary-cell';
import { BoilReportMobileDataCell } from './boil-report-mobile-data-cell';
import { BoilMdDataCell } from './boil-md-data-cell';
import { BoilReportMdTimeCell } from './boil-report-md-time-cell';

export const baseBoilReportListColumns: ColumnDef<TApplicationBoilReportItem>[] = [
  /* Мобильные колонки, показываются либо они, либо форма */
  createMobileColumn<TApplicationBoilReportItem>({
    key: 'mobile-boil-info',
    title: 'Продукт',
    grow: true,
    renderValue: (item) => {
      return (
        <div className="flex flex-col gap-0.5 py-1 text-left">
          <BoilSummaryCell item={item} variant="mobile" />
          <span className="w-fit">
            <TableStatus state={item.stateValue} stateDescription={item.state} />
          </span>
        </div>
      );
    },
  }),
  createMobileColumn<TApplicationBoilReportItem>({
    key: 'mobile-data',
    title: 'Данные',
    grow: true,
    renderValue: (item) => <BoilReportMobileDataCell item={item} />,
  }),

  /**
  Колонки для экранов меньше FullHD, показываются вместе с формой, пока есть место. 
  Если места нет и форма активна - заменяются на форму.   
  */

  createMdColumn<TApplicationBoilReportItem>({
    key: 'md-product-info',
    title: 'Продукт',
    grow: true,
    renderValue: (item) => <BoilSummaryCell item={item} />,
  }),
  createMdColumn<TApplicationBoilReportItem>({
    key: 'md-conveyor-info',
    title: 'Данные',
    grow: true,
    renderValue: (item) => <BoilMdDataCell item={item} />,
  }),
  createMdColumn<TApplicationBoilReportItem>({
    key: 'md-time-info',
    title: 'Допуск',
    grow: true,
    renderValue: (item) => <BoilReportMdTimeCell item={item} />,
  }),

  /** 
  Колонки для FullHD и больше. Показываются всегда вместе с формой  
  */

  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'boil',
    title: 'Партия',
    renderValue: (item) => item.boilValue,
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'marking',
    title: 'Артикул',
    renderValue: (item) => item.baseMarking,
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'code',
    title: 'Код 1С',
    renderValue: (item) => item.baseCode,
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'plant',
    title: 'Площадка',
    renderValue: (item) => item.plant,
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'recordsCount',
    title: 'В сводках',
    align: 'right',
    hideBelowFullHD: true,
    getTextClassName: (item) =>
      item.recordsCount === 0 ? 'text-muted-foreground' : 'text-emerald-600 dark:text-emerald-400',
    renderValue: (item) => item.recordsCount,
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'historiesCount',
    title: 'Записей',
    align: 'right',
    hideBelowFullHD: true,
    getTextClassName: (item) =>
      item.recordsCount === 0 ? 'text-muted-foreground' : 'text-emerald-600 dark:text-emerald-400',
    renderValue: (item) => item.historiesCount,
  }),

  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'historiesNote',
    title: 'Прим.',
    align: 'center',
    renderValue: (item) => {
      const histories = item.histories;
      const lastHistory = histories?.length ? histories[histories.length - 1] : null;
      return <TableNoteCell note={lastHistory?.history_note ?? null} className="justify-center" />;
    },
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'state',
    title: 'Статус',

    align: 'right',
    headerClassName: 'pr-4',
    cellClassName: 'flex justify-end w-full pr-4',
    renderValue: (item) => <TableStatus state={item.stateValue} stateDescription={item.state} />,
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'PlugPassTime',
    title: 'На допуск',

    align: 'right',
    headerClassName: 'pr-4',
    cellClassName: 'flex justify-end w-full pr-4',
    renderValue: (item) => (
      <DiffCell
        startDate={item.lastBaseCheckTime}
        endDate={item.lastPlugPassTime}
        stateValue={item.stateValue}
        refStateValue={'plug_pass'}
      />
    ),
  }),
  createFullHdColumn<TApplicationBoilReportItem>({
    key: 'PlugPassTotalTime',
    title: 'Всего на допуск',

    align: 'right',
    headerClassName: 'pr-4',
    cellClassName: 'flex justify-end w-full pr-4',
    renderValue: (item) => (
      <DiffCell
        startDate={item.firstBaseCheckTime}
        endDate={item.lastPlugPassTime}
        stateValue={item.stateValue}
        refStateValue={'plug_pass'}
      />
    ),
  }),

  /* 
  Селектор. Показывается на всех экранах 
  Перенесен в виджеты.
  */
];

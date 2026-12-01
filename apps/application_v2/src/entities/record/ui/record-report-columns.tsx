import { TApplicationDocReportRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { createFullHdColumn, createMdColumn, createMobileColumn } from '@/shared/ui';
import { RecordConveyorInfoCell } from '../ui/record-conveyor-info-cell';
import { RecordSummaryCell } from '../ui/record-summary-cell';
import { RecordTimeCell } from '../ui/record-time-cell';
import { ReportMobileProductCell } from './record-report-mobile-cell';
import { ReportTimingsCell } from './report-timing-cell';

type ReportColumn = ColumnDef<TApplicationDocReportRowItem>;

// Показываются на мобильных экранах (взаимоисключающе с формой)
const mobileColumns: ReportColumn[] = [
  createMobileColumn({
    key: 'mobile-product-info',
    title: 'Продукт',
    renderValue: (item) => <ReportMobileProductCell item={item} />,
  }),
  createMobileColumn({
    key: 'mobile-product',
    title: 'Тайминги',
    grow: true,
    renderValue: (item) => <ReportTimingsCell item={item} variant="mobile" />,
  }),
];

// Показываются на экранах меньше FullHD вместе с формой, пока хватает места
const mdColumns: ReportColumn[] = [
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
    hideBelowMd: true, // исправлена опечатка hideBelowMD -> hideBelowMd
    renderValue: (item) => <RecordConveyorInfoCell item={item} variant="md" />,
  }),
  createMdColumn({
    key: 'md-base',
    title: 'Основа',
    grow: true,
    renderValue: (item) => (
      <RecordTimeCell
        startDate={item.lastBaseCheckTime}
        endDate={item.lastPlugPassTime}
        className="text-xs"
      />
    ),
  }),
  createMdColumn({
    key: 'md-product',
    title: 'Продукт',
    grow: true,
    renderValue: (item) => <ReportTimingsCell item={item} variant="md" />,
  }),
];

// Показываются на FullHD+ всегда вместе с формой
const fullHdColumns: ReportColumn[] = [
  createFullHdColumn({
    key: 'code',
    title: 'Код 1С',
    cellClassName: 'font-mono',
    renderValue: (item) => item.productCode,
  }),
  createFullHdColumn({
    key: 'marking',
    title: 'Артикул',
    grow: true,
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
    key: 'conveyor',
    title: 'Конвейер',
    renderValue: (item) => item.conveyor,
  }),
  createFullHdColumn({
    key: 'base',
    title: 'Основа',
    renderValue: (item) => (
      <RecordTimeCell startDate={item.lastBaseCheckTime} endDate={item.lastPlugPassTime} />
    ),
  }),
  createFullHdColumn({
    key: 'product',
    title: 'Продукт',
    renderValue: (item) => (
      <RecordTimeCell
        startDate={item.lastProductCheckTime}
        endDate={item.lastProductPassTime}
        isTimeOnly
      />
    ),
  }),
  createFullHdColumn({
    key: 'packaging',
    title: 'Фасовка',
    renderValue: (item) => (
      <RecordTimeCell
        startDate={item.firstProductInProgressTime}
        endDate={item.lastProductFinishedTime}
        isTimeOnly
      />
    ),
  }),
];

export const baseRecordReportColumns: ReportColumn[] = [
  ...mobileColumns,
  ...mdColumns,
  ...fullHdColumns,
];

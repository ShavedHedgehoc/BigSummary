import { TApplicationTraceWeightingListRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { getRowConfig } from '../model/weighting-list-row-config';
import { createFullHdColumn, createMdColumn, createMobileColumn } from '@/shared/ui';
import { WeightingProductInfo } from './weighitng-product-info';
import { WeightingBatchInfo } from './weighting-batch-info';
import { WeightingPlanFactInfoCell } from './weighting-plan-fact-info-cell';

type WeightingListColumn = ColumnDef<TApplicationTraceWeightingListRowItem>;
const getRowTextClass = (item: TApplicationTraceWeightingListRowItem) => getRowConfig(item).text;

const mobileColumns: WeightingListColumn[] = [
  createMobileColumn({
    key: 'mobile-batch-info',
    title: 'Варка',
    renderValue: (item) => (
      <WeightingBatchInfo item={item} sizeClass="text-[11px]" maxWidthClass="max-w-15" />
    ),
  }),
  createMobileColumn({
    key: 'mobile-product-info',
    title: 'Номенклатура',
    renderValue: (item) => (
      <WeightingProductInfo
        item={item}
        sizeClass="text-[11px]"
        maxWidthClass="max-w-30"
        showPlanFactBadge
      />
    ),
  }),
];

const mdColumns: WeightingListColumn[] = [
  createMdColumn({
    key: 'md-batch-info',
    title: 'Варка',
    renderValue: (item) => (
      <WeightingBatchInfo item={item} sizeClass="text-xs" maxWidthClass="max-w-25" />
    ),
  }),
  createMdColumn({
    key: 'md-product-info',
    title: 'Номенклатура',
    grow: true,
    renderValue: (item) => (
      <WeightingProductInfo item={item} sizeClass="text-xs" maxWidthClass="max-w-40" />
    ),
  }),
  createMdColumn({
    key: 'md-plan-fact-info',
    title: 'План/Факт',
    align: 'right',
    renderValue: (item) => <WeightingPlanFactInfoCell item={item} />,
  }),
];

const fullHdColumns: WeightingListColumn[] = [
  createFullHdColumn({
    key: 'date',
    title: 'Дата',
    cellClassName: 'tabular-nums font-mono',
    getTextClassName: getRowTextClass,
    renderValue: (item) => (item.batchDate ? format(new Date(item.batchDate), 'dd-MM-yyyy') : null),
  }),
  createFullHdColumn({
    key: 'plant',
    title: 'Площадка',
    getTextClassName: getRowTextClass,
    cellClassName: 'font-medium',
    renderValue: (item) => item.plantName,
  }),
  createFullHdColumn({
    key: 'batch',
    title: 'Партия',
    hideBelowFullHD: false,
    getTextClassName: getRowTextClass,
    cellClassName: 'tabular-nums font-medium',
    renderValue: (item) => item.batchName,
  }),
  createFullHdColumn({
    key: 'product-code',
    title: 'Код 1С',
    cellClassName: 'tabular-nums font-medium',
    getTextClassName: getRowTextClass,
    renderValue: (item) => item.productId,
  }),
  createFullHdColumn({
    key: 'product-name',
    title: 'Наименование',
    hideBelowFullHD: false,
    grow: true,
    cellClassName: 'font-medium min-w-0 max-w-80 truncate leading-none',
    getTextClassName: getRowTextClass,
    renderValue: (item) => item.productName,
  }),
  createFullHdColumn({
    key: 'planQuantity',
    align: 'right',
    title: 'План',
    cellClassName: 'tabular-nums font-mono',
    getTextClassName: getRowTextClass,
    renderValue: (item) => item.planQuantity,
  }),
  createFullHdColumn({
    key: 'factQuantity',
    align: 'right',
    title: 'Факт',
    cellClassName: 'tabular-nums font-mono',
    getTextClassName: getRowTextClass,
    renderValue: (item) => item.factQuantity,
  }),
];

export const baseWeightingListColumns: WeightingListColumn[] = [
  ...mobileColumns,
  ...mdColumns,
  ...fullHdColumns,
];

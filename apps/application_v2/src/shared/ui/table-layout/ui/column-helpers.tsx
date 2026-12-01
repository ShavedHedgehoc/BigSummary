import { ReactNode } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { Minus } from 'lucide-react';
import { cn } from '@/shared/lib';

export const EmptyDash = () => <Minus className="h-3 w-3 text-muted-foreground/30 stroke-3" />;

export type THeaderAlign = 'left' | 'center' | 'right';

export interface IRenderHeaderOptions {
  align?: THeaderAlign;
  className?: string;
}

const ALIGN_CLASSES: Record<THeaderAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

function renderHeaderContent(
  title: ReactNode | readonly string[],
  baseClassName: string,
  options?: IRenderHeaderOptions,
) {
  const align = options?.align ?? 'left';

  return (
    <div className={cn(baseClassName, ALIGN_CLASSES[align], options?.className)}>
      {Array.isArray(title) ? title.map((line, index) => <div key={index}>{line}</div>) : title}
    </div>
  );
}

/** Мобильные заголовки (мелкий шрифт, приглушенный цвет) */
function renderMobileHeader(title: ReactNode | readonly string[], options?: IRenderHeaderOptions) {
  return renderHeaderContent(title, 'text-xs text-muted-foreground font-medium', options);
}

/** Средние/десктопные заголовки (md / xl) */
function renderMdHeader(title: ReactNode | readonly string[], options?: IRenderHeaderOptions) {
  return renderHeaderContent(title, 'text-xs text-muted-foreground font-medium', options);
}

/** FullHD заголовки */
function renderFullHdHeader(title: ReactNode | readonly string[], options?: IRenderHeaderOptions) {
  return renderHeaderContent(title, 'text-xs text-muted-foreground font-medium', options);
}

function renderSideHeader(title: ReactNode | readonly string[], options?: IRenderHeaderOptions) {
  return renderHeaderContent(title, 'text-xs text-muted-foreground font-semibold', options);
}

// export const renderHeader = (title: string, align: THeaderAlign = 'left') =>
//   renderFullHdHeader(title, { align });

export interface BaseColumnOptions<TData> {
  key: string;
  title: ReactNode | readonly string[];
  renderValue: (item: TData) => ReactNode;
  getTextClassName?: (item: TData) => string;
  align?: THeaderAlign;
  grow?: boolean;
  cellClassName?: string;
  headerClassName?: string;
}

export type MobileColumnOptions<TData> = BaseColumnOptions<TData>;

export type SideColumnOptions<TData> = BaseColumnOptions<TData>;

export interface MdColumnOptions<TData> extends BaseColumnOptions<TData> {
  /** Скрывать ниже md (@max-md:hidden) */
  hideBelowMd?: boolean;
}

export interface FullHdColumnOptions<TData> extends BaseColumnOptions<TData> {
  /** Скрывать ниже FullHD (@max-7xl:hidden) */
  hideBelowFullHD?: boolean;
}

function createBaseColumn<TData>(
  {
    key,
    title,
    renderValue,
    getTextClassName,
    align = 'left',
    grow = false,
    cellClassName,
    headerClassName,
  }: BaseColumnOptions<TData>,
  headerRenderer: (
    title: ReactNode | readonly string[],
    options?: IRenderHeaderOptions,
  ) => ReactNode,
  metaFlags: Record<string, boolean | undefined>,
): ColumnDef<TData> {
  return {
    accessorKey: key,
    meta: {
      grow,
      ...metaFlags,
    },
    header: () => headerRenderer(title, { align, className: headerClassName }),
    cell: ({ row }) => {
      const content = renderValue(row.original);
      const dynamicTextClass = getTextClassName?.(row.original);

      return (
        <div className={cn(ALIGN_CLASSES[align], dynamicTextClass, cellClassName)}>
          {content ?? <EmptyDash />}
        </div>
      );
    },
  };
}

/** 1. Мобильная колонка (видна на всех экранах или только до xl при showBelowXL: true) */
export const createMobileColumn = <TData,>(options: MobileColumnOptions<TData>): ColumnDef<TData> =>
  createBaseColumn(options, renderMobileHeader, {
    hideOnDesktop: true,
  });
/** 2. Средняя / планшетно-десктопная колонка (скрывается на мобильных / ниже md) */
export const createMdColumn = <TData,>({
  hideBelowMd = false,
  ...options
}: MdColumnOptions<TData>): ColumnDef<TData> =>
  createBaseColumn(options, renderMdHeader, {
    hideOnMobile: true,
    showBelowXL: true,
    hideBelowMd,
  });
/** 3. Десктоп / FullHD колонка (скрывается на мобильных и ниже XL / FullHD) */
export const createFullHdColumn = <TData,>({
  hideBelowFullHD,
  ...options
}: FullHdColumnOptions<TData>): ColumnDef<TData> =>
  createBaseColumn(options, renderFullHdHeader, {
    hideOnMobile: true,
    hideBelowXL: true,
    ...(hideBelowFullHD !== undefined && { hideBelowFullHD }),
  });
/** 3. Таблица в карточке  */
export const createSideColumn = <TData,>({
  cellClassName,
  ...options
}: SideColumnOptions<TData>): ColumnDef<TData> =>
  createBaseColumn(
    {
      ...options,
      cellClassName: cn('text-xs', cellClassName),
    },
    renderSideHeader,
    {},
  );

'use client';

import { cn } from '@/shared/lib';

interface IBoilMdDataItem {
  plant: string | null;
  recordsCount: number;
  historiesCount: number;
}

interface IBoilMdDataCellProps {
  item: IBoilMdDataItem;
}

export function BoilMdDataCell({ item }: IBoilMdDataCellProps) {
  return (
    <div className="flex flex-col gap-0.5 py-1 text-left min-w-0 w-full text-xs">
      <span className="text-muted-foreground">Площадка: {item.plant ?? '-'}</span>
      <span className="text-muted-foreground">
        В сводках:{' '}
        <span
          className={cn(
            item.recordsCount === 0
              ? 'text-muted-foreground'
              : 'text-emerald-600 dark:text-emerald-400',
          )}
        >
          {item.recordsCount}
        </span>
      </span>
      <span className="text-muted-foreground">
        Записей:{' '}
        <span
          className={cn(
            item.historiesCount === 0
              ? 'text-muted-foreground'
              : 'text-emerald-600 dark:text-emerald-400',
          )}
        >
          {item.historiesCount}
        </span>
      </span>
    </div>
  );
}

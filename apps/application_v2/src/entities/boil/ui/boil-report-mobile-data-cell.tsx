'use client';

import { cn } from '@/shared/lib';
import { DiffCell } from './diff-cell';

interface IBoilReportMobileDataItem {
  plant: string | null;
  historiesCount: number;
  lastBaseCheckTime: Date | string | null;
  lastPlugPassTime: Date | string | null;
  firstBaseCheckTime: Date | string | null;
  stateValue: string | null;
}

interface IBoilReportMobileDataCellProps {
  item: IBoilReportMobileDataItem;
}

export function BoilReportMobileDataCell({ item }: IBoilReportMobileDataCellProps) {
  return (
    <div className="flex flex-col gap-0.5 py-1 text-left min-w-0 w-full text-[11px]">
      <span className="text-muted-foreground inline-flex items-center gap-1.5 vertical-align-middle">
        Площадка: {item.plant ?? '-'}
      </span>
      <span className="text-muted-foreground pb-0.5">
        Записей:{' '}
        <span
          className={cn(
            item.historiesCount === 0
              ? 'text-muted-foreground '
              : ' text-emerald-600 dark:text-emerald-400',
          )}
        >
          {item.historiesCount}
        </span>
      </span>
      <span className="w-fit">
        <DiffCell
          className="text-[11px]"
          startDate={item.lastBaseCheckTime}
          endDate={item.lastPlugPassTime}
          stateValue={item.stateValue}
          refStateValue={'plug_pass'}
        />
        <DiffCell
          className="text-[11px]"
          startDate={item.firstBaseCheckTime}
          endDate={item.lastPlugPassTime}
          stateValue={item.stateValue}
          refStateValue={'plug_pass'}
        />
      </span>
    </div>
  );
}

'use client';

import { DiffCell } from './diff-cell';
import { TableStatus } from '@/entities/history';

interface IBoilReportMdTimeCellItem {
  historiesCount: number;
  lastBaseCheckTime: Date | string | null;
  lastPlugPassTime: Date | string | null;
  firstBaseCheckTime: Date | string | null;
  stateValue: string | null;
  state: string | null;
}

interface IBoilReportMdTimeCellProps {
  item: IBoilReportMdTimeCellItem;
}

export function BoilReportMdTimeCell({ item }: IBoilReportMdTimeCellProps) {
  return (
    <div className="flex flex-col items-start gap-1 py-1 text-left min-w-0 w-full text-xs">
      <div className="flex flex-col items-start gap-0.5">
        <DiffCell
          className="text-[11px]"
          startDate={item.lastBaseCheckTime}
          endDate={item.lastPlugPassTime}
          stateValue={item.stateValue}
          refStateValue="plug_pass"
        />
        <DiffCell
          className="text-[11px]"
          startDate={item.firstBaseCheckTime}
          endDate={item.lastPlugPassTime}
          stateValue={item.stateValue}
          refStateValue="plug_pass"
        />
      </div>

      <div className="pt-0.5">
        <TableStatus state={item.stateValue} stateDescription={item.state} />
      </div>
    </div>
  );
}

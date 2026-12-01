import { TApplicationDocReportRowItem } from '@repo/schemas';
import { RecordTimeCell } from './record-time-cell';

interface ReportTimingsCellProps {
  item: TApplicationDocReportRowItem;
  variant?: 'mobile' | 'md';
}

export function ReportTimingsCell({ item, variant = 'md' }: ReportTimingsCellProps) {
  if (variant === 'mobile') {
    return (
      <div className="text-[11px]">
        <span className="text-muted-foreground">Основа:</span>
        <RecordTimeCell
          startDate={item.lastBaseCheckTime}
          endDate={item.lastPlugPassTime}
          className="text-[11px]"
        />
        <span className="text-muted-foreground">Продукт:</span>
        <RecordTimeCell
          startDate={item.lastProductCheckTime}
          endDate={item.lastProductPassTime}
          isTimeOnly
          className="text-[11px]"
        />
        <span className="text-muted-foreground">Фасовка:</span>
        <RecordTimeCell
          startDate={item.firstProductInProgressTime}
          endDate={item.lastProductFinishedTime}
          isTimeOnly
          className="text-[11px]"
        />
      </div>
    );
  }

  return (
    <div>
      <RecordTimeCell
        startDate={item.lastProductCheckTime}
        endDate={item.lastProductPassTime}
        isTimeOnly
        className="text-xs"
      />
      <RecordTimeCell
        startDate={item.firstProductInProgressTime}
        endDate={item.lastProductFinishedTime}
        isTimeOnly
        className="text-xs"
      />
    </div>
  );
}

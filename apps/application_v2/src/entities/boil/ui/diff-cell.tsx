import { cn, formatTwoDatesDiffTimeToString } from '@/shared/lib';
import { THistoryStatus } from '@repo/schemas';
import { Minus } from 'lucide-react';

interface IDiffCellProps {
  startDate: Date | string | null;
  endDate: Date | string | null;
  stateValue: string | null;
  refStateValue: THistoryStatus;
  className?: string;
}

export function DiffCell({
  startDate,
  endDate,
  stateValue,
  refStateValue,
  className,
}: IDiffCellProps) {
  const showDiff = startDate && endDate && stateValue === refStateValue;

  return (
    <div className={cn('text-left font-mono tabular-nums text-xs', className)}>
      {showDiff ? (
        formatTwoDatesDiffTimeToString(new Date(startDate), new Date(endDate))
      ) : (
        <Minus className="h-4 w-4 text-muted-foreground/50" />
      )}
    </div>
  );
}

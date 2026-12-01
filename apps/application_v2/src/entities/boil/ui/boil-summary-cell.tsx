import { cn } from '@/shared/lib';
import { EmptyDash } from '@/shared/ui';

interface IBoilSummaryItem {
  baseCode?: string | null;
  baseMarking?: string | null;
  boilValue?: string | null;
}

interface IBoilSummaryCellProps {
  item: IBoilSummaryItem;
  variant?: 'mobile' | 'md';
  className?: string;
}

export function BoilSummaryCell({ item, variant = 'md', className }: IBoilSummaryCellProps) {
  const isMobile = variant === 'mobile';

  return (
    <div
      className={cn(
        'flex flex-col gap-0.5 py-1 text-left',
        isMobile ? 'text-[11px]' : 'text-xs',
        className,
      )}
    >
      <div className="font-mono text-muted-foreground flex items-center min-h-4">
        {item.baseCode || <EmptyDash />}
      </div>

      <div className="font-medium text-foreground flex items-center min-h-4">
        {item.baseMarking || <EmptyDash />}
      </div>

      {item.boilValue ? (
        <span className="text-muted-foreground font-mono">{item.boilValue}</span>
      ) : (
        <div className="flex items-center min-h-5">
          <EmptyDash />
        </div>
      )}
    </div>
  );
}

import { cn } from '@/shared/lib';
import { EmptyDash } from '@/shared/ui';

interface IRecordSummaryItem {
  productCode?: string | null;
  marking?: string | null;
  boil?: string | null;
}

interface IRecordSummaryCellProps {
  item: IRecordSummaryItem;
  variant?: 'mobile' | 'md';
  className?: string;
}

export function RecordSummaryCell({ item, variant = 'md', className }: IRecordSummaryCellProps) {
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
        {item.productCode || <EmptyDash />}
      </div>

      <div className="font-medium text-foreground flex items-center min-h-4">
        {item.marking || <EmptyDash />}
      </div>

      {item.boil ? (
        <span className="text-muted-foreground font-mono">{item.boil}</span>
      ) : (
        <div className="flex items-center min-h-5">
          <EmptyDash />
        </div>
      )}
    </div>
  );
}

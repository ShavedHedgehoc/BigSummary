import { ReactNode } from 'react';
import { format } from 'date-fns';
import { TApplicationTraceWeightingDetailItem } from '@repo/schemas';
import { cn } from '@/shared/lib';
import { EmptyDash } from '@/shared/ui';

interface DetailRowProps {
  value?: ReactNode;
  className?: string;
  truncate?: boolean;
}

const DetailRow = ({ value, className, truncate }: DetailRowProps) => (
  <div className={cn('flex items-center min-h-4', truncate && 'min-w-0 max-w-40', className)}>
    {value ? (
      <span className={cn(truncate && 'leading-none truncate block')}>{value}</span>
    ) : (
      <EmptyDash />
    )}
  </div>
);

export const WeightingDetailInfoCell = ({
  item,
}: {
  item: TApplicationTraceWeightingDetailItem;
}) => {
  const formattedDate = item.weightingDate
    ? format(new Date(item.weightingDate), 'dd-MM-yyyy HH:mm:ss')
    : null;

  return (
    <div className="flex flex-col gap-0.5 py-1 text-left text-[11px]">
      <DetailRow value={item.authorName} className="font-medium" truncate />
      <DetailRow value={formattedDate} className="font-mono" />
      <DetailRow value={item.lotName} className="font-mono tabular-nums" truncate />
    </div>
  );
};

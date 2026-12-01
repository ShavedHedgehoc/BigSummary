import { TApplicationTraceWeightingListRowItem } from '@repo/schemas';
import { getRowConfig } from '../model/weighting-list-row-config';
import { cn } from '@/shared/lib';
import { format } from 'date-fns';
import { EmptyDash } from '@/shared/ui';

export const WeightingBatchInfo = ({
  item,
  sizeClass,
  maxWidthClass,
}: {
  item: TApplicationTraceWeightingListRowItem;
  sizeClass: string;
  maxWidthClass: string;
}) => {
  const styles = getRowConfig(item);
  const dateObj = item.batchDate ? new Date(item.batchDate) : null;

  return (
    <div className={cn('flex flex-col gap-0.5 py-1 text-left', sizeClass)}>
      <div className={cn('font-mono flex items-center min-h-4', styles.mutedText)}>
        {dateObj ? format(dateObj, 'dd-MM-yyyy') : <EmptyDash />}
      </div>
      <div
        className={cn(
          'font-medium flex items-center min-h-4 min-w-0',
          maxWidthClass,
          styles.mutedText,
        )}
      >
        <span className="leading-none truncate block">{item.plantName}</span>
      </div>
      <div className={cn('font-mono flex items-center min-h-4', styles.text)}>
        {item.batchName || <EmptyDash />}
      </div>
    </div>
  );
};

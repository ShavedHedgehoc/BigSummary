import { TApplicationTraceWeightingListRowItem } from '@repo/schemas';
import { cn } from '@/shared/lib';
import { EmptyDash } from '@/shared/ui';
import { getRowConfig } from '../model/weighting-list-row-config';

export const WeightingPlanFactInfoCell = ({
  item,
}: {
  item: TApplicationTraceWeightingListRowItem;
}) => {
  const styles = getRowConfig(item);

  return (
    <div
      className={cn('flex flex-col gap-0.5 py-1 text-right text-xs font-mono', styles.mutedText)}
    >
      <div className="flex items-center justify-end min-h-4">
        {item.planQuantity ?? <EmptyDash />}
      </div>
      <div className={cn('flex items-center justify-end min-h-4', styles.text)}>
        {item.factQuantity ?? <EmptyDash />}
      </div>
    </div>
  );
};

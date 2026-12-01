import { TApplicationTraceWeightingListRowItem } from '@repo/schemas';
import { getRowConfig } from '../model/weighting-list-row-config';
import { cn } from 'cn';
import { EmptyDash } from '@/shared/ui';

export const WeightingProductInfo = ({
  item,
  sizeClass,
  maxWidthClass,
  showPlanFactBadge = false,
}: {
  item: TApplicationTraceWeightingListRowItem;
  sizeClass: string;
  maxWidthClass: string;
  showPlanFactBadge?: boolean;
}) => {
  const styles = getRowConfig(item);

  return (
    <div className={cn('flex flex-col gap-0.5 py-1 text-left', sizeClass)}>
      <div className={cn('font-mono flex items-center min-h-4', styles.mutedText)}>
        {item.productId || <EmptyDash />}
      </div>
      <div
        className={cn('font-medium flex items-center min-h-4 min-w-0', maxWidthClass, styles.text)}
      >
        {item.productName ? (
          <span className="leading-none truncate block">{item.productName}</span>
        ) : (
          <EmptyDash />
        )}
      </div>
      {showPlanFactBadge && (
        <span className={cn('px-1 py-1 rounded w-fit', styles.badge, maxWidthClass)}>
          {item.planQuantity ?? '-'}
          {' / '}
          {item.factQuantity ?? '-'}
        </span>
      )}
    </div>
  );
};

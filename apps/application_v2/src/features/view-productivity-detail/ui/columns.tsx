import { ColumnDef } from '@tanstack/react-table';
import { TApplicationTraceProductivityDetailListRowItem } from '@repo/schemas';
import { format } from 'date-fns';
import { EmptyDash } from '@/shared/ui';
import { cn } from '@/shared/lib';

export const productivityDetailColumns: ColumnDef<TApplicationTraceProductivityDetailListRowItem>[] =
  [
    {
      accessorKey: 'weighting',
      meta: { grow: true },
      header: () => (
        <div className="text-left font-semibold text-xs text-muted-foreground">Взвешивание</div>
      ),
      cell: ({ row }) => {
        const item = row.original;
        const dateObj = item.date ? new Date(item.date) : null;
        return (
          <div className={cn('flex flex-col gap-0.5 py-1 text-left text-[11px]')}>
            <div className={cn('font-mono flex items-center min-h-4')}>{item.batchName}</div>
            <div className={cn('font-mono flex items-center min-h-4 text-muted-foreground')}>
              {dateObj ? (
                `${format(dateObj, 'dd-MM-yyyy')} ${format(dateObj, 'HH:mm:ss')}`
              ) : (
                <EmptyDash />
              )}
            </div>
            <div className={cn('font-medium flex items-center min-h-4 min-w-0 max-w-60')}>
              {item.productName ? (
                <span className="leading-none truncate block">
                  <span className="tabular-nums">{item.productId} </span>
                  {item.productName}
                </span>
              ) : (
                <EmptyDash />
              )}
            </div>

            <div
              className={cn('font-mono tabular-nums flex items-center min-h-4 min-w-0 max-w-40')}
            >
              {item.productName ? (
                <span className="leading-none truncate block text-muted-foreground">
                  {item.lotName}
                </span>
              ) : (
                <EmptyDash />
              )}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'quantity',
      meta: { grow: false },
      header: () => (
        <div className="text-right font-semibold text-xs text-muted-foreground">К-во</div>
      ),
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div
            className={cn('font-mono tabular-nums flex items-center justify-end min-h-4 text-xs')}
          >
            {item.quantity ?? '-'}
          </div>
        );
      },
    },
  ];

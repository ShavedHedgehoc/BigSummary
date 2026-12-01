import { TableStatus } from '@/entities/history';
import { cn } from '@/shared/lib';
import { EmptyDash } from '@/shared/ui';

interface IBoilMobileStateItem {
  plant: string | null;
  historiesCount: number;
  stateValue: string | null;
  state: string;
}

interface IBoilMobileStateCellProps {
  item: IBoilMobileStateItem;
  className?: string;
}

export function BoilMobileStateCell({ item, className }: IBoilMobileStateCellProps) {
  return (
    <div className={cn('flex flex-col gap-0.5 py-1 text-left text-[11px]', className)}>
      <span className="text-muted-foreground inline-flex items-center gap-1.5 align-middle">
        Площадка: {item.plant ?? <EmptyDash />}
      </span>

      <span className="text-muted-foreground pb-0.5">
        Записей:{' '}
        <span
          className={cn(
            'text-[11px]',
            item.historiesCount === 0
              ? 'text-muted-foreground'
              : 'text-emerald-600 dark:text-emerald-400',
          )}
        >
          {item.historiesCount}
        </span>
      </span>

      <span className="w-fit">
        <TableStatus state={item.stateValue} stateDescription={item.state} />
      </span>
    </div>
  );
}

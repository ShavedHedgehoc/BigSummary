// import { cn } from '@/shared/lib';
// import { isValid, format } from 'date-fns';
// import { Minus } from 'lucide-react';

// export function RecordTimeLine({
//   date,
//   className,
//   isTimeOnly = false,
// }: {
//   date: Date | string | null | undefined;
//   className?: string;
//   isTimeOnly?: boolean;
// }) {
//   const parsedDate = date ? new Date(date) : null;

//   if (!parsedDate || !isValid(parsedDate)) {
//     return (
//       <div className={cn('flex items-center h-4', className)}>
//         <Minus className="h-3 w-3 text-muted-foreground/30 stroke-3" />
//       </div>
//     );
//   }

//   return (
//     <div className={cn('flex items-center h-4', className)}>
//       {isTimeOnly ? format(parsedDate, 'HH:mm:ss') : format(parsedDate, 'dd-MM-yyyy HH:mm:ss')}
//     </div>
//   );
// }

// export function RecordTimeCell({
//   startDate,
//   endDate,
//   className,
//   isTimeOnly = false,
// }: {
//   startDate?: Date | string | null;
//   endDate?: Date | string | null;
//   className?: string;
//   isTimeOnly?: boolean;
// }) {
//   return (
//     <div
//       className={cn(
//         'flex flex-col gap-0.5 py-1 text-left text-xs font-mono tabular-nums',
//         className,
//       )}
//     >
//       <RecordTimeLine date={startDate} isTimeOnly={isTimeOnly} />
//       <RecordTimeLine date={endDate} isTimeOnly={isTimeOnly} />
//     </div>
//   );
// }
import { isValid, format } from 'date-fns';
import { cn } from '@/shared/lib';
import { EmptyDash } from '@/shared/ui';

interface RecordTimeLineProps {
  date?: Date | string | null;
  className?: string;
  isTimeOnly?: boolean;
}

export function RecordTimeLine({ date, className, isTimeOnly = false }: RecordTimeLineProps) {
  const parsedDate = date ? new Date(date) : null;
  const formatted =
    parsedDate && isValid(parsedDate)
      ? format(parsedDate, isTimeOnly ? 'HH:mm:ss' : 'dd-MM-yyyy HH:mm:ss')
      : null;

  return <div className={cn('flex items-center h-4', className)}>{formatted ?? <EmptyDash />}</div>;
}

interface RecordTimeCellProps {
  startDate?: Date | string | null;
  endDate?: Date | string | null;
  className?: string;
  isTimeOnly?: boolean;
}

export function RecordTimeCell({
  startDate,
  endDate,
  className,
  isTimeOnly = false,
}: RecordTimeCellProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-0.5 py-1 text-left text-xs font-mono tabular-nums',
        className,
      )}
    >
      <RecordTimeLine date={startDate} isTimeOnly={isTimeOnly} />
      <RecordTimeLine date={endDate} isTimeOnly={isTimeOnly} />
    </div>
  );
}

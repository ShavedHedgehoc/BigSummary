// import { TApplicationDocDetailRowItem } from '@repo/schemas';
// import { TableStatus } from '@/entities/history';

// interface RecordConveyorInfoCellProps {
//   item: TApplicationDocDetailRowItem;
//   variant?: 'mobile' | 'md';
// }

// export function RecordConveyorInfoCell({ item, variant = 'md' }: RecordConveyorInfoCellProps) {
//   if (variant === 'mobile') {
//     return (
//       <div className="flex flex-col gap-0.5 py-1 text-left text-xs text-muted-foreground">
//         <span>Конвейер: {item.conveyor}</span>
//         <span>План: {item.plan?.toLocaleString()}</span>
//         <span className="w-fit">
//           <TableStatus state={item.stateValue} stateDescription={item.state} />
//         </span>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col gap-0.5 py-1 text-left min-w-0 w-full text-[11px] text-muted-foreground">
//       <span>Конвейер: {item.conveyor}</span>
//       <span>Аппарат: {item.apparatus}</span>
//       <span>Емкость: {item.can}</span>
//       <span>План: {item.plan?.toLocaleString()}</span>
//     </div>
//   );
// }
import { TableStatus } from '@/entities/history';

interface RecordConveyorInfoItem {
  conveyor?: string | null;
  plan?: number | null;
  apparatus?: string | null;
  can?: string | null;
  stateValue?: string | null;
  state?: string | null;
}

interface RecordConveyorInfoCellProps {
  item: RecordConveyorInfoItem;
  variant?: 'mobile' | 'md';
}

export function RecordConveyorInfoCell({ item, variant = 'md' }: RecordConveyorInfoCellProps) {
  if (variant === 'mobile') {
    return (
      <div className="flex flex-col gap-0.5 py-1 text-left text-xs text-muted-foreground">
        <span>Конвейер: {item.conveyor ?? '—'}</span>
        <span>План: {item.plan?.toLocaleString() ?? '—'}</span>
        {item.stateValue !== undefined && item.state !== undefined && (
          <span className="w-fit">
            <TableStatus state={item.stateValue} stateDescription={item.state} />
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5 py-1 text-left min-w-0 w-full text-[11px] text-muted-foreground">
      <span>Конвейер: {item.conveyor ?? '—'}</span>
      {item.apparatus !== undefined && <span>Аппарат: {item.apparatus ?? '—'}</span>}
      {item.can !== undefined && <span>Емкость: {item.can ?? '—'}</span>}
      <span>План: {item.plan?.toLocaleString() ?? '—'}</span>
    </div>
  );
}

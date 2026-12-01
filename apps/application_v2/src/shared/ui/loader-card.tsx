import { Loader2 } from 'lucide-react';
import { Card } from '@/shared/ui';
import { cn } from '@/shared//lib';

interface ILoaderCardProps {
  message?: string;
}

export function LoaderCard({ message }: ILoaderCardProps) {
  return (
    <Card
      className={cn(
        'w-full h-full border-0 shadow-none relative',
        'flex flex-col items-center justify-center  gap-2',
        'text-sm text-muted-foreground ',
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin" />
      <p className="text-xl">{message || 'Загрузка данных...'}</p>
    </Card>
  );
}
// import { Loader2 } from 'lucide-react';
// import { Card } from '@/shared/ui';
// import { cn } from '@/shared/lib';

// interface ILoaderCardProps {
//   message?: string;
//   description?: string;
//   className?: string;
// }

// export function LoaderCard({
//   message = 'Загрузка данных...',
//   description,
//   className,
// }: ILoaderCardProps) {
//   return (
//     <Card
//       className={cn(
//         'relative flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-4 border-0 bg-card p-6 shadow-none',
//         className,
//       )}
//     >
//       {/* Ambient glow + layered spinner */}
//       <div className="relative flex items-center justify-center">
//         <div className="absolute h-14 w-14 rounded-full bg-primary/10 blur-md animate-pulse" />
//         <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/80 shadow-xs backdrop-blur-xs">
//           <Loader2 className="h-5 w-5 animate-spin text-primary" />
//         </div>
//       </div>

//       {/* Text block */}
//       <div className="flex flex-col items-center gap-1 text-center">
//         <p className="text-sm font-medium tracking-tight text-foreground/50">{message}</p>
//         {description && <p className="max-w-xs text-xs text-muted-foreground">{description}</p>}
//       </div>
//     </Card>
//   );
// }

import { TApplicationTraceProductivityListRowItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';

export const baseProductivityColumns: ColumnDef<TApplicationTraceProductivityListRowItem>[] = [
  /* Мобильные колонки, показываются либо они, либо форма */
  {
    accessorKey: 'mobile-author-state',
    meta: { grow: false, hideOnDesktop: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Сотрудник</div>,
    cell: ({ row }) => {
      const item = row.original;
      const startDateObj = item.startDate ? new Date(item.startDate) : null;
      const endDateObj = item.startDate ? new Date(item.startDate) : null;
      return (
        <div className="flex flex-col gap-0.5 py-1 text-left text-[11px] min-w-0 max-w-40">
          <div className="font-medium text-foreground flex items-center min-h-4">
            {row.original.authorName}
          </div>
          <div className="font-mono tabular-nums text-muted-foreground flex flex-col text-left min-h-4">
            <span>{startDateObj ? format(startDateObj, 'dd-MM-yyyy HH:mm:ss') : '-'}</span>
            <span>{endDateObj ? format(endDateObj, 'dd-MM-yyyy HH:mm:ss') : '-'}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'mobile-weighting-data',
    meta: { grow: false, hideOnDesktop: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Данные</div>,
    cell: ({ row }) => {
      const item = row.original;
      return (
        <div className="flex flex-col gap-0.5 py-1 pt-4.5 text-left text-[11px] min-w-0 max-w-40 justify-end">
          <div className="flex justify-between gap-2">
            <span className="text-muted-foreground">Строк:</span>
            <span className="font-mono tabular-nums font-medium">{item.totalRows}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted-foreground">Всего:</span>
            <span className="font-mono tabular-nums font-medium">
              {' '}
              {item.totalWeight.toLocaleString('ru-RU')}
            </span>
          </div>
        </div>
      );
    },
  },

  /* 
    Колонки для экранов меньше FullHD, показываются вместе с формой, пока есть место. 
    Если места нет и форма активна - заменяются на форму.
     header всегда text-xs text-muted-foreground
     cell text-[11px]
    */
  {
    id: 'md-author',
    meta: { grow: false, hideOnMobile: true, showBelowXL: true },
    header: () => <div className="text-xs text-muted-foreground text-left">Пользователь</div>,
    cell: ({ row }) => {
      const item = row.original;
      return (
        <div className="flex flex-col min-w-0 max-w-40 text-xs">
          <span className="font-medium leading-none  truncate block">{item.authorName}</span>
        </div>
      );
    },
  },

  {
    accessorKey: 'md-active-time',
    meta: { grow: false, hideOnMobile: true, showBelowXL: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Активность</div>,
    cell: ({ row }) => {
      const item = row.original;
      const startDateObj = item.startDate ? new Date(item.startDate) : null;
      const endDateObj = item.endDate ? new Date(item.endDate) : null;
      return (
        <div className="flex flex-col gap-0.5 py-1 text-left text-xs min-w-0 max-w-40">
          <div className="font-mono tabular-nums text-muted-foreground flex flex-col min-h-4">
            <span>{startDateObj ? format(startDateObj, 'dd-MM-yyyy HH:mm:ss') : '-'}</span>
            <span>{endDateObj ? format(endDateObj, 'dd-MM-yyyy HH:mm:ss') : '-'}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'md-data',
    meta: { grow: false, hideOnMobile: true, showBelowXL: true },
    header: () => <div className="text-left  text-xs text-muted-foreground">Данные</div>,
    cell: ({ row }) => {
      const item = row.original;
      return (
        <div className="flex flex-col gap-0.5 py-1 text-left text-xs min-w-0 max-w-40 ">
          <div className="flex justify-between gap-2">
            <span className="text-muted-foreground">Строк:</span>
            <span className="font-mono tabular-nums font-medium">{item.totalRows}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted-foreground">Всего:</span>
            <span className="font-mono tabular-nums font-medium">
              {item.totalWeight.toLocaleString('ru-RU')}
            </span>
          </div>
        </div>
      );
    },
  },

  /* Колонки для FullHD и больше. Показываются всегда вместе с формой 
  header всегда text-xs text-muted-foreground
  */

  {
    accessorKey: 'author',
    meta: { grow: true, hideOnMobile: true, hideBelowXL: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Сотрудник</div>,
    cell: ({ row }) => {
      return (
        <div className="text-left font-medium">
          <span className="text-left">{row.original.authorName}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'recordsCount',
    meta: { grow: false, hideOnMobile: true, hideBelowXL: true },
    header: () => <div className="text-right text-xs text-muted-foreground">Строк всего</div>,
    cell: ({ row }) => {
      return <div className="text-right font-mono">{row.original.totalRows}</div>;
    },
  },
  {
    accessorKey: 'weightingsTotal',
    meta: { grow: false, hideOnMobile: true, hideBelowXL: true },
    header: () => <div className="text-right text-xs text-muted-foreground">Взвешено всего</div>,
    cell: ({ row }) => {
      return (
        <div className="text-right font-mono">
          {row.original.totalWeight.toLocaleString('ru-RU')}
        </div>
      );
    },
  },
  {
    accessorKey: 'firstAttemptDate',
    meta: { grow: false, hideOnMobile: true, hideBelowXL: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Дата (начало)</div>,
    cell: ({ row }) => {
      const dateObj = row.original.startDate ? new Date(row.original.startDate) : null;
      if (!dateObj) return <div className="text-left">-</div>;
      return (
        <div className="text-left font-mono tabular-nums">{format(dateObj, 'dd-MM-yyyy')}</div>
      );
    },
  },
  {
    accessorKey: 'firstAttemptTime',
    meta: { grow: false, hideOnMobile: true, hideBelowXL: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Время (начало)</div>,
    cell: ({ row }) => {
      const dateObj = row.original.startDate ? new Date(row.original.startDate) : null;
      if (!dateObj) return <div className="text-left">-</div>;
      return <div className="text-left font-mono tabular-nums">{format(dateObj, 'HH:mm:ss')}</div>;
    },
  },
  {
    accessorKey: 'lastAttemptDate',
    meta: { grow: false, hideOnMobile: true, hideBelowXL: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Дата (конец)</div>,
    cell: ({ row }) => {
      const dateObj = row.original.endDate ? new Date(row.original.endDate) : null;
      if (!dateObj) return <div className="text-left">-</div>;
      return (
        <div className="text-left font-mono tabular-nums">{format(dateObj, 'dd-MM-yyyy')}</div>
      );
    },
  },
  {
    accessorKey: 'lastAttemptTime',
    meta: { grow: false, hideOnMobile: true, hideBelowXL: true },
    header: () => <div className="text-left text-xs text-muted-foreground">Время (конец)</div>,
    cell: ({ row }) => {
      const dateObj = row.original.endDate ? new Date(row.original.endDate) : null;
      if (!dateObj) return <div className="text-left">-</div>;
      return <div className="text-left font-mono tabular-nums">{format(dateObj, 'HH:mm:ss')}</div>;
    },
  },
];

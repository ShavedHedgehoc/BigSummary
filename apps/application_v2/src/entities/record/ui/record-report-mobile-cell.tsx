import { TApplicationDocReportRowItem } from '@repo/schemas';

export function ReportMobileProductCell({ item }: { item: TApplicationDocReportRowItem }) {
  return (
    <div className="flex flex-col gap-0.5 py-1 text-left text-[11px]">
      <span className="font-mono text-muted-foreground">{item.productCode}</span>
      <span className="font-medium text-foreground">{item.marking}</span>
      <span className="bg-muted py-0.5 rounded w-fit text-muted-foreground font-mono">
        {item.boil}
      </span>
      <span className="text-muted-foreground">Конвейер: {item.conveyor}</span>
      <span className="text-muted-foreground">План: {item.plan?.toLocaleString()}</span>
    </div>
  );
}

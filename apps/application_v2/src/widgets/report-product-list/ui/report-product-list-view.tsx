'use client';

import { DataTableSkeleton, DataTableNew, UniversalLayoutWithScroll } from '@/shared/ui';
import { PageHeader } from '@/widgets/page-header';
import { SidePanel } from '@/widgets/side-panel';

import { useReportProductList } from '../model/use-report-product-list';
import ReportProductListFilter from './filter';

export default function ReportProductListView() {
  const { isLoading, hasSelectedRow, data, columns, isMobile, selectedRow, clearSelected } =
    useReportProductList();

  return (
    <UniversalLayoutWithScroll
      hasSelection={hasSelectedRow}
      isLoading={isLoading}
      pageHeader={<PageHeader />}
      filters={<ReportProductListFilter />}
      table={<DataTableNew data={data?.rows ?? []} columns={columns} isLoading={isLoading} />}
      tableSkeleton={<DataTableSkeleton columns={isMobile ? 3 : 5} rows={isMobile ? 10 : 15} />}
      sidebarPanel={
        data && (
          <SidePanel
            mode="report_products"
            row={selectedRow ?? undefined}
            className="w-full m-0 @min-6xl/main:w-110 shrink-0 h-full max-w-2xl"
            onClose={clearSelected}
          />
        )
      }
    />
  );
}

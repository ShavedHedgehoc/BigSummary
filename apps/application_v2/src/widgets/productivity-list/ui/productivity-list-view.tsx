'use client';

import {
  DataTableSkeleton,
  PaginationSkeleton,
  TablePagination,
  DataTableNew,
  UniversalLayoutWithPaginationSelector,
} from '@/shared/ui';
import { PageHeader } from '@/widgets/page-header';
import { useProductivityList } from '../model/use-productivity-list';
import WeightingsProductivityListFilter from './filter';
import { SidePanel } from '@/widgets/side-panel';
import { PendingReportModal } from '@/features/download-productivity';

export default function ProductivityListView() {
  const {
    isLoading,
    paginationProps,
    productivityListData,
    columns,
    isMobile,
    params,
    hasSelectedRow,
    selectedRow,
    clearSelected,
  } = useProductivityList();

  const paginationElement = isLoading ? (
    <PaginationSkeleton />
  ) : (
    <TablePagination {...paginationProps} />
  );

  return (
    <div>
      <UniversalLayoutWithPaginationSelector
        hasSelection={hasSelectedRow}
        isLoading={isLoading}
        pageHeader={<PageHeader />}
        filters={<WeightingsProductivityListFilter />}
        pagination={paginationElement}
        table={
          <DataTableNew
            data={productivityListData?.rows ?? []}
            columns={columns}
            isLoading={isLoading}
          />
        }
        tableSkeleton={<DataTableSkeleton columns={isMobile ? 3 : 5} rows={params.limit} />}
        sidebarPanel={
          productivityListData && (
            <SidePanel
              mode="productivity"
              row={selectedRow ?? undefined}
              className="w-full m-0 @min-6xl/main:w-110 shrink-0 h-full max-w-2xl"
              onClose={clearSelected}
              clearSelected={clearSelected}
            />
          )
        }
      />
      <PendingReportModal />
    </div>
  );
}

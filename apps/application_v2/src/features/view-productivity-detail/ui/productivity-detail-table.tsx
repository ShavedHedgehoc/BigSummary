'use client';

import { useMemo } from 'react';
import { useIsMobile } from '@/shared/lib';
import { PaginationSkeleton, ScrollArea, TablePagination } from '@/shared/ui';
import { DataTableNew } from '@/shared/ui/table-layout/ui/data-table-new';
import { productivityDetailColumns } from './columns';
import { useProductivityDetail } from '../model/use-productivity-detail';

interface IProductivityDetailTableProps {
  onClose?: () => void;
}

export function ProductivityDetailTable({ onClose }: IProductivityDetailTableProps) {
  const { productivityDetailData, isLoading, paginationProps } = useProductivityDetail();
  const isMobile = useIsMobile();
  const columns = useMemo(() => {
    let base = productivityDetailColumns;
    if (isMobile) {
      base = productivityDetailColumns.filter((col) => !col.meta?.hideOnMobile);
    } else {
      base = productivityDetailColumns.filter((col) => !col.meta?.hideOnDesktop);
    }
    return base;
  }, [isMobile]);

  const paginationElement = isLoading ? (
    <PaginationSkeleton />
  ) : (
    <TablePagination {...paginationProps} />
  );

  return (
    <div className="h-full flex flex-col min-h-0 gap-4">
      {paginationElement}
      <ScrollArea className="h-full w-full min-h-0">
        <DataTableNew
          data={productivityDetailData?.rows ?? []}
          isLoading={isLoading}
          columns={columns}
          meta={{ onRowActionSuccess: onClose }}
          isCardTable={true}
        />
      </ScrollArea>
    </div>
  );
}

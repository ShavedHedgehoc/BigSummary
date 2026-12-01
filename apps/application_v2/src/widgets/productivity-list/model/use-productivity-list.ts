import { useMemo } from 'react';
import { useIsMobile } from '@/shared/lib';
import { productivityListColumns } from '../ui/columns';
import { ITablePaginationProps } from '@/shared/ui';
import {
  ProductivityListParams,
  useProductivityListSearchParams,
  useProductivityUiParams,
} from '@/entities/productivity';

export function useProductivityList() {
  const isMobile = useIsMobile();
  const { productivityListData, isLoading, plantData, params, setParams } =
    useProductivityListSearchParams();
  const {
    params: uiParams,
    setParams: setUiParams,
    clearSelectedAuthor,
    selectAuthor,
    hasSelectedAuthor,
  } = useProductivityUiParams();

  const targetId = uiParams.selectedAuthorId ?? null;

  const selectedRow =
    productivityListData?.rows && targetId !== null
      ? productivityListData.rows.find((row) => row.authorId === targetId)
      : undefined;

  const columns = useMemo(() => {
    return productivityListColumns.filter((col) =>
      isMobile ? !col.meta?.hideOnMobile : !col.meta?.hideOnDesktop,
    );
  }, [isMobile]);

  const paginationProps: ITablePaginationProps<ProductivityListParams> = {
    total: productivityListData?.total ?? 0,
    totalPages: productivityListData?.totalPages ?? 0,
    params: params,
    setParams: setParams,
    onClearSelection: clearSelectedAuthor,
  };

  return {
    params,
    setParams,
    uiParams,
    setUiParams,
    productivityListData,
    isLoading,
    plantData,
    columns,
    paginationProps,
    isMobile,
    hasSelectedRow: hasSelectedAuthor,
    selectedRow,
    selectAuthor,
    clearSelected: clearSelectedAuthor,
  };
}

import { BoilListParams, useBoilListSearchParams, useBoilUiParams } from '@/entities/boil';
import { useIsMobile } from '@/shared/lib';
import { useMemo } from 'react';
import { labBoilListColumns } from '../ui/columns';
import { ITablePaginationProps } from '@/shared/ui';

export function useLabBoilList() {
  const isMobile = useIsMobile();
  const { params, setParams, data, plantData, stateData, isLoading } =
    useBoilListSearchParams('lab');
  const {
    params: uiParams,
    setParams: setUiParams,
    clearSelectedBoil,
    hasSelectedBoil: hasSelectedRow,
  } = useBoilUiParams();

  const columns = useMemo(() => {
    const base = [...labBoilListColumns];
    return base.filter((col) => (isMobile ? !col.meta?.hideOnMobile : !col.meta?.hideOnDesktop));
  }, [isMobile]);

  const targetId = uiParams.selectedBoilId ? Number(uiParams.selectedBoilId) : null;
  const selectedRow =
    data?.rows && targetId ? data.rows.find((row) => row.id === targetId) : undefined;

  const paginationProps: ITablePaginationProps<BoilListParams> = {
    total: data?.total ?? 0,
    totalPages: data?.totalPages ?? 0,
    params: params,
    setParams: setParams,
    onClearSelection: clearSelectedBoil,
  };

  return {
    params,
    setParams,
    setUiParams,
    data,
    isLoading,
    plantData,
    stateData,
    columns,
    hasSelectedRow,
    selectedRow,
    clearSelected: clearSelectedBoil,
    isMobile,
    paginationProps,
  };
}

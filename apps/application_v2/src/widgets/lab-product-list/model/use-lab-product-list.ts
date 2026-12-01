import { useMemo } from 'react';
import { useIsMobile } from '@/shared/lib';
import { useRecordListSearchParams, useRecordUiParams } from '@/entities/record';
import { labProductListColumns } from '../ui/columns';

export function useLabProductList() {
  const isMobile = useIsMobile();
  const { data, plantData, stateData, isLoading, params, setParams } =
    useRecordListSearchParams('lab');
  const {
    params: uiParams,
    setParams: setUiParams,
    clearSelectedRecord,
    hasSelectedRecord: hasSelectedRow,
  } = useRecordUiParams();

  const columns = useMemo(() => {
    const base = [...labProductListColumns];
    return base.filter((col) => (isMobile ? !col.meta?.hideOnMobile : !col.meta?.hideOnDesktop));
  }, [isMobile]);

  const targetId = uiParams.selectedRecordId ? Number(uiParams.selectedRecordId) : null;
  const selectedRow =
    data?.rows && targetId ? data.rows.find((row) => row.id === targetId) : undefined;

  return {
    params,
    setParams,
    uiParams,
    setUiParams,
    data,
    isLoading,
    plantData,
    stateData,
    columns,
    hasSelectedRow,
    selectedRow,
    clearSelected: clearSelectedRecord,
    isMobile,
  };
}

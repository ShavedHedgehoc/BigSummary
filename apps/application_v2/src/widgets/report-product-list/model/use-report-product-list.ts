import { useMemo } from 'react';
import { useIsMobile } from '@/shared/lib';
import { useRecordReportListSearchParams, useRecordUiParams } from '@/entities/record';
import { reportProductListColumns } from '../ui/columns';

export function useReportProductList() {
  const isMobile = useIsMobile();
  const { data, isLoading, plantData, stateData, params, setParams } =
    useRecordReportListSearchParams();
  const {
    params: uiParams,
    setParams: setUiParams,
    clearSelectedRecord,
    hasSelectedRecord: hasSelectedRow,
  } = useRecordUiParams();

  const columns = useMemo(() => {
    return reportProductListColumns.filter((col) =>
      isMobile ? !col.meta?.hideOnMobile : !col.meta?.hideOnDesktop,
    );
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

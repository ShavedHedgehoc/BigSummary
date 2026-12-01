import { useIsMobile } from '@/shared/lib';
import { useRecordListSearchParams, useRecordUiParams } from '@/entities/record';

export function useDash() {
  const isMobile = useIsMobile();

  const { data, plantData, isLoading, params, setParams } = useRecordListSearchParams('dash');

  const {
    params: uiParams,
    setParams: setUiParams,
    clearSelectedRecord,
    hasSelectedRecord: hasSelectedRow,
  } = useRecordUiParams();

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
    hasSelectedRow,
    selectedRow,
    clearSelected: clearSelectedRecord,
    isMobile,
  };
}

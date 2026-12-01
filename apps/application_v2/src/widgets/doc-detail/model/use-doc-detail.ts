import { trpc } from '@/shared/api';
import { useIsMobile } from '@/shared/lib';
import { keepPreviousData } from '@tanstack/react-query';
import { useMemo } from 'react';

import { docDetailProductListColumns } from '../ui/columns';
import { useDocDetailSearchParams } from '@/entities/doc';
import { useRecordUiParams } from '@/entities/record';

export function useDocDetail(docId?: number) {
  const isMobile = useIsMobile();
  const { params, setParams } = useDocDetailSearchParams();
  const {
    params: uiParams,
    setParams: setUiParams,
    clearSelectedRecord,
    hasSelectedRecord: hasSelectedRow,
  } = useRecordUiParams();

  const queryArgs = useMemo(() => {
    if (!docId) return null;
    return { docId, ...params };
  }, [docId, params]);

  const { data, isLoading } = trpc.application.main.doc.getDetail.useQuery(queryArgs!, {
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
    enabled: !!queryArgs,
  });

  const { data: stateData } = trpc.application.main.historyType.getProductHistoryTypeList.useQuery(
    undefined,
    { staleTime: Infinity, gcTime: 1000 * 60 * 60 },
  );

  const columns = useMemo(() => {
    const base = [...docDetailProductListColumns];
    return base.filter((col) => (isMobile ? !col.meta?.hideOnMobile : !col.meta?.hideOnDesktop));
  }, [isMobile]);

  const targetId = uiParams.selectedRecordId ? Number(uiParams.selectedRecordId) : null;
  const selectedRow =
    data?.rows && targetId ? data.rows.find((row) => row.id === targetId) : undefined;

  return {
    isMobile,
    params,
    setParams,
    uiParams,
    setUiParams,
    isLoading,
    hasSelectedRow,
    data,
    stateData,
    columns,
    selectedRow,
    clearSelected: clearSelectedRecord,
  };
}

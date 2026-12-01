import { useTraceWeightingUiParams } from '@/entities/weighting';
import { trpc } from '@/shared/api';
import { keepPreviousData } from '@tanstack/react-query';

export function useWeightingDetail() {
  const { params: uiParams } = useTraceWeightingUiParams();

  const isSelected = uiParams.selectedBatchId !== null && uiParams.selectedProductId !== null;

  const {
    data: weightingDetailData,
    isLoading,
    isFetching,
  } = trpc.application.trace.weighting.getWeightingDetailList.useQuery(
    {
      batchId: Number(uiParams.selectedBatchId),
      productId: uiParams.selectedProductId!,
    },
    {
      enabled: isSelected,
      placeholderData: keepPreviousData,
    },
  );

  return {
    weightingDetailData,
    isLoading,
    isFetching,
  };
}

import { useProductivityListSearchParams, useProductivityUiParams } from '@/entities/productivity';
import { trpc } from '@/shared/api';
import { ITablePaginationProps } from '@/shared/ui';
import { keepPreviousData } from '@tanstack/react-query';

export function useProductivityDetail() {
  const { params } = useProductivityListSearchParams();
  const { params: uiParams, setParams: setUiParams } = useProductivityUiParams();

  const { data: productivityDetailData, isLoading } =
    trpc.application.trace.productivity.getProductivityDetailList.useQuery(
      {
        startDate: params.startDate,
        endDate: params.endDate,
        authorId: uiParams.selectedAuthorId!,
        page: uiParams.page,
        limit: uiParams.limit,
      },
      {
        enabled: uiParams.selectedAuthorId !== null,
        placeholderData: keepPreviousData,
      },
    );

  const paginationProps: ITablePaginationProps<typeof uiParams> = {
    total: productivityDetailData?.total ?? 0,
    totalPages: productivityDetailData?.totalPages ?? 0,
    params: uiParams,
    setParams: setUiParams,
  };

  return {
    productivityDetailData,
    isLoading,
    paginationProps,
  };
}

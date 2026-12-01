'use client';

import { useQueryStates } from 'nuqs';

import { trpc } from '@/shared/api';
import { keepPreviousData } from '@tanstack/react-query';
import { productivityListParamsSchema } from '../model';

export function useProductivityListSearchParams() {
  /* Справочники */
  const { data: plantData } = trpc.application.trace.plant.getAllPlants.useQuery(undefined, {
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
  });

  const [params, setParams] = useQueryStates(productivityListParamsSchema, {
    shallow: false,
    history: 'replace',
    clearOnDefault: true,
  });

  const { data: productivityListData, isLoading } =
    trpc.application.trace.productivity.getProductivityList.useQuery(params, {
      placeholderData: keepPreviousData,
      staleTime: 30 * 1000,
      refetchInterval: 30 * 1000,
    });
  return { plantData: plantData ?? [], productivityListData, isLoading, params, setParams };
}

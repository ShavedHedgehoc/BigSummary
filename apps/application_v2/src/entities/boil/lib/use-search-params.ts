'use client';

import { useQueryStates } from 'nuqs';
import { trpc } from '@/shared/api';
import { boilListParamsSchema } from '../model';
import { keepPreviousData } from '@tanstack/react-query';
import { THistoryStatus } from '@repo/schemas';
import { DB_HISTORY_STATUSES } from '@/shared/constants';
import { useMemo } from 'react';
import { useUserSettings } from '@/entities/user/index.client';

type TBoilSearchMode = 'lab' | 'technologist' | 'admin' | 'report';

const DEFAULT_STATES: Record<TBoilSearchMode, THistoryStatus[]> = {
  lab: [DB_HISTORY_STATUSES.BASE_CHECK],
  technologist: [],
  admin: [],
  report: [],
} as const;

function useBaseBoilSearchParams(mode: TBoilSearchMode) {
  const { defaultPlantId, hasDefaultPlant } = useUserSettings();

  const { data: stateData } = trpc.application.main.historyType.getBoilHistoryTypeList.useQuery(
    undefined,
    { staleTime: Infinity, gcTime: 1000 * 60 * 60 },
  );

  const { data: plantData } = trpc.application.main.plant.getPlantList.useQuery(undefined, {
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
  });

  const targetStatusValues = DEFAULT_STATES[mode];
  const defaultStatusIds = stateData
    ? stateData.filter((row) => targetStatusValues.includes(row.value)).map((row) => String(row.id))
    : undefined;

  const plantIdForReplace = useMemo(() => {
    if (hasDefaultPlant && defaultPlantId !== null) {
      return String(defaultPlantId);
    }
    if (plantData && plantData.length > 0) {
      return String(plantData[0].id);
    }
    return undefined;
  }, [hasDefaultPlant, defaultPlantId, plantData]);

  const dynamicSchema = useMemo(
    () => ({
      ...boilListParamsSchema,
      states: boilListParamsSchema.states.withDefault(defaultStatusIds ?? []),
      plants: boilListParamsSchema.plants.withDefault(plantIdForReplace ? [plantIdForReplace] : []),
    }),
    [defaultStatusIds, plantIdForReplace],
  );

  const [params, setParams] = useQueryStates(dynamicSchema, {
    shallow: true,
    history: 'replace',
  });

  const isQueryEnabled = defaultStatusIds !== undefined && plantIdForReplace !== undefined;

  return {
    params,
    setParams,
    stateData: stateData ?? [],
    plantData: plantData ?? [],
    isQueryEnabled,
  };
}

export function useBoilListSearchParams(mode: Exclude<TBoilSearchMode, 'report'>) {
  const { isQueryEnabled, ...base } = useBaseBoilSearchParams(mode);

  const { data, isLoading } = trpc.application.main.boil.getBoilList.useQuery(base.params, {
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
    enabled: isQueryEnabled,
  });

  return {
    ...base,
    data,
    isLoading: isLoading || !isQueryEnabled,
  };
}

export function useBoilReportSearchParams() {
  const { isQueryEnabled, ...base } = useBaseBoilSearchParams('report');

  const { data, isLoading } = trpc.application.main.boil.getBoilReportList.useQuery(base.params, {
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
    enabled: isQueryEnabled,
  });

  return {
    ...base,
    data,
    isLoading: isLoading || !isQueryEnabled,
  };
}

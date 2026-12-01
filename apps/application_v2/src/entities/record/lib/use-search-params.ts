// // 'use client';

// // import { useQueryStates } from 'nuqs';
// // import { trpc } from '@/shared/api';
// // import { keepPreviousData } from '@tanstack/react-query';
// // import { recordReportListParamsSchema, recordListParamsSchema } from '../model';
// // import { THistoryStatus } from '@repo/schemas';
// // import { DB_HISTORY_STATUSES } from '@/shared/constants';
// // import { useMemo } from 'react';
// // import { useUserSettings } from '@/entities/user/index.client';

// // type TRecordSearchMode = 'dash' | 'lab' | 'foreman';

// // const DEFAULT_STATES: Record<TRecordSearchMode, readonly THistoryStatus[]> = {
// //   dash: [] as readonly THistoryStatus[],
// //   lab: [DB_HISTORY_STATUSES.PRODUCT_CHECK],
// //   foreman: [DB_HISTORY_STATUSES.PRODUCT_PASS, DB_HISTORY_STATUSES.PRODUCT_IN_PROGRESS],
// // } as const;

// // export function useRecordListSearchParams(mode: TRecordSearchMode) {
// //   const { defaultPlantId, hasDefaultPlant } = useUserSettings();

// //   const { data: stateData } = trpc.application.main.historyType.getProductHistoryTypeList.useQuery(
// //     undefined,
// //     { staleTime: Infinity, gcTime: 1000 * 60 * 60 },
// //   );

// //   const { data: plantData } = trpc.application.main.plant.getPlantList.useQuery(undefined, {
// //     staleTime: Infinity,
// //     gcTime: 1000 * 60 * 60,
// //   });

// //   /* Значения по умолчанию */
// //   const targetStatusValues = DEFAULT_STATES[mode];
// //   const defaultStatusIds = stateData
// //     ? stateData.filter((row) => targetStatusValues.includes(row.value)).map((row) => String(row.id))
// //     : undefined;

// //   const plantIdForReplace = useMemo(() => {
// //     if (hasDefaultPlant && defaultPlantId !== null) {
// //       return String(defaultPlantId);
// //     }
// //     if (plantData && plantData.length > 0) {
// //       return String(plantData[0].id);
// //     }
// //     return undefined;
// //   }, [hasDefaultPlant, defaultPlantId, plantData]);

// //   const dynamicSchema = useMemo(() => {
// //     return {
// //       ...recordListParamsSchema,
// //       states: recordListParamsSchema.states.withDefault(defaultStatusIds ?? []),
// //       plants: recordListParamsSchema.plants.withDefault(
// //         plantIdForReplace ? [plantIdForReplace] : [],
// //       ),
// //     };
// //   }, [defaultStatusIds, plantIdForReplace]);

// //   /* Параметры */
// //   const [params, setParams] = useQueryStates(
// //     {
// //       ...dynamicSchema,
// //       states: recordListParamsSchema.states.withDefault(defaultStatusIds ?? []),
// //       plants: recordListParamsSchema.plants.withDefault(
// //         plantIdForReplace ? [plantIdForReplace] : [],
// //       ),
// //     },
// //     {
// //       shallow: true,
// //       history: 'replace',
// //     },
// //   );

// //   const queryParams = {
// //     ...params,
// //     states: params.states,
// //     plants: params.plants,
// //   };

// //   /* Основной запрос */
// //   const isQueryEnabled = defaultStatusIds !== undefined && plantIdForReplace !== undefined;
// //   const { data: recordListData, isLoading } = trpc.application.main.doc.getCurrentDoc.useQuery(
// //     queryParams,
// //     {
// //       placeholderData: keepPreviousData,
// //       staleTime: 30 * 1000,
// //       refetchInterval: 30 * 1000,
// //       enabled: isQueryEnabled,
// //     },
// //   );

// //   return {
// //     params: queryParams,
// //     setParams,
// //     data: recordListData,
// //     stateData: stateData ?? [],
// //     plantData: plantData ?? [],
// //     isLoading: isLoading || !isQueryEnabled,
// //   };
// // }

// // export function useDocReportSearchParams() {
// //   const { defaultPlantId, hasDefaultPlant } = useUserSettings();

// //   const { data: plantData } = trpc.application.main.plant.getPlantList.useQuery(undefined, {
// //     staleTime: Infinity,
// //     gcTime: 1000 * 60 * 60,
// //   });

// //   const defaultPlant = useMemo(() => {
// //     if (hasDefaultPlant && defaultPlantId !== null) {
// //       return String(defaultPlantId);
// //     }
// //     if (plantData && plantData.length > 0) {
// //       return String(plantData[0].id);
// //     }
// //     return undefined;
// //   }, [hasDefaultPlant, defaultPlantId, plantData]);

// //   const dynamicSchema = useMemo(
// //     () => ({
// //       ...recordReportListParamsSchema,
// //       plants: recordReportListParamsSchema.plants.withDefault(defaultPlant ? [defaultPlant] : []),
// //     }),
// //     [defaultPlant],
// //   );

// //   const [params, setParams] = useQueryStates(dynamicSchema, {
// //     shallow: true,
// //     history: 'replace',
// //     clearOnDefault: true,
// //   });

// //   const isQueryEnabled = params.plants.length > 0;

// //   const { data: docReportData, isLoading } = trpc.application.main.doc.getDocReport.useQuery(
// //     params,
// //     {
// //       placeholderData: keepPreviousData,
// //       staleTime: 30 * 1000,
// //       refetchInterval: 30 * 1000,
// //       enabled: isQueryEnabled,
// //     },
// //   );

// //   return {
// //     plantData: plantData ?? [],
// //     params,
// //     setParams,
// //     docReportData,
// //     isLoading: isLoading || !isQueryEnabled,
// //   };
// // }
// 'use client';

// import { useQueryStates } from 'nuqs';
// import { trpc } from '@/shared/api';
// import { keepPreviousData } from '@tanstack/react-query';
// import { recordReportListParamsSchema, recordListParamsSchema } from '../model';
// import { THistoryStatus } from '@repo/schemas';
// import { DB_HISTORY_STATUSES } from '@/shared/constants';
// import { useMemo } from 'react';
// import { useUserSettings } from '@/entities/user/index.client';

// type TRecordSearchMode = 'dash' | 'lab' | 'foreman' | 'report';

// const DEFAULT_STATES: Record<TRecordSearchMode, readonly THistoryStatus[]> = {
//   dash: [] as readonly THistoryStatus[],
//   lab: [DB_HISTORY_STATUSES.PRODUCT_CHECK],
//   foreman: [DB_HISTORY_STATUSES.PRODUCT_PASS, DB_HISTORY_STATUSES.PRODUCT_IN_PROGRESS],
//   report: [] as readonly THistoryStatus[],
// } as const;

// function useBaseRecordSearchParams(mode: TRecordSearchMode) {
//   const { defaultPlantId, hasDefaultPlant } = useUserSettings();

//   const { data: stateData } = trpc.application.main.historyType.getProductHistoryTypeList.useQuery(
//     undefined,
//     { staleTime: Infinity, gcTime: 1000 * 60 * 60 },
//   );

//   const { data: plantData } = trpc.application.main.plant.getPlantList.useQuery(undefined, {
//     staleTime: Infinity,
//     gcTime: 1000 * 60 * 60,
//   });

//   const targetStatusValues = DEFAULT_STATES[mode];
//   const defaultStatusIds = stateData
//     ? stateData.filter((row) => targetStatusValues.includes(row.value)).map((row) => String(row.id))
//     : undefined;

//   const plantIdForReplace = useMemo(() => {
//     if (hasDefaultPlant && defaultPlantId !== null) {
//       return String(defaultPlantId);
//     }
//     if (plantData && plantData.length > 0) {
//       return String(plantData[0].id);
//     }
//     return undefined;
//   }, [hasDefaultPlant, defaultPlantId, plantData]);

//   const isReportMode = mode === 'report';
//   const baseSchema = isReportMode ? recordReportListParamsSchema : recordListParamsSchema;

//   const dynamicSchema = useMemo(
//     () => ({
//       ...baseSchema,
//       states: baseSchema.states.withDefault(defaultStatusIds ?? []),
//       plants: baseSchema.plants.withDefault(plantIdForReplace ? [plantIdForReplace] : []),
//     }),
//     [baseSchema, defaultStatusIds, plantIdForReplace],
//   );

//   const [params, setParams] = useQueryStates(dynamicSchema, {
//     shallow: true,
//     history: 'replace',
//     ...(isReportMode && { clearOnDefault: true }),
//   });

//   const queryParams = {
//     ...params,
//     states: params.states,
//     plants: params.plants,
//   };

//   const isQueryEnabled = defaultStatusIds !== undefined && plantIdForReplace !== undefined;

//   return {
//     params: queryParams,
//     setParams,
//     stateData: stateData ?? [],
//     plantData: plantData ?? [],
//     isQueryEnabled,
//   };
// }

// export function useRecordListSearchParams(mode: Exclude<TRecordSearchMode, 'report'>) {
//   const { isQueryEnabled, ...base } = useBaseRecordSearchParams(mode);

//   const { data: recordListData, isLoading } = trpc.application.main.doc.getCurrentDoc.useQuery(
//     base.params,
//     {
//       placeholderData: keepPreviousData,
//       staleTime: 30 * 1000,
//       refetchInterval: 30 * 1000,
//       enabled: isQueryEnabled,
//     },
//   );

//   return {
//     ...base,
//     data: recordListData,
//     isLoading: isLoading || !isQueryEnabled,
//   };
// }

// export function useRecordReportListSearchParams() {
//   const { isQueryEnabled, ...base } = useBaseRecordSearchParams('report');

//   const { data, isLoading } = trpc.application.main.doc.getDocReport.useQuery(base.params, {
//     placeholderData: keepPreviousData,
//     staleTime: 30 * 1000,
//     refetchInterval: 30 * 1000,
//     enabled: isQueryEnabled,
//   });

//   return {
//     ...base,
//     data,
//     isLoading: isLoading || !isQueryEnabled,
//   };
// }
'use client';

import { useQueryStates } from 'nuqs';
import { trpc } from '@/shared/api';
import { keepPreviousData } from '@tanstack/react-query';
import { recordReportListParamsSchema, recordListParamsSchema } from '../model';
import { THistoryStatus } from '@repo/schemas';
import { DB_HISTORY_STATUSES } from '@/shared/constants';
import { useMemo } from 'react';
import { useUserSettings } from '@/entities/user/index.client';

type TRecordSearchMode = 'dash' | 'lab' | 'foreman' | 'report';

const DEFAULT_STATES: Record<TRecordSearchMode, readonly THistoryStatus[]> = {
  dash: [] as readonly THistoryStatus[],
  lab: [DB_HISTORY_STATUSES.PRODUCT_CHECK],
  foreman: [DB_HISTORY_STATUSES.PRODUCT_PASS, DB_HISTORY_STATUSES.PRODUCT_IN_PROGRESS],
  report: [] as readonly THistoryStatus[],
} as const;

function useRecordSearchDefaults(mode: TRecordSearchMode) {
  const { defaultPlantId, hasDefaultPlant } = useUserSettings();

  const { data: stateData } = trpc.application.main.historyType.getProductHistoryTypeList.useQuery(
    undefined,
    { staleTime: Infinity, gcTime: 1000 * 60 * 60 },
  );

  const { data: plantData } = trpc.application.main.plant.getPlantList.useQuery(undefined, {
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
  });

  const defaultStatusIds = useMemo(() => {
    if (!stateData) return undefined;
    const targetStatusValues = DEFAULT_STATES[mode];
    return stateData
      .filter((row) => targetStatusValues.includes(row.value))
      .map((row) => String(row.id));
  }, [stateData, mode]);

  const plantIdForReplace = useMemo(() => {
    if (hasDefaultPlant && defaultPlantId !== null) {
      return String(defaultPlantId);
    }
    if (plantData && plantData.length > 0) {
      return String(plantData[0].id);
    }
    return undefined;
  }, [hasDefaultPlant, defaultPlantId, plantData]);

  const isQueryEnabled = defaultStatusIds !== undefined && plantIdForReplace !== undefined;

  return {
    stateData: stateData ?? [],
    plantData: plantData ?? [],
    defaultStatusIds,
    plantIdForReplace,
    isQueryEnabled,
  };
}

export function useRecordListSearchParams(mode: Exclude<TRecordSearchMode, 'report'>) {
  const { stateData, plantData, defaultStatusIds, plantIdForReplace, isQueryEnabled } =
    useRecordSearchDefaults(mode);

  const dynamicSchema = useMemo(
    () => ({
      ...recordListParamsSchema,
      states: recordListParamsSchema.states.withDefault(defaultStatusIds ?? []),
      plants: recordListParamsSchema.plants.withDefault(
        plantIdForReplace ? [plantIdForReplace] : [],
      ),
    }),
    [defaultStatusIds, plantIdForReplace],
  );

  const [params, setParams] = useQueryStates(dynamicSchema, {
    shallow: true,
    history: 'replace',
  });

  const { data, isLoading } = trpc.application.main.doc.getCurrentDoc.useQuery(params, {
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
    enabled: isQueryEnabled,
  });

  return {
    params,
    setParams,
    data,
    stateData,
    plantData,
    isLoading: isLoading || !isQueryEnabled,
  };
}

export function useRecordReportListSearchParams() {
  const { stateData, plantData, defaultStatusIds, plantIdForReplace, isQueryEnabled } =
    useRecordSearchDefaults('report');

  const dynamicSchema = useMemo(
    () => ({
      ...recordReportListParamsSchema,
      states: recordReportListParamsSchema.states.withDefault(defaultStatusIds ?? []),
      plants: recordReportListParamsSchema.plants.withDefault(
        plantIdForReplace ? [plantIdForReplace] : [],
      ),
    }),
    [defaultStatusIds, plantIdForReplace],
  );

  const [params, setParams] = useQueryStates(dynamicSchema, {
    shallow: true,
    history: 'replace',
  });

  const { data, isLoading } = trpc.application.main.doc.getDocReport.useQuery(params, {
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
    enabled: isQueryEnabled,
  });

  return {
    params,
    setParams,
    data,
    stateData,
    plantData,
    isLoading: isLoading || !isQueryEnabled,
  };
}

'use client';

import { useQueryStates } from 'nuqs';
import { traceWeightingUiSchema } from '../model';

export const getWeightingRowKey = (batchId: string | number, productId: string | number) =>
  `${batchId}_${productId}`;

export function useTraceWeightingUiParams() {
  const [params, setParams] = useQueryStates(traceWeightingUiSchema, {
    shallow: true,
    history: 'replace',
  });

  const selectWeightingItem = (batchId: string | number, productId: string | number) =>
    setParams({
      selectedBatchId: String(batchId),
      selectedProductId: String(productId),
    });

  const clearSelectedWeightingItem = () =>
    setParams({
      selectedBatchId: '',
      selectedProductId: '',
    });

  const setPendingReport = (pending: boolean) =>
    setParams({
      pendingReport: pending,
    });

  const hasSelectedItem = params.selectedBatchId !== '' && params.selectedProductId !== '';
  const selectedRowKey = hasSelectedItem
    ? getWeightingRowKey(params.selectedBatchId, params.selectedProductId)
    : '';

  return {
    params,
    setParams,
    selectWeightingItem,
    clearSelectedWeightingItem,
    setPendingReport,
    hasSelectedItem,
    selectedRowKey,
  };
}

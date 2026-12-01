'use client';

import { useQueryStates } from 'nuqs';
import { canUiSchema } from '../model';

export function useCanUiParams() {
  const [params, setParams] = useQueryStates(canUiSchema, {
    shallow: true,
    history: 'replace',
  });

  const selectCan = (id: string | number) => setParams({ selectedCanId: String(id) });
  const clearSelectedCan = () => setParams({ selectedCanId: '' });

  return {
    params,
    setParams,
    selectCan,
    clearSelectedCan,
    hasSelectedCan: params.selectedCanId !== '',
  };
}

'use client';

import { useQueryStates } from 'nuqs';
import { boilUiSchema } from '../model';

export function useBoilUiParams() {
  const [params, setParams] = useQueryStates(boilUiSchema, {
    shallow: true,
    history: 'replace',
  });

  const selectBoil = (id: string | number) => setParams({ selectedBoilId: String(id) });
  const clearSelectedBoil = () => setParams({ selectedBoilId: '' });

  return {
    params,
    setParams,
    selectBoil,
    clearSelectedBoil,
    hasSelectedBoil: params.selectedBoilId !== '',
  };
}

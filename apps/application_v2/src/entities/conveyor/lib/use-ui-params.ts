'use client';

import { useQueryStates } from 'nuqs';
import { conveyorUiSchema } from '../model';

export function useConveyorUiParams() {
  const [params, setParams] = useQueryStates(conveyorUiSchema, {
    shallow: true,
    history: 'replace',
  });

  const selectConveyor = (id: string | number) => setParams({ selectedConveyorId: String(id) });
  const clearSelectedConveyor = () => setParams({ selectedConveyorId: '' });

  return {
    params,
    setParams,
    selectConveyor,
    clearSelectedConveyor,
    hasSelectedConveyor: params.selectedConveyorId !== '',
  };
}

import { useQueryStates } from 'nuqs';
import { recordUiSchema } from '../model';

export function useRecordUiParams() {
  const [params, setParams] = useQueryStates(recordUiSchema, {
    shallow: false,
    history: 'replace',
  });

  const selectRecord = (id: string | number) => setParams({ selectedRecordId: String(id) });
  const clearSelectedRecord = () => setParams({ selectedRecordId: '' });
  return {
    params,
    setParams,
    selectRecord,
    clearSelectedRecord,
    hasSelectedRecord: params.selectedRecordId !== '',
  };
}

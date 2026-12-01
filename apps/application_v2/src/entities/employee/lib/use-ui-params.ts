import { useQueryStates } from 'nuqs';
import { employeeUiSchema } from '../model';

export function useEmployeeUiParams() {
  const [params, setParams] = useQueryStates(employeeUiSchema, {
    shallow: true,
    history: 'replace',
  });

  const selectEmployee = (id: string | number) => setParams({ selectedEmployeeId: String(id) });
  const clearSelectedEmployee = () => setParams({ selectedEmployeeId: '' });

  return {
    params,
    setParams,
    selectEmployee,
    clearSelectedEmployee,
    hasSelectedEmployee: params.selectedEmployeeId !== '',
  };
}

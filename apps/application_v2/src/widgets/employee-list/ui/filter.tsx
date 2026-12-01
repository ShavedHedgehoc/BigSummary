import { throttle } from 'nuqs';
import { ComponentProps } from 'react';
import { useEmployeeList } from '../model/use-employee-list';
import { EmployeeListFilter } from '@/features/filter-employees';
import { useEmployeeUiParams } from '@/entities/employee';

export default function CommonEmployeeListFilter() {
  const { clearSelectedEmployee } = useEmployeeUiParams();
  const { params, setParams, occupationData } = useEmployeeList();

  type TFilterProps = ComponentProps<typeof EmployeeListFilter>;
  type TThrottleArgs = Parameters<TFilterProps['onFilterChangeThrottle']>[0];
  type TChangeArgs = Parameters<TFilterProps['onFilterChange']>[0];

  const onFilterChangeThrottle = (newFilters: TThrottleArgs) => {
    setParams(
      { ...newFilters, page: 1 },
      { shallow: false, throttleMs: 500, limitUrlUpdates: throttle(500) },
    );
    clearSelectedEmployee();
  };

  const onFilterChange = (newFilters: TChangeArgs) => {
    setParams({ ...newFilters, page: 1 }, { shallow: false });
    clearSelectedEmployee();
  };

  const resetParams = () => {
    setParams(
      {
        name: null,
        occupations: null,
        page: 1,
      },
      {
        shallow: true,
      },
    );
  };

  const handleReset = () => resetParams();
  const handleResetAll = () => {
    resetParams();
    clearSelectedEmployee();
  };

  return (
    <EmployeeListFilter
      occupationData={occupationData ?? []}
      name={params.name}
      selectedOccupations={params.occupations ?? []}
      onFilterChangeThrottle={onFilterChangeThrottle}
      onFilterChange={onFilterChange}
      handleReset={handleReset}
      handleResetAll={handleResetAll}
    />
  );
}

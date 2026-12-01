import { BoilListFilter } from '@/features/filter-boil-list';
import { throttle } from 'nuqs';
import { ComponentProps } from 'react';
import { useBoilReportSearchParams, useBoilUiParams } from '@/entities/boil';

export default function ReportBoilListFilter() {
  const { clearSelectedBoil } = useBoilUiParams();
  const { params, setParams, stateData, plantData } = useBoilReportSearchParams();

  type TFilterProps = ComponentProps<typeof BoilListFilter>;
  type TThrottleArgs = Parameters<TFilterProps['onFilterChangeThrottle']>[0];
  type TChangeArgs = Parameters<TFilterProps['onFilterChange']>[0];

  const onFilterChangeThrottle = (newFilters: TThrottleArgs) => {
    setParams(
      { ...newFilters, page: 1 },
      { shallow: false, throttleMs: 500, limitUrlUpdates: throttle(500) },
    );
    clearSelectedBoil();
  };

  const onFilterChange = (newFilters: TChangeArgs) => {
    setParams({ ...newFilters, page: 1 }, { shallow: false });
    clearSelectedBoil();
  };

  const resetParams = () => {
    setParams(
      {
        boil: null,
        baseCode: null,
        marking: null,
        states: [],
        plants: [],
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
    clearSelectedBoil();
  };

  return (
    <BoilListFilter
      plantData={plantData ?? []}
      stateData={stateData ?? []}
      baseCode={params.baseCode}
      boil={params.boil}
      marking={params.marking}
      selectedPlants={params.plants}
      selectedStates={params.states}
      onFilterChangeThrottle={onFilterChangeThrottle}
      onFilterChange={onFilterChange}
      handleReset={handleReset}
      handleResetAll={handleResetAll}
    />
  );
}

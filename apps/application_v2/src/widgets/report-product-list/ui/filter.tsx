import { throttle } from 'nuqs';
import { ComponentProps } from 'react';

import { ProductListFilter } from '@/features/filter-product-list';
import { useRecordReportListSearchParams } from '@/entities/record/lib/use-search-params';
import { useRecordUiParams } from '@/entities/record';

export default function ReportProductListFilter() {
  const { clearSelectedRecord } = useRecordUiParams();
  const { plantData, stateData, params, setParams } = useRecordReportListSearchParams();

  type TFilterProps = ComponentProps<typeof ProductListFilter>;
  type TThrottleArgs = Parameters<TFilterProps['onFilterChangeThrottle']>[0];
  type TChangeArgs = Parameters<TFilterProps['onFilterChange']>[0];

  const onDateChange = (val: Date | undefined) => {
    if (!val) {
      setParams({ docDate: null });
      clearSelectedRecord();
      return;
    }

    const normalizedDate = new Date(val);
    normalizedDate.setHours(12, 0, 0, 0);

    setParams({ docDate: normalizedDate });
    clearSelectedRecord();
  };

  const onFilterChangeThrottle = (newFilters: TThrottleArgs) => {
    setParams(
      { ...newFilters },
      { shallow: true, throttleMs: 500, limitUrlUpdates: throttle(500) },
    );

    clearSelectedRecord();
  };

  const onFilterChange = (newFilters: TChangeArgs) => {
    setParams({ ...newFilters }, { shallow: true });
    clearSelectedRecord();
  };

  const handleResetAll = () => {
    setParams(
      {
        boil: null,
        productCode: null,
        marking: null,
        conveyor: null,
        states: [],
        plants: params.plants,
      },
      {
        shallow: true,
      },
    );

    clearSelectedRecord();
  };

  return (
    <ProductListFilter
      showStatesAndConveyorFields={false}
      showDocDate={true}
      docDate={params.docDate}
      plantData={plantData ?? []}
      stateData={stateData ?? []}
      productCode={params.productCode}
      boil={params.boil}
      marking={params.marking}
      conveyor={params.conveyor}
      selectedPlants={params.plants}
      selectedStates={params.states}
      onDateChange={onDateChange}
      onFilterChangeThrottle={onFilterChangeThrottle}
      onFilterChange={onFilterChange}
      handleReset={handleResetAll}
      handleResetAll={handleResetAll}
    />
  );
}

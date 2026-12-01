import { throttle } from 'nuqs';
import { ComponentProps } from 'react';
import { ConveyorListFilter } from '@/features/filter-conveyor-list';
import { useConveyorList } from '../model/use-conveyor-list';
import { useConveyorUiParams } from '@/entities/conveyor';

export default function PlannerConveyorListFilter() {
  const { params, setParams } = useConveyorList();
  const { clearSelectedConveyor } = useConveyorUiParams();

  type TFilterProps = ComponentProps<typeof ConveyorListFilter>;
  type TThrottleArgs = Parameters<TFilterProps['onFilterChangeThrottle']>[0];
  type TChangeArgs = Parameters<TFilterProps['onFilterChange']>[0];

  const onFilterChangeThrottle = (newFilters: TThrottleArgs) => {
    setParams(
      { ...newFilters, page: 1 },
      { shallow: false, throttleMs: 500, limitUrlUpdates: throttle(500) },
    );
    clearSelectedConveyor();
  };

  const onFilterChange = (newFilters: TChangeArgs) => {
    setParams({ ...newFilters, page: 1 }, { shallow: false });
    clearSelectedConveyor();
  };

  const handleResetAll = () => {
    setParams(
      {
        value: null,
        barcodes: [],
        records: [],
      },
      {
        shallow: true,
      },
    );
    clearSelectedConveyor();
  };

  return (
    <ConveyorListFilter
      value={params.value}
      selectedBarcodes={params.barcodes}
      selectedRecords={params.records}
      onFilterChangeThrottle={onFilterChangeThrottle}
      onFilterChange={onFilterChange}
      handleResetAll={handleResetAll}
    />
  );
}

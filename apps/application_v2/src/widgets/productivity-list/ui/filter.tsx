import { DocListParams } from '@/entities/doc';
import { getMonthBounds } from '@/shared/lib';
import { ComponentProps } from 'react';
import { useProductivityList } from '../model/use-productivity-list';
import { ProductivityListFilter } from '@/features/filter-productivity';
import { throttle } from 'nuqs';
import { DownloadProductivityReportButton } from '@/features/download-productivity';

export default function WeightingsProductivityListFilter() {
  const { params, setParams, setUiParams, plantData } = useProductivityList();

  type TFilterProps = ComponentProps<typeof ProductivityListFilter>;
  type TThrottleArgs = Parameters<TFilterProps['onFilterChangeThrottle']>[0];
  type TChangeArgs = Parameters<TFilterProps['onFilterChange']>[0];

  const onDateChange = (type: 'start' | 'end', val: Date | undefined) => {
    if (!val) {
      setParams(
        { [type === 'start' ? 'startDate' : 'endDate']: null, page: 1 },
        { shallow: false },
      );
      setUiParams({ selectedAuthorId: null, page: null, limit: null });
      return;
    }
    const normalizedDate = new Date(val);
    normalizedDate.setHours(12, 0, 0, 0);
    const updates: Partial<DocListParams> = { page: 1 };

    if (type === 'start') {
      updates.startDate = normalizedDate;
      if (params.endDate && normalizedDate > params.endDate) {
        updates.endDate = normalizedDate;
      }
    } else {
      updates.endDate = normalizedDate;
      if (params.startDate && normalizedDate < params.startDate) {
        updates.startDate = normalizedDate;
      }
    }
    setParams(updates, { shallow: false });
    setUiParams({ selectedAuthorId: null, page: null, limit: null });
  };

  const onFilterChange = (newFilters: TChangeArgs) => {
    setParams({ ...newFilters, page: 1 }, { shallow: false });
    setUiParams({ selectedAuthorId: null, page: null, limit: null });
  };

  const onFilterChangeThrottle = (newFilters: TThrottleArgs) => {
    setParams(
      { ...newFilters, page: 1 },
      { shallow: false, throttleMs: 500, limitUrlUpdates: throttle(500) },
    );
    setUiParams({ selectedAuthorId: null, page: null, limit: null });
  };

  const currentBounds = getMonthBounds();
  const isDirty =
    params.startDate.toISOString() !== currentBounds.start.toISOString() ||
    params.endDate.toISOString() !== currentBounds.end.toISOString() ||
    (params.plants && params.plants.length > 0);

  const handleResetAll = () => {
    setParams(null);
  };

  return (
    <ProductivityListFilter
      plantData={plantData}
      authorName={params.authorName}
      startDate={params.startDate}
      endDate={params.endDate}
      selectedPlants={params.plants}
      isDirty={isDirty}
      onDateChange={onDateChange}
      handleResetAll={handleResetAll}
      onFilterChange={onFilterChange}
      onFilterChangeThrottle={onFilterChangeThrottle}
      actionButton={<DownloadProductivityReportButton />}
    />
  );
}

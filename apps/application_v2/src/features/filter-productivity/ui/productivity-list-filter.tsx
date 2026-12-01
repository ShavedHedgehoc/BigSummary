'use client';

import { useIsMobile } from '@/shared/lib';
import {
  Button,
  FilterDatePicker,
  FilterInput,
  FilterResetButton,
  FilterSelector,
  IListItem,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui';
import { TTracePlantListResponse } from '@repo/schemas';
import { Search, SlidersHorizontal, Trash } from 'lucide-react';
import { useId, useMemo, useState, useSyncExternalStore } from 'react';

interface TProductivityListFilterProps {
  authorName: string;
  plantData: TTracePlantListResponse;
  startDate: Date | undefined;
  endDate: Date | undefined;
  selectedPlants: string[] | undefined;
  isDirty: boolean;
  onDateChange: (type: 'start' | 'end', val: Date | undefined) => void;
  handleResetAll: () => void;
  onFilterChange: (newFilters: { plants?: string[] | null }) => void;
  onFilterChangeThrottle: (newFilters: { authorName?: string | null }) => void;
  actionButton?: React.ReactNode;
}

export function ProductivityListFilter({
  plantData = [],
  authorName,
  startDate,
  endDate,
  selectedPlants,
  isDirty,
  onDateChange,
  handleResetAll,
  onFilterChange,
  onFilterChangeThrottle,
  actionButton,
}: TProductivityListFilterProps) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  const plantSelectorId = useId();

  const isMounted = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  const plantListItems = useMemo<IListItem[]>(() => {
    const baseItems: IListItem[] = [{ value: 'All', description: 'Все площадки' }];

    if (Array.isArray(plantData)) {
      baseItems.push(
        ...plantData.map((plant) => ({
          value: String(plant.PlantAlias),
          description: plant.PlantName,
        })),
      );
    }

    return baseItems;
  }, [plantData]);

  const renderFilterFields = () => (
    <>
      <FilterDatePicker
        className="w-full"
        value={startDate}
        onChange={(val) => onDateChange('start', val)}
      />
      <FilterDatePicker
        className="w-full"
        value={endDate}
        onChange={(val) => onDateChange('end', val)}
      />
      <FilterSelector
        id={plantSelectorId}
        className="w-full"
        items={plantListItems}
        value={selectedPlants}
        onChange={(value) => onFilterChange({ plants: value })}
      />
      <FilterInput
        id={'authorName'}
        className="w-full"
        placeholder="Поиск по ФИО"
        value={authorName ?? ''}
        onChange={(value) => onFilterChangeThrottle({ authorName: value })}
      />
    </>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" className="w-full">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Фильтры {isDirty && <span className="ml-2 h-2 w-2 rounded-full bg-primary" />}
          </Button>
        </SheetTrigger>
        <SheetContent
          side="bottom"
          className="h-[90vh] overflow-y-auto"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            document.getElementById('filters-sheet-title')?.focus();
          }}
        >
          <SheetHeader>
            <SheetTitle>Фильтры</SheetTitle>
            <SheetDescription className="sr-only">Фильтрация переучетов</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-2 py-4">
            {renderFilterFields()}
            <div className="flex flex-col gap-4 mt-4">
              {actionButton}
              <FilterResetButton
                mobile
                isDirty={isDirty}
                onClick={handleResetAll}
                icon={<Trash className="h-4 w-4" />}
                label="Сброс"
                className="h-9 w-full"
              />
              <Button className="h-9 w-full text-xs" onClick={() => setOpen(false)}>
                <Search className="h-4 w-4 mr-2" /> Показать
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  if (!isMounted) return <div className="h-10" />;

  return (
    <div className="@container w-full">
      <div className="flex flex-row items-end gap-5 w-full max-w-none @max-6xl:gep-3 @max-6xl:flex-col @max-6xl:items-stretch">
        <div className="grid grid-cols-4 gap-3 w-full max-w-6xl items-end @max-6xl:grid-cols-3 @max-4xl:grid-cols-2">
          {renderFilterFields()}
        </div>
        <div className="flex items-center gap-2 shrink-0 @max-6xl:w-full">
          {actionButton}
          <FilterResetButton
            mobile={false}
            className="h-8 px-4 text-xs flex items-center justify-center border rounded-md whitespace-nowrap transition-all"
            onClick={handleResetAll}
            isDirty={isDirty}
            icon={<Trash className="h-3.5 w-3.5 mr-1.5 shrink-0" />}
            label="Сброс"
          />
        </div>
      </div>
    </div>
  );
}

function subscribeToNothing() {
  return () => {};
}

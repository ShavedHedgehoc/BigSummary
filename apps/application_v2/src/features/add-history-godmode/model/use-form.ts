import { zodResolver } from '@hookform/resolvers/zod';
import {
  TApplicationBoilItem,
  TApplicationDocDetailRowItem,
  TCreateHistoryInput,
} from '@repo/schemas';
import { useForm, useWatch } from 'react-hook-form';
import { addHistoryFormSchema, AddHistoryFormValues } from '../lib';
import { useDirectAddHistory } from './use-direct-add-history';
import { useAuth } from '@/entities/user/index.client';
import { trpc } from '@/shared/api';
import React from 'react';
import { ISelectorWithIconListItem } from '@/shared/ui';

type UseAddHistoryFormProps =
  | {
      mode: 'product';
      row?: TApplicationDocDetailRowItem;
      onSuccess: () => void;
    }
  | {
      mode: 'boil';
      row?: TApplicationBoilItem;
      onSuccess: () => void;
    };

const EMPTY_STATES: never[] = [];

export const useAddHistoryForm = (props: UseAddHistoryFormProps) => {
  const { mode, onSuccess } = props;
  const { user } = useAuth();

  const allHistoryTypesQuery = trpc.application.main.historyType.getAllHistoryTypeList.useQuery(
    undefined,
    {
      staleTime: 5 * 60 * 1000,
      enabled: mode === 'product',
    },
  );

  const boilHistoryTypesQuery = trpc.application.main.historyType.getBoilHistoryTypeList.useQuery(
    undefined,
    {
      staleTime: 5 * 60 * 1000,
      enabled: mode === 'boil',
    },
  );

  const statesData =
    mode === 'boil'
      ? (boilHistoryTypesQuery.data ?? EMPTY_STATES)
      : (allHistoryTypesQuery.data ?? EMPTY_STATES);
  const isStatesLoading =
    mode === 'boil' ? boilHistoryTypesQuery.isLoading : allHistoryTypesQuery.isLoading;

  const { directAddHistoryAsync: createHistoryAsync, isPending: createPending } =
    useDirectAddHistory();

  const form = useForm<AddHistoryFormValues>({
    resolver: zodResolver(addHistoryFormSchema),
    defaultValues: {
      state: undefined,
      note: undefined,
    },
  });

  const {
    control,
    reset,
    formState: { isSubmitting, isDirty },
  } = form;

  const stateValue = useWatch({ control, name: 'state' });
  const isPendingAction = isSubmitting || createPending;
  const submitDisable = isPendingAction || !isDirty || !stateValue;
  const resetDisable = !isDirty || isPendingAction;

  async function onSubmit(data: AddHistoryFormValues) {
    if (!props.row) return;

    const baseDto = {
      historyType: data.state,
      userId: user?.id ?? null,
      employeeId: null,
      note: 'Внесено с помощью Godmode',
      plant_id: null,
      history_note: data.note ?? null,
    };

    const dto: TCreateHistoryInput =
      props.mode === 'boil'
        ? {
            ...baseDto,
            record_id: null,
            boil_value: props.row.boilValue,
            base_code: props.row.baseCode ?? null,
            code: null,
          }
        : {
            ...baseDto,
            record_id: props.row.id,
            boil_value: props.row.boil,
            base_code: null,
            code: null,
          };

    try {
      await createHistoryAsync(dto);
      reset(data);
      onSuccess();
    } catch (error) {
      console.error('Ошибка сохранения:', error);
    }
  }

  const stateListItems = React.useMemo(() => {
    const baseItems: ISelectorWithIconListItem[] = [{ value: 'All', description: 'Не выбрано' }];

    if (Array.isArray(statesData)) {
      const parsedStatesData =
        props.mode === 'product' && !props.row?.waterBaseId
          ? statesData.filter((x) => !x.for_boil)
          : statesData;

      baseItems.push(
        ...parsedStatesData.map((state) => ({
          value: state.value,
          description: state.description,
        })),
      );
    }

    return baseItems;
  }, [statesData, props.mode, props.row]);

  return {
    form,
    onSubmit,
    submitDisable,
    resetDisable,
    isSubmitting: isPendingAction,
    states: stateListItems,
    isStatesLoading,
  };
};

import { useState } from 'react';
import { toast } from 'sonner';
import { makeXLSX } from '../lib/make-xlsx';
import { useTraceWeightingUiParams, useWeightingListSearchParams } from '@/entities/weighting';
import { useRoles } from '@/entities/user/index.client';
import { trpc } from '@/shared/api/trpc';

export function useReportButton() {
  const { params } = useWeightingListSearchParams();
  const { setPendingReport } = useTraceWeightingUiParams();
  const { isWeighter } = useRoles();
  const [isPending, setIsPending] = useState(false);
  const utils = trpc.useUtils();

  const handleMakeReportClick = async () => {
    const actionDisabled = !isWeighter || isPending;
    if (actionDisabled) return;

    setIsPending(true);
    setPendingReport(true);

    try {
      const data = await utils.application.trace.weighting.getWeightingList.fetch(params);

      if (data) {
        makeXLSX(data);
      }
    } catch (error) {
      console.error('Ошибка при генерации или скачивании отчета:', error);
      toast.error('Не удалось скачать отчет');
    } finally {
      setIsPending(false);
      setPendingReport(false);
    }
  };

  const actionDisabled = !isWeighter || isPending;

  return {
    handleMakeReportClick,
    actionDisabled,
  };
}

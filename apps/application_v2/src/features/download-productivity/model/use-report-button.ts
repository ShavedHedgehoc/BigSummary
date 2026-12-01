import { useState } from 'react';
import { toast } from 'sonner';
import { makeXLSX } from '../lib/make-xlsx';

import { useRoles } from '@/entities/user/index.client';
import { trpc } from '@/shared/api/trpc';
import { useProductivityListSearchParams, useProductivityUiParams } from '@/entities/productivity';

export function useReportButton() {
  const { params } = useProductivityListSearchParams();
  const { setPendingReport } = useProductivityUiParams();
  const { isWeighter } = useRoles();
  const [isPending, setIsPending] = useState(false);
  const utils = trpc.useUtils();

  const handleMakeReportClick = async () => {
    const actionDisabled = !isWeighter || isPending;
    if (actionDisabled) return;

    setIsPending(true);
    setPendingReport(true);

    try {
      const data = await utils.application.trace.productivity.getProductivityList.fetch({
        ...params,
        getAllRows: true,
      });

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

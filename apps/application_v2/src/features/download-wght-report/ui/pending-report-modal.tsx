'use client';

import { ModalLayout } from '@/shared/ui';
import { LoaderCard } from '@/shared/ui';
import { useModalState } from '@/shared/lib';
import { useTraceWeightingUiParams } from '@/entities/weighting';

export function PendingReportModal() {
  const { params, setParams } = useTraceWeightingUiParams();
  const { isOpen, onOpenChange } = useModalState(params, setParams, 'pendingReport');

  return (
    <ModalLayout
      title="Формирую отчет"
      description="Дождитесь окончания загрузки"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <LoaderCard message={'Формирую отчет'} />
    </ModalLayout>
  );
}

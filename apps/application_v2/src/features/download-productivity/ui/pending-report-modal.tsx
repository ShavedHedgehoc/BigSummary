'use client';

import { ModalLayout } from '@/shared/ui';
import { LoaderCard } from '@/shared/ui';
import { useModalState } from '@/shared/lib';
import { useProductivityUiParams } from '@/entities/productivity';

export function PendingReportModal() {
  const { params, setParams } = useProductivityUiParams();
  const { isOpen, onOpenChange } = useModalState(params, setParams, 'pendingReport');

  return (
    <ModalLayout
      title="Фрмирую отчет"
      description="Дождитесь окончания загрузки"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <LoaderCard message={'Формирую отчет'} />
    </ModalLayout>
  );
}

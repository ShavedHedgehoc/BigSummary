'use client';

import { FilterReportButton } from '@/shared/ui';
import { useReportButton } from '../model/use-report-button';

export function DownloadProductivityReportButton() {
  const { handleMakeReportClick, actionDisabled } = useReportButton();
  return <FilterReportButton onClick={handleMakeReportClick} disabled={actionDisabled} />;
}

'use client';

import { FilterReportButton } from '@/shared/ui';
import { makeXLSX } from '../lib/make-xlsx';
import { TApplicationTraceInventoryDetailResponse } from '@repo/schemas';

export function DownloadInventoryButton({
  data,
}: {
  data: TApplicationTraceInventoryDetailResponse | null;
}) {
  const handleMakeReportClick = () => {
    if (!data) return;
    makeXLSX(data);
  };

  const actionDisabled = !data || !data.rows || data.rows.length === 0;
  return <FilterReportButton onClick={handleMakeReportClick} disabled={actionDisabled} />;
}

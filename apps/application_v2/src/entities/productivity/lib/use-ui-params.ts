'use client';

import { useQueryStates } from 'nuqs';
import { productivityUiSchema } from '../model';

export function useProductivityUiParams() {
  const [params, setParams] = useQueryStates(productivityUiSchema, {
    shallow: true,
    history: 'replace',
    urlKeys: {
      page: 'detailPage',
      limit: 'detailLimit',
    },
  });

  const selectAuthor = (id: string | number | null) =>
    setParams({
      selectedAuthorId: id ? Number(id) : null,
      page: 1,
    });

  const clearSelectedAuthor = () =>
    setParams({
      selectedAuthorId: null,
      page: 1,
    });

  const setPendingReport = (pending: boolean) =>
    setParams({
      pendingReport: pending,
    });

  return {
    params,
    setParams,
    selectAuthor,
    clearSelectedAuthor,
    setPendingReport,
    hasSelectedAuthor: params.selectedAuthorId !== null,
  };
}

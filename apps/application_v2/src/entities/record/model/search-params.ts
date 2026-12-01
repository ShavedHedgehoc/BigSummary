import { baseRecordParamsSchema, getToday } from '@/shared/lib';
import type { TApplicationGetCurrentDocInput, TApplicationGetDocReportInput } from '@repo/schemas';
import {
  // createSearchParamsCache,
  parseAsString,
  parseAsArrayOf,
  parseAsIsoDate,
} from 'nuqs/server';

export const recordListParamsSchema = {
  ...baseRecordParamsSchema,
  plants: parseAsArrayOf(parseAsString),
} satisfies Record<keyof TApplicationGetCurrentDocInput, unknown>;

// export const recordListParamsCache = createSearchParamsCache(recordListParamsSchema);

const today = getToday();

export const recordReportListParamsSchema = {
  ...baseRecordParamsSchema,
  plants: parseAsArrayOf(parseAsString).withDefault([]),
  docDate: parseAsIsoDate.withDefault(
    new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())),
  ),
} satisfies Record<keyof TApplicationGetDocReportInput, unknown>;
// export const recordReportListParamsCache = createSearchParamsCache(recordReportListParamsSchema);

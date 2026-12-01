import { getMonthBounds } from '@/shared/lib';
import type { TApplicationTraceProductivityListInput } from '@repo/schemas';
import {
  type inferParserType,
  parseAsArrayOf,
  parseAsInteger,
  parseAsIsoDate,
  // createSearchParamsCache,
  parseAsString,
} from 'nuqs/server';

export const productivityListParamsSchema = {
  startDate: parseAsIsoDate.withDefault(getMonthBounds().start),
  endDate: parseAsIsoDate.withDefault(getMonthBounds().end),
  authorName: parseAsString.withDefault(''),
  plants: parseAsArrayOf(parseAsString).withDefault([]),
  limit: parseAsInteger.withDefault(10),
  page: parseAsInteger.withDefault(1),
} satisfies Record<keyof Omit<TApplicationTraceProductivityListInput, 'getAllRows'>, unknown>;

export type ProductivityListParams = inferParserType<typeof productivityListParamsSchema>;
// export const productivityListParamsCache = createSearchParamsCache(productivityListParamsSchema);

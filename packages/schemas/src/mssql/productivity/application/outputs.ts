import { z } from 'zod';

export const applicationTraceProductivityRowOutputSchema = z.object({
  authorId: z.number().int(),
  authorName: z.string(),
  totalRows: z.number().int(),
  totalWeight: z.number(),
  startDate: z.coerce.date().nullable(),
  endDate: z.coerce.date().nullable(),
});

export type TApplicationTraceProductivityListRowItem = z.infer<
  typeof applicationTraceProductivityRowOutputSchema
>;

export const applicationTraceProductivityListOutputSchema = z.object({
  rows: z.array(applicationTraceProductivityRowOutputSchema).nullable(),
  total: z.number().int(),
  totalPages: z.number().int(),
});

export type TApplicationTraceProductivityListResponse = z.infer<
  typeof applicationTraceProductivityListOutputSchema
>;

export const applicationTraceProductivityDetailListRowItemSchema = z.object({
  id: z.number().int(),
  date: z.coerce.date().nullable(),
  batchName: z.string(),
  productId: z.string(),
  productName: z.string().nullable(),
  lotName: z.string().nullable(),
  quantity: z.number(),
});

export type TApplicationTraceProductivityDetailListRowItem = z.infer<
  typeof applicationTraceProductivityDetailListRowItemSchema
>;

export const applicationTraceProductivityDetailListResponseSchema = z.object({
  rows: z.array(applicationTraceProductivityDetailListRowItemSchema),
  total: z.number().int(),
  totalPages: z.number().int(),
});

export type TApplicationTraceProductivityDetailListResponse = z.infer<
  typeof applicationTraceProductivityDetailListResponseSchema
>;

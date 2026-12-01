import { z } from 'zod';

export const applicationDeleteTraceWeightingOutputSchema = z.object({
  success: z.boolean(),
  id: z.number().int().positive(),
});

export type TApplicationDeleteTraceWeightingResponse = z.infer<
  typeof applicationDeleteTraceWeightingOutputSchema
>;

export const applicationTraceWeightingDetailItemSchema = z.object({
  weightingId: z.number().int(),
  batchId: z.number().int(),
  containerId: z.number().int(),
  productId: z.string(),
  productName: z.string().nullable(),
  lotName: z.string().nullable(),
  quantity: z.coerce.number(),
  authorName: z.string().nullable(),
  weightingDate: z.coerce.date(),
  containerRecordsCount: z.number().int(),
  loadingDate: z.coerce.date().nullable(),
});

export type TApplicationTraceWeightingDetailItem = z.infer<
  typeof applicationTraceWeightingDetailItemSchema
>;

// 2. Base row schema (used directly when getAllRows === true)
export const applicationTraceWeightingRowOutputSchema = z.object({
  batchId: z.number().int(),
  batchName: z.string(),
  plantName: z.string().nullable(),
  batchDate: z.coerce.date().nullable(),
  productId: z.string(),
  productName: z.string().nullable(),
  planQuantity: z.coerce.number(),
  factQuantity: z.coerce.number(),
  batchYear: z.number().int(),
  batchMonth: z.string(),
  batchNumber: z.number().int(),
});

export type TApplicationTraceWeightingListRowItem = z.infer<
  typeof applicationTraceWeightingRowOutputSchema
>;

export const applicationTraceWeightingListOutputSchema = z.object({
  rows: z.array(applicationTraceWeightingRowOutputSchema).nullable(),
  total: z.number().int(),
  totalPages: z.number().int(),
});

export type TApplicationTraceWeightingListResponse = z.infer<
  typeof applicationTraceWeightingListOutputSchema
>;

export const applicationTraceWeightingDetailListOutputSchema = z.object({
  rows: z.array(applicationTraceWeightingDetailItemSchema),
  total: z.number().int(),
});

export type TApplicationTraceWeightingDetailListResponse = z.infer<
  typeof applicationTraceWeightingDetailListOutputSchema
>;

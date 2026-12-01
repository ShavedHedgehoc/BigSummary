import { z } from 'zod';

export const applicationDeleteTraceWeightingInputSchema = z.object({
  id: z.number().int().positive(),
});

export type TApplicationDeleteTraceWeightingInput = z.infer<
  typeof applicationDeleteTraceWeightingInputSchema
>;

export const applicationTraceWeightingListInputSchema = z.object({
  batchName: z.string().default(''),
  productId: z.string().default(''),
  compare: z.boolean().default(true),
  batchDate: z.coerce.date().default(() => new Date()),
  plants: z.array(z.string()).nullish(),
  excludeProductIds: z.array(z.string()).nullish(),
});

// // Base inferred type (getAllRows: boolean)
export type TApplicationTraceWeightingListInput = z.infer<
  typeof applicationTraceWeightingListInputSchema
>;

// // Narrowed input types for TypeScript overloads
export type TApplicationTraceWeightingListAllRowsInput = Omit<
  TApplicationTraceWeightingListInput,
  'getAllRows'
> & {
  getAllRows: true;
};

export type TApplicationTraceWeightingListPaginatedInput = Omit<
  TApplicationTraceWeightingListInput,
  'getAllRows'
> & {
  getAllRows: false;
};

export const applicationTraceWeightingDetailListInputSchema = z.object({
  batchId: z.number().int(),
  productId: z.string(),
});

export type TApplicationTraceWeightingDetailListInput = z.infer<
  typeof applicationTraceWeightingDetailListInputSchema
>;

import { z } from 'zod';

export const applicationTraceProductivityListInputSchema = z.object({
  authorName: z.string().default(''),
  startDate: z.coerce.date().default(() => new Date()),
  endDate: z.coerce.date().default(() => new Date()),
  plants: z.array(z.string()).nullish(),
  limit: z.number().int().positive().default(10),
  page: z.number().int().nonnegative().default(1),
  getAllRows: z.boolean().optional(),
});

export type TApplicationTraceProductivityListInput = z.infer<
  typeof applicationTraceProductivityListInputSchema
>;

export const applicationTraceProductivityDetailListInputSchema = z.object({
  authorId: z.number().int(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  limit: z.number().int().positive().default(10),
  page: z.number().int().positive().default(1),
  // getAllRows: z.boolean().optional(),
});

export type TApplicationTraceProductivityDetailListInput = z.infer<
  typeof applicationTraceProductivityDetailListInputSchema
>;

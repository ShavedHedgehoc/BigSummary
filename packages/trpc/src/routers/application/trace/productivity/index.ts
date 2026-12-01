import {
  applicationTraceProductivityDetailListInputSchema,
  applicationTraceProductivityDetailListResponseSchema,
  applicationTraceProductivityListInputSchema,
  applicationTraceProductivityListOutputSchema,
} from '@repo/schemas';
import { publicProcedure, router } from '../../../../trpc';

export const applicationTraceProductivityRouter = router({
  getProductivityList: publicProcedure
    .input(applicationTraceProductivityListInputSchema)
    .output(applicationTraceProductivityListOutputSchema.nullable())
    .query(async ({ ctx, input }) => {
      return ctx.applicationTraceProductivityService.getProductivityList(input);
    }),
  getProductivityDetailList: publicProcedure
    .input(applicationTraceProductivityDetailListInputSchema)
    .output(applicationTraceProductivityDetailListResponseSchema.nullable())
    .query(async ({ ctx, input }) => {
      return ctx.applicationTraceProductivityService.getProductivityDetailList(input);
    }),
});

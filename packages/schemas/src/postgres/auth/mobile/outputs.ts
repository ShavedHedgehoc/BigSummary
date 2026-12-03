import { z } from 'zod';
import { userSchema } from '../common';

export const mobileLoginTrpcResponseSchema = z.object({
  user: userSchema,
  accessToken: z.string(),
  refreshToken: z.string(),
});

export type TMobileLoginTrpcResponse = z.infer<typeof mobileLoginTrpcResponseSchema>;

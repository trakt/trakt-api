import { z } from 'zod';

export const webhookTestResultSchema = z.object({
  delivered: z.boolean(),
  status_code: z.number().nullable(),
  duration_ms: z.number(),
  failure: z
    .enum(['timeout', 'status', 'network', 'url', 'too_large'])
    .nullable(),
});

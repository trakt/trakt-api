import { z } from 'zod';

export const webhookEventTypeSchema = z.object({
  name: z.string(),
  description: z.string(),
  example: z.unknown(),
});

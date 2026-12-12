import type { z } from 'zod';
import type { webhookSchema } from './webhookSchema.ts';

export type Webhook = z.infer<typeof webhookSchema>;

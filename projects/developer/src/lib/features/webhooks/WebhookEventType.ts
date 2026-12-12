import type { z } from 'zod';
import type { webhookEventTypeSchema } from './webhookEventTypeSchema.ts';

export type WebhookEventType = z.infer<typeof webhookEventTypeSchema>;

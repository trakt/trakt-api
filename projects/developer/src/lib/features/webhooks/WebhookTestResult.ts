import type { z } from 'zod';
import type { webhookTestResultSchema } from './webhookTestResultSchema.ts';

export type WebhookTestResult = z.infer<typeof webhookTestResultSchema>;

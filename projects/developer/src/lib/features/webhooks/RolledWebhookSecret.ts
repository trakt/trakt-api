import type { z } from 'zod';
import type { rolledWebhookSecretSchema } from './rolledWebhookSecretSchema.ts';

export type RolledWebhookSecret = z.infer<typeof rolledWebhookSecretSchema>;

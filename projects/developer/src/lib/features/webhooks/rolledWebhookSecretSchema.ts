import { z } from 'zod';

export const rolledWebhookSecretSchema = z.object({
  secret: z.string(),
  previous_secret_expires_at: z.string(),
});

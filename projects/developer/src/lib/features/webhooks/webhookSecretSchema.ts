import { z } from 'zod';

export const webhookSecretSchema = z.object({ secret: z.string() });

import { z } from 'zod';

export const webhookSchema = z.object({
  url: z.string(),
  status: z.enum([
    'unverified',
    'active',
    'paused',
    'disabled',
    'disabled_by_admin',
  ]),
  event_types: z.array(z.string()),
  failing_since: z.string().nullable(),
  disables_at: z.string().nullable(),
  verification: z
    .object({
      ok: z.boolean(),
      failure: z
        .enum(['timeout', 'status', 'body', 'network', 'url'])
        .nullable(),
      status_code: z.number().nullable(),
    })
    .nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

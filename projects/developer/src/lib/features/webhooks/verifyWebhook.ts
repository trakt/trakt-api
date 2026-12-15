import { accountRequest } from '$lib/api/accountRequest.ts';
import type { Webhook } from './Webhook.ts';
import { webhookPath } from './webhookPath.ts';
import { webhookSchema } from './webhookSchema.ts';

export async function verifyWebhook({
  slot,
  appId,
  request = accountRequest,
}: {
  slot: number;
  appId: number;
  request?: typeof accountRequest;
}): Promise<Webhook> {
  const response = await request({
    slot,
    path: webhookPath(appId, '/verify'),
    init: { method: 'POST' },
  });
  const parsed = webhookSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error('The verification result could not be read.');
  }

  return parsed.data;
}

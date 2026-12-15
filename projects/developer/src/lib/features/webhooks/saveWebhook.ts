import { accountRequest } from '$lib/api/accountRequest.ts';
import type { Webhook } from './Webhook.ts';
import type { WebhookInput } from './WebhookInput.ts';
import { webhookPath } from './webhookPath.ts';
import { webhookSchema } from './webhookSchema.ts';

export async function saveWebhook({
  slot,
  appId,
  input,
  request = accountRequest,
}: {
  slot: number;
  appId: number;
  input: WebhookInput;
  request?: typeof accountRequest;
}): Promise<Webhook> {
  const response = await request({
    slot,
    path: webhookPath(appId),
    init: { method: 'PUT', body: JSON.stringify(input) },
  });
  const parsed = webhookSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error('Your webhook was saved but its status could not be read.');
  }

  return parsed.data;
}

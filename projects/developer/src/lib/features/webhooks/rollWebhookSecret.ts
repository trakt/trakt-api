import { accountRequest } from '$lib/api/accountRequest.ts';
import type { RolledWebhookSecret } from './RolledWebhookSecret.ts';
import { rolledWebhookSecretSchema } from './rolledWebhookSecretSchema.ts';
import { webhookPath } from './webhookPath.ts';

export async function rollWebhookSecret({
  slot,
  appId,
  request = accountRequest,
}: {
  slot: number;
  appId: number;
  request?: typeof accountRequest;
}): Promise<RolledWebhookSecret> {
  const response = await request({
    slot,
    path: webhookPath(appId, '/secret'),
    init: { method: 'POST' },
  });
  const parsed = rolledWebhookSecretSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error(
      'The secret was rolled but the new value could not be read.',
    );
  }

  return parsed.data;
}

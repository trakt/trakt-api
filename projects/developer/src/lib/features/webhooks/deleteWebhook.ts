import { accountRequest } from '$lib/api/accountRequest.ts';
import { webhookPath } from './webhookPath.ts';

export async function deleteWebhook({
  slot,
  appId,
  request = accountRequest,
}: {
  slot: number;
  appId: number;
  request?: typeof accountRequest;
}): Promise<void> {
  await request({
    slot,
    path: webhookPath(appId),
    init: { method: 'DELETE' },
  });
}

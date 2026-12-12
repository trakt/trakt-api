import { accountRequest } from '$lib/api/accountRequest.ts';
import { webhookPath } from './webhookPath.ts';

export async function deleteWebhook(
  slot: number,
  appId: number,
): Promise<void> {
  await accountRequest({
    slot,
    path: webhookPath(appId),
    init: { method: 'DELETE' },
  });
}

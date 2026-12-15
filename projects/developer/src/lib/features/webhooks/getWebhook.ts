import { AccountRequestError } from '$lib/api/AccountRequestError.ts';
import { accountRequest } from '$lib/api/accountRequest.ts';
import type { Webhook } from './Webhook.ts';
import { webhookPath } from './webhookPath.ts';
import { webhookSchema } from './webhookSchema.ts';

export async function getWebhook({
  slot,
  appId,
  request = accountRequest,
}: {
  slot: number;
  appId: number;
  request?: typeof accountRequest;
}): Promise<Webhook | null> {
  const response = await request({
    slot,
    path: webhookPath(appId),
  }).catch((cause: unknown) => {
    if (
      cause instanceof AccountRequestError &&
      cause.code === 'webhook_not_found'
    ) {
      return null;
    }

    throw cause;
  });
  if (!response) return null;

  const parsed = webhookSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error('Your webhook could not be read. Please try again.');
  }

  return parsed.data;
}

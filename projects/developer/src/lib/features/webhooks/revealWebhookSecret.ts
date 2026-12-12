import { accountRequest } from '$lib/api/accountRequest.ts';
import { webhookPath } from './webhookPath.ts';
import { webhookSecretSchema } from './webhookSecretSchema.ts';

export async function revealWebhookSecret(
  slot: number,
  appId: number,
): Promise<string> {
  const response = await accountRequest({
    slot,
    path: webhookPath(appId, '/secret'),
  });
  const parsed = webhookSecretSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error('The signing secret could not be read. Please try again.');
  }

  return parsed.data.secret;
}

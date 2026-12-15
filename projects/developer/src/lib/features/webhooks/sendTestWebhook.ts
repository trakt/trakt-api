import { accountRequest } from '$lib/api/accountRequest.ts';
import type { WebhookTestResult } from './WebhookTestResult.ts';
import { webhookPath } from './webhookPath.ts';
import { webhookTestResultSchema } from './webhookTestResultSchema.ts';

export async function sendTestWebhook({
  slot,
  appId,
  eventType,
  request = accountRequest,
}: {
  slot: number;
  appId: number;
  eventType: string;
  request?: typeof accountRequest;
}): Promise<WebhookTestResult> {
  const response = await request({
    slot,
    path: webhookPath(appId, '/test'),
    init: { method: 'POST', body: JSON.stringify({ event_type: eventType }) },
  });
  const parsed = webhookTestResultSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error('The test result could not be read. Please try again.');
  }

  return parsed.data;
}

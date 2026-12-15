import { accountRequest } from '$lib/api/accountRequest.ts';
import type { WebhookEventType } from './WebhookEventType.ts';
import { webhookEventTypeSchema } from './webhookEventTypeSchema.ts';

export async function listWebhookEventTypes(
  slot: number,
  request: typeof accountRequest = accountRequest,
): Promise<WebhookEventType[]> {
  const response = await request({
    slot,
    path: '/v3/webhooks/event-types',
  });
  const parsed = webhookEventTypeSchema
    .array()
    .safeParse(await response.json());
  if (!parsed.success) {
    throw new Error('The event types could not be read. Please try again.');
  }

  return parsed.data;
}

import { formatDate } from '$lib/features/apps/formatDate.ts';
import type { Webhook } from './Webhook.ts';

export function webhookFailingNotice(
  webhook: Pick<Webhook, 'failing_since' | 'disables_at'>,
): string | null {
  if (!webhook.failing_since) return null;

  const since = `Failing since ${formatDate(webhook.failing_since)}`;
  if (!webhook.disables_at) return `${since}.`;

  return `${since}, will be turned off on ${formatDate(webhook.disables_at)}.`;
}

import type { Webhook } from './Webhook.ts';

const HINTS: Record<Webhook['status'], string> = {
  unverified:
    'No events are sent until your URL passes the ownership check below.',
  active: 'Events for the selected types are sent to your URL.',
  paused: 'No events are sent until you resume the webhook.',
  disabled:
    'Deliveries kept failing, so the webhook was turned off. Re-enable it once your server answers again.',
  disabled_by_admin: 'Trakt turned this webhook off. It cannot be re-enabled.',
};

export function webhookStatusHint(status: Webhook['status']): string {
  return HINTS[status];
}

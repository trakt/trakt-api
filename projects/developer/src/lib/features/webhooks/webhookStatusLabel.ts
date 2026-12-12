import type { Webhook } from './Webhook.ts';

const LABELS: Record<Webhook['status'], string> = {
  unverified: 'Unverified',
  active: 'Active',
  paused: 'Paused',
  disabled: 'Turned off',
  disabled_by_admin: 'Turned off by Trakt',
};

export function webhookStatusLabel(status: Webhook['status']): string {
  return LABELS[status];
}

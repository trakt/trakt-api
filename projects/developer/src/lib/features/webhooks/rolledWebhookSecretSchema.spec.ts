import { describe, expect, it } from 'vitest';
import { rolledWebhookSecretSchema } from './rolledWebhookSecretSchema.ts';

describe('rolledWebhookSecretSchema', () => {
  it('accepts a secret with the expiry of the previous one', () => {
    expect(
      rolledWebhookSecretSchema.safeParse({
        secret: 's',
        previous_secret_expires_at: '2026-12-13T10:00:00.000Z',
      }).success,
    ).toBe(true);
  });

  it('requires the previous secret expiry', () => {
    expect(rolledWebhookSecretSchema.safeParse({ secret: 's' }).success).toBe(
      false,
    );
  });
});

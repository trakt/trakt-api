import { describe, expect, it } from 'vitest';
import { webhookSecretSchema } from './webhookSecretSchema.ts';

describe('webhookSecretSchema', () => {
  it('accepts a revealed secret', () => {
    expect(webhookSecretSchema.safeParse({ secret: 's' }).success).toBe(true);
  });

  it('rejects a secret that is not a string', () => {
    expect(webhookSecretSchema.safeParse({ secret: 1 }).success).toBe(false);
  });
});

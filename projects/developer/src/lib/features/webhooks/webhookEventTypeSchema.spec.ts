import { describe, expect, it } from 'vitest';
import { webhookEventTypeSchema } from './webhookEventTypeSchema.ts';

describe('webhookEventTypeSchema', () => {
  it('reads the name and the description', () => {
    expect(
      webhookEventTypeSchema.parse({ name: 'a', description: 'b', extra: 1 }),
    ).toEqual({ name: 'a', description: 'b' });
  });

  it('rejects an entry without a description', () => {
    expect(webhookEventTypeSchema.safeParse({ name: 'a' }).success).toBe(false);
  });
});

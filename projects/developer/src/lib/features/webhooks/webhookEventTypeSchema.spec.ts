import { describe, expect, it } from 'vitest';
import { webhookEventTypeSchema } from './webhookEventTypeSchema.ts';

describe('webhookEventTypeSchema', () => {
  it('accepts any example payload', () => {
    expect(
      webhookEventTypeSchema.safeParse({
        name: 'a',
        description: 'b',
        example: [1, { c: null }],
      }).success,
    ).toBe(true);
  });

  it('rejects an entry without a description', () => {
    expect(webhookEventTypeSchema.safeParse({ name: 'a' }).success).toBe(false);
  });
});

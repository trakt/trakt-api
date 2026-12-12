import { describe, expect, it } from 'vitest';
import { webhookTestResultSchema } from './webhookTestResultSchema.ts';

describe('webhookTestResultSchema', () => {
  it('accepts a delivered result', () => {
    expect(
      webhookTestResultSchema.safeParse({
        delivered: true,
        status_code: 200,
        duration_ms: 40,
        failure: null,
      }).success,
    ).toBe(true);
  });

  it.each(['timeout', 'status', 'network', 'url', 'too_large'])(
    'accepts the %s failure',
    (failure) => {
      expect(
        webhookTestResultSchema.safeParse({
          delivered: false,
          status_code: null,
          duration_ms: 40,
          failure,
        }).success,
      ).toBe(true);
    },
  );

  it('rejects an unknown failure', () => {
    expect(
      webhookTestResultSchema.safeParse({
        delivered: false,
        status_code: null,
        duration_ms: 40,
        failure: 'body',
      }).success,
    ).toBe(false);
  });
});

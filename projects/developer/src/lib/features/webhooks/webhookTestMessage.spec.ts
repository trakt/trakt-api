import { describe, expect, it } from 'vitest';
import type { WebhookTestResult } from './WebhookTestResult.ts';
import { webhookTestMessage } from './webhookTestMessage.ts';

const result = (overrides: Partial<WebhookTestResult>): WebhookTestResult => ({
  delivered: false,
  status_code: null,
  duration_ms: 120,
  failure: null,
  ...overrides,
});

describe('webhookTestMessage', () => {
  it('reports status code and duration on success', () => {
    const message = webhookTestMessage(
      result({ delivered: true, status_code: 200 }),
    );
    expect(message).toContain('200');
    expect(message).toContain('120 ms');
  });

  it('reports a timeout', () => {
    expect(webhookTestMessage(result({ failure: 'timeout' }))).toContain(
      '3 seconds',
    );
  });

  it('reports the status code of a failing answer', () => {
    expect(
      webhookTestMessage(result({ failure: 'status', status_code: 500 })),
    ).toContain('500');
  });

  it('reports a network failure', () => {
    expect(webhookTestMessage(result({ failure: 'network' }))).toContain(
      'reach',
    );
  });

  it('reports a rejected URL', () => {
    expect(webhookTestMessage(result({ failure: 'url' }))).toContain('URL');
  });

  it('reports an oversized delivery', () => {
    expect(webhookTestMessage(result({ failure: 'too_large' }))).toContain(
      'too large',
    );
  });

  it('still says not delivered without a reason', () => {
    expect(webhookTestMessage(result({}))).toBe('Not delivered.');
  });
});

import { describe, expect, it } from 'vitest';
import type { WebhookVerification } from './WebhookVerification.ts';
import { webhookVerificationMessage } from './webhookVerificationMessage.ts';

const failed = (
  failure: WebhookVerification['failure'],
  status_code: number | null = null,
): WebhookVerification => ({ ok: false, failure, status_code });

describe('webhookVerificationMessage', () => {
  it('confirms a passed check', () => {
    expect(
      webhookVerificationMessage({ ok: true, failure: null, status_code: 200 }),
    ).toContain('answered');
  });

  it('names the 3 second limit on a timeout', () => {
    expect(webhookVerificationMessage(failed('timeout'))).toContain(
      '3 seconds',
    );
  });

  it('includes the status code a wrong status answered with', () => {
    expect(webhookVerificationMessage(failed('status', 503))).toContain('503');
  });

  it('still explains a wrong status without a code', () => {
    expect(webhookVerificationMessage(failed('status'))).toContain('200');
  });

  it('explains a wrong body', () => {
    expect(webhookVerificationMessage(failed('body', 200))).toContain(
      'challenge',
    );
  });

  it('explains a network failure', () => {
    expect(webhookVerificationMessage(failed('network'))).toContain('reach');
  });

  it('explains a rejected URL', () => {
    expect(webhookVerificationMessage(failed('url'))).toContain('https');
  });

  it('falls back to a generic message without a reason', () => {
    expect(webhookVerificationMessage(failed(null))).toContain('failed');
  });
});

import { describe, expect, it } from 'vitest';
import { webhookSchema } from './webhookSchema.ts';

const base = {
  url: 'https://example.com/hook',
  status: 'active',
  event_types: [],
  failing_since: null,
  disables_at: null,
  verification: null,
  created_at: '2026-12-01T10:00:00.000Z',
  updated_at: '2026-12-01T10:00:00.000Z',
};

describe('webhookSchema', () => {
  it.each(['unverified', 'active', 'paused', 'disabled', 'disabled_by_admin'])(
    'accepts the %s status',
    (status) => {
      expect(webhookSchema.safeParse({ ...base, status }).success).toBe(true);
    },
  );

  it('rejects an unknown status', () => {
    expect(webhookSchema.safeParse({ ...base, status: 'broken' }).success).toBe(
      false,
    );
  });

  it('accepts a failed verification and a failing streak', () => {
    const parsed = webhookSchema.safeParse({
      ...base,
      failing_since: '2026-12-02T10:00:00.000Z',
      disables_at: '2026-12-05T10:00:00.000Z',
      verification: { ok: false, failure: 'body', status_code: 200 },
    });

    expect(parsed.success).toBe(true);
  });

  it('rejects an unknown verification failure', () => {
    expect(
      webhookSchema.safeParse({
        ...base,
        verification: { ok: false, failure: 'other', status_code: null },
      }).success,
    ).toBe(false);
  });

  it('rejects a missing url', () => {
    const { url: _url, ...withoutUrl } = base;

    expect(webhookSchema.safeParse(withoutUrl).success).toBe(false);
  });
});

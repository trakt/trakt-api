import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { verifyWebhook } from './verifyWebhook.ts';
vi.mock('$lib/auth/accessToken.ts', () => ({ accessToken: vi.fn() }));
vi.mock('$env/static/public', () => ({
  PUBLIC_TRAKT_CLIENT_ID: 'test-client',
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const webhook = {
  url: 'https://example.com/hook',
  status: 'active',
  event_types: ['scrobble.stop'],
  failing_since: null,
  disables_at: null,
  verification: { ok: true, failure: null, status_code: 200 },
  created_at: '2026-12-01T10:00:00.000Z',
  updated_at: '2026-12-01T10:00:00.000Z',
};

describe('verifyWebhook', () => {
  it('posts to the verify route and returns the webhook', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const fetcher = vi.fn().mockResolvedValue(Response.json(webhook));
    vi.stubGlobal('fetch', fetcher);

    await expect(verifyWebhook(3, 42)).resolves.toEqual(webhook);
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe(
      'https://api.trakt.tv/v3/users/me/applications/42/webhook/verify',
    );
    expect(call[1].method).toBe('POST');
    expect(call[1].body).toBeUndefined();
  });

  it('keeps a failed verification readable', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const failed = {
      ...webhook,
      status: 'unverified',
      verification: { ok: false, failure: 'status', status_code: 502 },
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(failed)));

    await expect(verifyWebhook(3, 42)).resolves.toMatchObject({
      verification: { ok: false, failure: 'status', status_code: 502 },
    });
  });

  it('rejects an unreadable answer', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({})));

    await expect(verifyWebhook(3, 42)).rejects.toThrow('could not be read');
  });
});

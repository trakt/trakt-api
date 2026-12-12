import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { getWebhook } from './getWebhook.ts';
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

describe('getWebhook', () => {
  it('reads the webhook of the selected app and account', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const fetcher = vi.fn().mockResolvedValue(Response.json(webhook));
    vi.stubGlobal('fetch', fetcher);

    await expect(getWebhook(2, 42)).resolves.toEqual(webhook);
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe(
      'https://api.trakt.tv/v3/users/me/applications/42/webhook',
    );
    expect(call[1].method).toBeUndefined();
    expect(accessToken).toHaveBeenCalledWith(2);
  });

  it('returns null when no webhook is set up yet', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ error: 'webhook_not_found' }, { status: 404 }),
        ),
    );

    await expect(getWebhook(2, 42)).resolves.toBeNull();
  });

  it('still fails when the app itself is missing', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ error: 'application_not_found' }, { status: 404 }),
        ),
    );

    await expect(getWebhook(2, 42)).rejects.toThrow('no longer available');
  });

  it('rejects a malformed webhook', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json({ url: 'https://example.com' })),
    );

    await expect(getWebhook(2, 42)).rejects.toThrow('could not be read');
  });

  it('never sends an anonymous request', async () => {
    vi.mocked(accessToken).mockResolvedValue(null);
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);

    await expect(getWebhook(2, 42)).rejects.toThrow('Sign in');
    expect(fetcher).not.toHaveBeenCalled();
  });
});

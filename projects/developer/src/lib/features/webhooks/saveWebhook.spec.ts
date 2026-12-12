import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { saveWebhook } from './saveWebhook.ts';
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

describe('saveWebhook', () => {
  it('puts the url, event types and paused flag as JSON', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const fetcher = vi.fn().mockResolvedValue(Response.json(webhook));
    vi.stubGlobal('fetch', fetcher);
    const input = {
      url: 'https://example.com/hook',
      event_types: ['scrobble.stop'],
      paused: true,
    };

    await expect(saveWebhook({ slot: 3, appId: 42, input })).resolves.toEqual(
      webhook,
    );
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe(
      'https://api.trakt.tv/v3/users/me/applications/42/webhook',
    );
    expect(call[1].method).toBe('PUT');
    expect(JSON.parse(call[1].body)).toEqual(input);
    expect(call[1].headers.get('content-type')).toBe('application/json');
    expect(accessToken).toHaveBeenCalledWith(3);
  });

  it('surfaces the English copy for a rejected URL', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ error: 'webhook_url_invalid' }, { status: 422 }),
        ),
    );

    await expect(
      saveWebhook({
        slot: 3,
        appId: 42,
        input: { url: 'http://x', event_types: [] },
      }),
    ).rejects.toThrow('public https URL');
  });

  it('rejects an unreadable answer', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({})));

    await expect(
      saveWebhook({
        slot: 3,
        appId: 42,
        input: { url: 'https://example.com', event_types: [] },
      }),
    ).rejects.toThrow('could not be read');
  });
});

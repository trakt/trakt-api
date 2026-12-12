import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { sendTestWebhook } from './sendTestWebhook.ts';
vi.mock('$lib/auth/accessToken.ts', () => ({ accessToken: vi.fn() }));
vi.mock('$env/static/public', () => ({
  PUBLIC_TRAKT_CLIENT_ID: 'test-client',
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('sendTestWebhook', () => {
  it('posts the chosen event type and returns the result', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const result = {
      delivered: true,
      status_code: 200,
      duration_ms: 87,
      failure: null,
    };
    const fetcher = vi.fn().mockResolvedValue(Response.json(result));
    vi.stubGlobal('fetch', fetcher);

    await expect(
      sendTestWebhook({ slot: 3, appId: 42, eventType: 'scrobble.stop' }),
    ).resolves.toEqual(result);
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe(
      'https://api.trakt.tv/v3/users/me/applications/42/webhook/test',
    );
    expect(call[1].method).toBe('POST');
    expect(JSON.parse(call[1].body)).toEqual({ event_type: 'scrobble.stop' });
  });

  it('returns a failed delivery as a result, not an error', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const result = {
      delivered: false,
      status_code: null,
      duration_ms: 3000,
      failure: 'timeout',
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(result)));

    await expect(
      sendTestWebhook({ slot: 3, appId: 42, eventType: 'scrobble.stop' }),
    ).resolves.toEqual(result);
  });

  it('asks to verify first when the URL is unverified', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ error: 'webhook_unverified' }, { status: 409 }),
        ),
    );

    await expect(
      sendTestWebhook({ slot: 3, appId: 42, eventType: 'scrobble.stop' }),
    ).rejects.toThrow('Verify the webhook URL');
  });

  it('rejects an unreadable answer', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({})));

    await expect(
      sendTestWebhook({ slot: 3, appId: 42, eventType: 'scrobble.stop' }),
    ).rejects.toThrow('could not be read');
  });
});

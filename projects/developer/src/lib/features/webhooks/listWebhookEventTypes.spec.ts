import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { listWebhookEventTypes } from './listWebhookEventTypes.ts';
vi.mock('$lib/auth/accessToken.ts', () => ({ accessToken: vi.fn() }));
vi.mock('$env/static/public', () => ({
  PUBLIC_TRAKT_CLIENT_ID: 'test-client',
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('listWebhookEventTypes', () => {
  it('reads the catalog with any example payload', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const catalog = [
      {
        name: 'scrobble.stop',
        description: 'A user finished watching.',
        example: { id: 1, nested: { ok: true } },
      },
    ];
    const fetcher = vi.fn().mockResolvedValue(Response.json(catalog));
    vi.stubGlobal('fetch', fetcher);

    await expect(listWebhookEventTypes(3)).resolves.toEqual(catalog);
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe('https://api.trakt.tv/v3/webhooks/event-types');
    expect(accessToken).toHaveBeenCalledWith(3);
  });

  it('rejects an entry without a name', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json([{ description: 'x' }])),
    );

    await expect(listWebhookEventTypes(3)).rejects.toThrow('could not be read');
  });
});

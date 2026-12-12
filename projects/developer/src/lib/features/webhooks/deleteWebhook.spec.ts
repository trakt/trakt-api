import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { deleteWebhook } from './deleteWebhook.ts';
vi.mock('$lib/auth/accessToken.ts', () => ({ accessToken: vi.fn() }));
vi.mock('$env/static/public', () => ({
  PUBLIC_TRAKT_CLIENT_ID: 'test-client',
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('deleteWebhook', () => {
  it('deletes the webhook of the selected app', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const fetcher = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal('fetch', fetcher);

    await deleteWebhook(3, 42);
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe(
      'https://api.trakt.tv/v3/users/me/applications/42/webhook',
    );
    expect(call[1].method).toBe('DELETE');
    expect(accessToken).toHaveBeenCalledWith(3);
  });

  it('fails with the server message', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ error: 'webhooks_unavailable' }, { status: 403 }),
        ),
    );

    await expect(deleteWebhook(3, 42)).rejects.toThrow('not available');
  });
});

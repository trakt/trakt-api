import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { revealWebhookSecret } from './revealWebhookSecret.ts';
vi.mock('$lib/auth/accessToken.ts', () => ({ accessToken: vi.fn() }));
vi.mock('$env/static/public', () => ({
  PUBLIC_TRAKT_CLIENT_ID: 'test-client',
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('revealWebhookSecret', () => {
  it('reads the secret of the selected app', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const fetcher = vi
      .fn()
      .mockResolvedValue(Response.json({ secret: 'whsec_test' }));
    vi.stubGlobal('fetch', fetcher);

    await expect(revealWebhookSecret(3, 42)).resolves.toBe('whsec_test');
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe(
      'https://api.trakt.tv/v3/users/me/applications/42/webhook/secret',
    );
    expect(call[1].method).toBeUndefined();
  });

  it('tells a manager that only the owner can do this', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ error: 'owner_only' }, { status: 403 }),
        ),
    );

    await expect(revealWebhookSecret(3, 42)).rejects.toThrow(
      'Only the app owner',
    );
  });

  it('rejects an unreadable answer', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({})));

    await expect(revealWebhookSecret(3, 42)).rejects.toThrow(
      'could not be read',
    );
  });
});

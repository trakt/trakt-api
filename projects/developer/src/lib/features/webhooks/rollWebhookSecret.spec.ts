import { afterEach, describe, expect, it, vi } from 'vitest';
import { accessToken } from '$lib/auth/accessToken.ts';
import { rollWebhookSecret } from './rollWebhookSecret.ts';
vi.mock('$lib/auth/accessToken.ts', () => ({ accessToken: vi.fn() }));
vi.mock('$env/static/public', () => ({
  PUBLIC_TRAKT_CLIENT_ID: 'test-client',
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('rollWebhookSecret', () => {
  it('posts to the secret route and returns the new secret and expiry', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    const rolled = {
      secret: 'whsec_new',
      previous_secret_expires_at: '2026-12-13T10:00:00.000Z',
    };
    const fetcher = vi.fn().mockResolvedValue(Response.json(rolled));
    vi.stubGlobal('fetch', fetcher);

    await expect(rollWebhookSecret(3, 42)).resolves.toEqual(rolled);
    const call = fetcher.mock.calls.at(0);
    if (!call) throw new Error('fetch was not called');
    expect(call[0]).toBe(
      'https://api.trakt.tv/v3/users/me/applications/42/webhook/secret',
    );
    expect(call[1].method).toBe('POST');
  });

  it('rejects an answer without an expiry', async () => {
    vi.mocked(accessToken).mockResolvedValue('test-token');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json({ secret: 'whsec_new' })),
    );

    await expect(rollWebhookSecret(3, 42)).rejects.toThrow('could not be read');
  });
});

import { describe, expect, it, vi } from 'vitest';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { rollWebhookSecret } from './rollWebhookSecret.ts';

describe('rollWebhookSecret', () => {
  it('posts to the secret route and returns the new secret and expiry', async () => {
    const rolled = {
      secret: 'whsec_new',
      previous_secret_expires_at: '2026-12-13T10:00:00.000Z',
    };
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(rolled));

    await expect(
      rollWebhookSecret({ slot: 3, appId: 42, request }),
    ).resolves.toEqual(rolled);
    expect(request).toHaveBeenCalledWith({
      slot: 3,
      path: '/v3/users/me/applications/42/webhook/secret',
      init: { method: 'POST' },
    });
  });

  it('rejects an answer without an expiry', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json({ secret: 'whsec_new' }));

    await expect(
      rollWebhookSecret({ slot: 3, appId: 42, request }),
    ).rejects.toThrow('could not be read');
  });

  it('lets an error from the request through unchanged', async () => {
    const failure = new Error('owner only');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(
      rollWebhookSecret({ slot: 3, appId: 42, request }),
    ).rejects.toBe(failure);
  });
});

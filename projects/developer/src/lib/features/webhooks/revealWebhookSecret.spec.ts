import { describe, expect, it, vi } from 'vitest';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { revealWebhookSecret } from './revealWebhookSecret.ts';

describe('revealWebhookSecret', () => {
  it('reads the secret of the selected app', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json({ secret: 'whsec_test' }));

    await expect(
      revealWebhookSecret({ slot: 3, appId: 42, request }),
    ).resolves.toBe('whsec_test');
    expect(request).toHaveBeenCalledWith({
      slot: 3,
      path: '/v3/users/me/applications/42/webhook/secret',
    });
  });

  it('lets an error from the request through unchanged', async () => {
    const failure = new Error('owner only');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(
      revealWebhookSecret({ slot: 3, appId: 42, request }),
    ).rejects.toBe(failure);
  });

  it('rejects an unreadable answer', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json({}));

    await expect(
      revealWebhookSecret({ slot: 3, appId: 42, request }),
    ).rejects.toThrow('could not be read');
  });
});

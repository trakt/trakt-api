import { describe, expect, it, vi } from 'vitest';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { deleteWebhook } from './deleteWebhook.ts';

describe('deleteWebhook', () => {
  it('deletes the webhook of the selected app', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(new Response(null, { status: 204 }));

    await deleteWebhook({ slot: 3, appId: 42, request });

    expect(request).toHaveBeenCalledWith({
      slot: 3,
      path: '/v3/users/me/applications/42/webhook',
      init: { method: 'DELETE' },
    });
  });

  it('lets an error from the request through unchanged', async () => {
    const failure = new Error('not available');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(deleteWebhook({ slot: 3, appId: 42, request })).rejects.toBe(
      failure,
    );
  });
});

import { describe, expect, it, vi } from 'vitest';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { listWebhookEventTypes } from './listWebhookEventTypes.ts';

describe('listWebhookEventTypes', () => {
  it('reads the catalog with any example payload', async () => {
    const catalog = [
      {
        name: 'scrobble.stop',
        description: 'A user finished watching.',
        example: { id: 1, nested: { ok: true } },
      },
    ];
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(catalog));

    await expect(listWebhookEventTypes(3, request)).resolves.toEqual(catalog);
    expect(request).toHaveBeenCalledWith({
      slot: 3,
      path: '/v3/webhooks/event-types',
    });
  });

  it('rejects an entry without a name', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json([{ description: 'x' }]));

    await expect(listWebhookEventTypes(3, request)).rejects.toThrow(
      'could not be read',
    );
  });

  it('lets an error from the request through unchanged', async () => {
    const failure = new Error('offline');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(listWebhookEventTypes(3, request)).rejects.toBe(failure);
  });
});

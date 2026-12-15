import { describe, expect, it, vi } from 'vitest';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { verifyWebhook } from './verifyWebhook.ts';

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

describe('verifyWebhook', () => {
  it('posts to the verify route and returns the webhook', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(webhook));

    await expect(
      verifyWebhook({ slot: 3, appId: 42, request }),
    ).resolves.toEqual(webhook);
    expect(request).toHaveBeenCalledWith({
      slot: 3,
      path: '/v3/users/me/applications/42/webhook/verify',
      init: { method: 'POST' },
    });
  });

  it('keeps a failed verification readable', async () => {
    const failed = {
      ...webhook,
      status: 'unverified',
      verification: { ok: false, failure: 'status', status_code: 502 },
    };
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(failed));

    await expect(
      verifyWebhook({ slot: 3, appId: 42, request }),
    ).resolves.toMatchObject({
      verification: { ok: false, failure: 'status', status_code: 502 },
    });
  });

  it('rejects an unreadable answer', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json({}));

    await expect(
      verifyWebhook({ slot: 3, appId: 42, request }),
    ).rejects.toThrow('could not be read');
  });

  it('lets an error from the request through unchanged', async () => {
    const failure = new Error('offline');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(verifyWebhook({ slot: 3, appId: 42, request })).rejects.toBe(
      failure,
    );
  });
});

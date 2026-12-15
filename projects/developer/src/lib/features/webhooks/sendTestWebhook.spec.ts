import { describe, expect, it, vi } from 'vitest';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { sendTestWebhook } from './sendTestWebhook.ts';

describe('sendTestWebhook', () => {
  it('posts the chosen event type and returns the result', async () => {
    const result = {
      delivered: true,
      status_code: 200,
      duration_ms: 87,
      failure: null,
    };
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(result));

    await expect(
      sendTestWebhook({
        slot: 3,
        appId: 42,
        eventType: 'scrobble.stop',
        request,
      }),
    ).resolves.toEqual(result);
    expect(request).toHaveBeenCalledWith({
      slot: 3,
      path: '/v3/users/me/applications/42/webhook/test',
      init: {
        method: 'POST',
        body: JSON.stringify({ event_type: 'scrobble.stop' }),
      },
    });
  });

  it('returns a failed delivery as a result, not an error', async () => {
    const result = {
      delivered: false,
      status_code: null,
      duration_ms: 3000,
      failure: 'timeout',
    };
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(result));

    await expect(
      sendTestWebhook({
        slot: 3,
        appId: 42,
        eventType: 'scrobble.stop',
        request,
      }),
    ).resolves.toEqual(result);
  });

  it('lets an error from the request through unchanged', async () => {
    const failure = new Error('unverified');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(
      sendTestWebhook({
        slot: 3,
        appId: 42,
        eventType: 'scrobble.stop',
        request,
      }),
    ).rejects.toBe(failure);
  });

  it('rejects an unreadable answer', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json({}));

    await expect(
      sendTestWebhook({
        slot: 3,
        appId: 42,
        eventType: 'scrobble.stop',
        request,
      }),
    ).rejects.toThrow('could not be read');
  });
});

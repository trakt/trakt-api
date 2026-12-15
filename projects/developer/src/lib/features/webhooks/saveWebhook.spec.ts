import { describe, expect, it, vi } from 'vitest';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { saveWebhook } from './saveWebhook.ts';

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

describe('saveWebhook', () => {
  it('puts the url, event types and paused flag as JSON', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(webhook));
    const input = {
      url: 'https://example.com/hook',
      event_types: ['scrobble.stop'],
      paused: true,
    };

    await expect(
      saveWebhook({ slot: 3, appId: 42, input, request }),
    ).resolves.toEqual(webhook);
    expect(request).toHaveBeenCalledWith({
      slot: 3,
      path: '/v3/users/me/applications/42/webhook',
      init: { method: 'PUT', body: JSON.stringify(input) },
    });
  });

  it('rejects an unreadable answer', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json({}));

    await expect(
      saveWebhook({
        slot: 3,
        appId: 42,
        input: { url: 'https://example.com', event_types: [] },
        request,
      }),
    ).rejects.toThrow('could not be read');
  });

  it('lets an error from the request through unchanged', async () => {
    const failure = new Error('rejected');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(
      saveWebhook({
        slot: 3,
        appId: 42,
        input: { url: 'http://x', event_types: [] },
        request,
      }),
    ).rejects.toBe(failure);
  });
});

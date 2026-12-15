import { describe, expect, it, vi } from 'vitest';
import { AccountRequestError } from '$lib/api/AccountRequestError.ts';
import type { accountRequest } from '$lib/api/accountRequest.ts';
import { getWebhook } from './getWebhook.ts';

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

describe('getWebhook', () => {
  it('reads the webhook of the selected app and account', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json(webhook));

    await expect(getWebhook({ slot: 2, appId: 42, request })).resolves.toEqual(
      webhook,
    );
    expect(request).toHaveBeenCalledWith({
      slot: 2,
      path: '/v3/users/me/applications/42/webhook',
    });
  });

  it('returns null when no webhook is set up yet', async () => {
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(
      new AccountRequestError({
        message: 'No webhook',
        status: 404,
        code: 'webhook_not_found',
      }),
    );

    await expect(
      getWebhook({ slot: 2, appId: 42, request }),
    ).resolves.toBeNull();
  });

  it('still fails when the app itself is missing', async () => {
    const failure = new AccountRequestError({
      message: 'App missing',
      status: 404,
      code: 'application_not_found',
    });
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(getWebhook({ slot: 2, appId: 42, request })).rejects.toBe(
      failure,
    );
  });

  it('rethrows an error that is not an account request error', async () => {
    const failure = new Error('offline');
    const request = vi.fn<typeof accountRequest>().mockRejectedValue(failure);

    await expect(getWebhook({ slot: 2, appId: 42, request })).rejects.toBe(
      failure,
    );
  });

  it('rejects a malformed webhook', async () => {
    const request = vi
      .fn<typeof accountRequest>()
      .mockResolvedValue(Response.json({ url: 'https://example.com' }));

    await expect(getWebhook({ slot: 2, appId: 42, request })).rejects.toThrow(
      'could not be read',
    );
  });
});

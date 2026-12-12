import { describe, expect, it } from 'vitest';
import { applicationSchema } from './applicationSchema.ts';

const app = {
  id: 1,
  name: 'App',
  client_id: 'id',
  redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
  origins: [],
  approved: true,
  scopes: [],
  created_at: '2026-12-01T10:00:00.000Z',
  dev: true,
  allowed_user_count: 0,
  manager_count: 0,
  role: 'owner',
  owner: { username: 'owner' },
  permissions: {},
};

describe('applicationSchema', () => {
  it('treats an absent webhooks_available as not available', () => {
    expect(applicationSchema.parse(app).webhooks_available).toBeUndefined();
  });

  it('reads webhooks_available when the server sends it', () => {
    expect(
      applicationSchema.parse({ ...app, webhooks_available: true })
        .webhooks_available,
    ).toBe(true);
  });
});

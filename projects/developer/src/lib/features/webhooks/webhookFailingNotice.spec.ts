import { describe, expect, it } from 'vitest';
import { formatDate } from '$lib/features/apps/formatDate.ts';
import { webhookFailingNotice } from './webhookFailingNotice.ts';

describe('webhookFailingNotice', () => {
  it('returns nothing while deliveries succeed', () => {
    expect(
      webhookFailingNotice({ failing_since: null, disables_at: null }),
    ).toBeNull();
  });

  it('names both dates while a streak is running', () => {
    const since = '2026-12-01T10:00:00.000Z';
    const until = '2026-12-04T10:00:00.000Z';

    expect(
      webhookFailingNotice({ failing_since: since, disables_at: until }),
    ).toBe(
      `Failing since ${formatDate(since)}, will be turned off on ${formatDate(until)}.`,
    );
  });

  it('omits the turn-off date when none is given', () => {
    const since = '2026-12-01T10:00:00.000Z';

    expect(
      webhookFailingNotice({ failing_since: since, disables_at: null }),
    ).toBe(`Failing since ${formatDate(since)}.`);
  });
});

import { describe, expect, it } from 'vitest';
import { formatDateTime } from './formatDateTime.ts';

const value = '2026-12-16T13:50:07.000Z';

describe('formatDateTime', () => {
  it('shows the date, the time and the time zone', () => {
    const formatted = formatDateTime(value, {
      locale: 'en-GB',
      timeZone: 'UTC',
    });

    expect(formatted).toContain('16 Dec 2026');
    expect(formatted).toContain('13:50');
    expect(formatted).toContain('UTC');
  });

  it('shows the time in the given time zone', () => {
    const formatted = formatDateTime(value, {
      locale: 'en-GB',
      timeZone: 'America/New_York',
    });

    expect(formatted).toContain('08:50');
    expect(formatted).not.toContain('UTC');
  });
});

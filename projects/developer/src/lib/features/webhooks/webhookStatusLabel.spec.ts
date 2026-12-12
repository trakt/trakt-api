import { describe, expect, it } from 'vitest';
import { webhookStatusLabel } from './webhookStatusLabel.ts';

describe('webhookStatusLabel', () => {
  it.each([
    ['unverified', 'Unverified'],
    ['active', 'Active'],
    ['paused', 'Paused'],
    ['disabled', 'Turned off'],
    ['disabled_by_admin', 'Turned off by Trakt'],
  ] as const)('labels %s as %s', (status, label) => {
    expect(webhookStatusLabel(status)).toBe(label);
  });
});

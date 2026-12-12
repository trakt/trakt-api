import { describe, expect, it } from 'vitest';
import { webhookStatusHint } from './webhookStatusHint.ts';

describe('webhookStatusHint', () => {
  it('tells an unverified webhook to pass the ownership check', () => {
    expect(webhookStatusHint('unverified')).toContain('ownership check');
  });

  it('says a paused webhook sends nothing', () => {
    expect(webhookStatusHint('paused')).toContain('No events are sent');
  });

  it('tells a disabled webhook how to recover', () => {
    expect(webhookStatusHint('disabled')).toContain('Re-enable');
  });

  it('says an admin-disabled webhook cannot be re-enabled', () => {
    expect(webhookStatusHint('disabled_by_admin')).toContain('cannot');
  });
});

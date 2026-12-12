import { describe, expect, it } from 'vitest';
import { webhookUrlIssue } from './webhookUrlIssue.ts';

describe('webhookUrlIssue', () => {
  it('accepts a public https URL', () => {
    expect(webhookUrlIssue('https://example.com/hooks/trakt')).toBeNull();
  });

  it('asks for a value when empty', () => {
    expect(webhookUrlIssue('   ')).toContain('Enter');
  });

  it('rejects text that is not a URL', () => {
    expect(webhookUrlIssue('example')).toContain('full URL');
  });

  it('rejects http', () => {
    expect(webhookUrlIssue('http://example.com')).toContain('https');
  });

  it('rejects an explicit port', () => {
    expect(webhookUrlIssue('https://example.com:8443/hook')).toContain('port');
  });

  it('accepts the default port written out', () => {
    expect(webhookUrlIssue('https://example.com:443/hook')).toBeNull();
  });

  it('rejects credentials in the URL', () => {
    expect(webhookUrlIssue('https://user:pass@example.com')).toContain(
      'username',
    );
  });

  it('rejects an IPv4 address', () => {
    expect(webhookUrlIssue('https://203.0.113.7/hook')).toContain('IP');
  });

  it('rejects an IPv6 address', () => {
    expect(webhookUrlIssue('https://[2001:db8::1]/hook')).toContain('IP');
  });
});

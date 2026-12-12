const IPV4 = /^\d{1,3}(\.\d{1,3}){3}$/;

export function webhookUrlIssue(value: string): string | null {
  const text = value.trim();
  if (!text) return 'Enter the URL that should receive events.';

  let url: URL;
  try {
    url = new URL(text);
  } catch {
    return 'Enter a full URL such as https://example.com/trakt.';
  }

  if (url.protocol !== 'https:') return 'The URL must start with https://.';
  if (url.port) return 'The URL must use the default https port.';
  if (url.username || url.password) {
    return 'The URL cannot contain a username or password.';
  }
  if (IPV4.test(url.hostname) || url.hostname.startsWith('[')) {
    return 'Use a domain name, not an IP address.';
  }

  return null;
}

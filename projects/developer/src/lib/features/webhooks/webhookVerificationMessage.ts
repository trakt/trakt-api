import type { WebhookVerification } from './WebhookVerification.ts';

export function webhookVerificationMessage(
  verification: WebhookVerification,
): string {
  if (verification.ok) return 'Your URL answered the ownership check.';

  switch (verification.failure) {
    case 'timeout':
      return 'Your server did not answer within 3 seconds.';
    case 'status':
      return verification.status_code === null
        ? 'Your server answered with a status other than 200.'
        : `Your server answered with status ${verification.status_code} instead of 200.`;
    case 'body':
      return 'Your server answered 200 but not with a JSON body that repeats the challenge it received.';
    case 'network':
      return 'Trakt could not reach your server.';
    case 'url':
      return 'This URL cannot be used. Enter a public https URL.';
    default:
      return 'The ownership check failed.';
  }
}

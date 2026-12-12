import type { WebhookTestResult } from './WebhookTestResult.ts';

export function webhookTestMessage(result: WebhookTestResult): string {
  const duration = `${result.duration_ms} ms`;
  if (result.delivered) {
    return `Delivered. Your server answered ${result.status_code ?? 'with success'} in ${duration}.`;
  }

  switch (result.failure) {
    case 'timeout':
      return 'Not delivered. Your server did not answer within 3 seconds.';
    case 'status':
      return `Not delivered. Your server answered ${result.status_code ?? 'with an error'} in ${duration}.`;
    case 'network':
      return 'Not delivered. Trakt could not reach your server.';
    case 'url':
      return 'Not delivered. This URL cannot be used.';
    case 'too_large':
      return 'Not delivered. The event was too large to send.';
    default:
      return 'Not delivered.';
  }
}

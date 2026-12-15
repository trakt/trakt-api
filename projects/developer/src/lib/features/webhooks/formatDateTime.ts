export function formatDateTime(
  value: string,
  { locale, timeZone }: { locale?: string; timeZone?: string } = {},
): string {
  return new Date(value).toLocaleString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
    timeZone,
  });
}

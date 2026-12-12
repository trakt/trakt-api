export function webhookPath(appId: number, suffix = ''): string {
  return `/v3/users/me/applications/${appId}/webhook${suffix}`;
}

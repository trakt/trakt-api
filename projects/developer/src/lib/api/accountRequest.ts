import { z } from 'zod';
import { markRejectedSession } from '$lib/auth/markRejectedSession.ts';
import { accessToken } from '$lib/auth/accessToken.ts';
import { AccountRequestError } from './AccountRequestError.ts';
import { developerErrorMessage } from './developerErrorMessage.ts';
import { traktHeaders } from './traktHeaders.ts';
import { API_BASE_URL } from './API_BASE_URL.ts';

const errorBodySchema = z.object({ error: z.string().optional() });

async function errorCode(response: Response): Promise<unknown> {
  const parsed = errorBodySchema.safeParse(
    await response.json().catch(() => null),
  );
  return parsed.success ? parsed.data.error : undefined;
}

// Account requests bypass playground history, response previews, and storage.
export async function accountRequest({
  slot,
  path,
  init = {},
}: {
  slot: number;
  path: string;
  init?: RequestInit;
}): Promise<Response> {
  const token = await accessToken(slot);
  if (!token) throw new Error('Sign in to manage your apps.');
  const headers = traktHeaders({ accessToken: token });
  if (init.body) headers.set('content-type', 'application/json');

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
    redirect: 'error',
  });
  if (response.status === 401) {
    await markRejectedSession({ slot, accessToken: token });
  }
  if (!response.ok) {
    const code = await errorCode(response);
    const localized = developerErrorMessage(code);
    const messages: Record<number, string> = {
      400: 'The request could not be accepted. Check your details and try again.',
      401: 'Your session is no longer valid. Sign in again from the account menu.',
      403: 'This account cannot perform this action. Check your app limit and your GitHub account connection.',
      404: 'This app is no longer available. Reload your apps.',
      422: 'Check your app details. The server could not accept these values.',
      429: 'Too many requests. Please wait before trying again.',
    };
    throw new AccountRequestError({
      message:
        localized ??
        messages[response.status] ??
        `The request failed (${response.status}). Please try again.`,
      status: response.status,
      code: typeof code === 'string' ? code : undefined,
    });
  }

  return response;
}

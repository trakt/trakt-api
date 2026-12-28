import { z } from '../../../_internal/z.ts';

/** Zod schema for a request that needs Trakt VIP. */
export const personFollowForbiddenResponseSchema = z.object({
  error: z.literal('vip_required'),
});

/** Zod schema for a person that does not exist. */
export const personFollowNotFoundResponseSchema = z.object({
  error: z.literal('person_not_found'),
});

/** Zod schema for a person that cannot be followed. */
export const personFollowConflictResponseSchema = z.object({
  error: z.literal('person_not_followable'),
});

/** Zod schema for a user who already follows the most people allowed. */
export const personFollowLimitResponseSchema = z.object({
  error: z.literal('followed_people_limit_reached'),
});

import { z } from '../../../_internal/z.ts';
import { personResponseSchema } from './personResponseSchema.ts';

/** Zod schema for a person a user follows. */
export const followedPersonResponseSchema = z.object({
  followed_at: z.string().datetime(),
  person: personResponseSchema,
});

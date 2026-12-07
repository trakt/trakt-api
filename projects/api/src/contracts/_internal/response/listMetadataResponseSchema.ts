import { z } from '../z.ts';
import { cleanupReasonResponseSchema } from './cleanupReasonResponseSchema.ts';

/** Zod schema for the list metadata response. */
export const listMetadataResponseSchema = z.object({
  rank: z.number().int(),
  id: z.number().int(),
  listed_at: z.string().datetime(),
  notes: z.string().nullish(),
  /** Up to 2 reasons to remove the item, only when sorted by `cleanup`. */
  cleanup_reasons: z.array(cleanupReasonResponseSchema).nullish(),
});

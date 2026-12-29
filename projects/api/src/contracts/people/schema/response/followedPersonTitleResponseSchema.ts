import { movieResponseSchema } from '../../../_internal/response/movieResponseSchema.ts';
import { showResponseSchema } from '../../../_internal/response/showResponseSchema.ts';
import { asString, z } from '../../../_internal/z.ts';
import { creditedPersonResponseSchema } from './creditedPersonResponseSchema.ts';

/** Zod schema for an upcoming title with the followed people credited on it. */
export const followedPersonTitleResponseSchema = z.object({
  type: asString(z.enum(['movie', 'show'])),
  movie: movieResponseSchema.nullish(),
  show: showResponseSchema.nullish(),
  people: creditedPersonResponseSchema.array(),
});

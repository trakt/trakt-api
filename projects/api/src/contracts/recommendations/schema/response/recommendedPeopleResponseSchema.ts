import { movieResponseSchema } from '../../../_internal/response/movieResponseSchema.ts';
import { showResponseSchema } from '../../../_internal/response/showResponseSchema.ts';
import { asString, z } from '../../../_internal/z.ts';
import { personResponseSchema } from '../../../people/schema/response/personResponseSchema.ts';

const personTitleSchema = z.object({
  type: asString(z.enum(['movie', 'show'])),
  movie: movieResponseSchema.nullish(),
  show: showResponseSchema.nullish(),
});

/** Zod schema for a recommended person. */
export const recommendedPersonResponseSchema = z.object({
  person: personResponseSchema,
  role: asString(z.enum(['acting', 'directing', 'making'])),
  /***
   * How many titles with this person the user has watched. `0` when `source` is `popular`.
   */
  watched_count: z.number().int(),
  /***
   * Up to four of those titles, or popular titles when `source` is `popular`.
   */
  titles: personTitleSchema.array(),
});

/** Zod schema for the recommended people response. */
export const recommendedPeopleResponseSchema = z.object({
  /***
   * `taste` when based on what the user watched, `popular` when there is too little history.
   */
  source: asString(z.enum(['taste', 'popular'])),
  people: recommendedPersonResponseSchema.array(),
});

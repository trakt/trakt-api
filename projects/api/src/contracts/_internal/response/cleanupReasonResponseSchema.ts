import { asString, z } from '../z.ts';

/** Zod schema for one reason a watchlist item could be removed. */
export const cleanupReasonResponseSchema = z.object({
  type: asString(z.enum(['age', 'rating', 'ended', 'runtime', 'taste'])),
  /** Whole years on the list, for `age`. */
  years: z.number().int().nullish(),
  /** Rating source, for `rating`. */
  source: asString(z.enum(['tmdb'])).nullish(),
  /** Rating out of 10, for `rating`. */
  rating: z.number().nullish(),
  /** Show status, for `ended`. */
  status: asString(z.enum(['ended', 'canceled'])).nullish(),
  /** Number of seasons, for `ended`. */
  seasons: z.number().int().nullish(),
  /** Runtime in minutes, for `runtime`. */
  minutes: z.number().int().nullish(),
});

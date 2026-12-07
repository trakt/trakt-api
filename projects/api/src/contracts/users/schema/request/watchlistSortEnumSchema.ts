import { asString, z } from '../../../_internal/z.ts';
import { sortEnumSchema } from './sortParamsSchema.ts';

/** Zod schema for the watchlist sort enum: every list sort plus the watchlist-only VIP sorts. */
export const watchlistSortEnumSchema = asString(
  z.enum([
    ...(sortEnumSchema as unknown as z.ZodEnum<[string, ...string[]]>).options,
    'for_you',
    'cleanup',
  ]),
);

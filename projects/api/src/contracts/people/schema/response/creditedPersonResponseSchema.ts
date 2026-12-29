import { asString, z } from '../../../_internal/z.ts';
import { personResponseSchema } from './personResponseSchema.ts';

/** Zod schema for a followed person and the roles they have on a title. */
export const creditedPersonResponseSchema = z.object({
  person: personResponseSchema,
  roles: asString(
    z.enum(['acting', 'directing', 'writing', 'creating']),
  ).array(),
});

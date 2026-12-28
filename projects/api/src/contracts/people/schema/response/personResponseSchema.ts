import { crewPositionResponseSchema } from '../../../_internal/response/crewPositionResponseSchema.ts';
import { asString, float, z } from '../../../_internal/z.ts';
import { personSocialIdsResponseSchema } from './personSocialIdsResponseSchema.ts';

/** Zod schema for the person response. */
export const personResponseSchema = z.object({
  name: z.string(),
  ids: z.object({
    slug: z.string(),
    trakt: z.number().int(),
    tvdb: z.number().int().nullish(),
    imdb: z.string().nullish(),
    tmdb: z.number().int().nullish(),
  }),
  /***
   * Available if requesting extended `full`.
   */
  social_ids: personSocialIdsResponseSchema.nullish(),
  /***
   * Available if requesting extended `full`. A longer biography. Includes
   * markdown links to the movies and shows it mentions only when also
   * requesting extended `markdown`.
   */
  biography: z.string().nullish(),
  /***
   * Available if requesting extended `full`. A short summary of two or three
   * sentences. Includes markdown links only when also requesting extended
   * `markdown`.
   */
  summary: z.string().nullish(),
  /***
   * Available if requesting extended `full`.
   */
  birthday: z.string().nullish(),
  /***
   * Available if requesting extended `full`.
   */
  height: float(z.number()).nullish(),
  /***
   * Available if requesting extended `full`.
   */
  death: z.string().nullish(),
  /***
   * Available if requesting extended `full`.
   */
  birthplace: z.string().nullish(),
  /***
   * Available if requesting extended `full`.
   */
  homepage: z.string().nullish(),
  /***
   * Available if requesting extended `full`.
   */
  gender: asString(
    z.enum(['unknown', 'male', 'female', 'non_binary']),
  ).nullish(),
  /***
   * Available if requesting extended `full`.
   */
  known_for_department: crewPositionResponseSchema.nullish(),
  /***
   * Available if requesting extended `full`.
   */
  updated_at: z.string().datetime().nullish(),
  /***
   * Whether users can follow this person. Only returned when getting a single
   * person.
   */
  followable: z.boolean().nullish(),
  /***
   * Available if requesting extended `images`.
   */
  images: z
    .object({
      headshot: z.array(z.string()),
      fanart: z.array(z.string()),
    })
    .nullish(),
});

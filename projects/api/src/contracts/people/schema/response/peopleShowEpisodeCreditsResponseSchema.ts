import { crewPositionResponseSchema } from '../../../_internal/response/crewPositionResponseSchema.ts';
import { episodeResponseSchema } from '../../../_internal/response/episodeResponseSchema.ts';
import { z } from '../../../_internal/z.ts';

/** Zod schema for the people show episode credits response. */
export const peopleShowEpisodeCreditsResponseSchema = z.object({
  characters: z.array(z.string()),
  jobs: z.record(crewPositionResponseSchema, z.array(z.string())),
  episode: episodeResponseSchema,
});

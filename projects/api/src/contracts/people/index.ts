import { authMetadata, builder } from '../_internal/builder.ts';
import { extendedMediaQuerySchema } from '../_internal/request/extendedMediaQuerySchema.ts';
import { extendedPeopleQuerySchema } from '../_internal/request/extendedPeopleQuerySchema.ts';
import { extendedPersonQuerySchema } from '../_internal/request/extendedPersonQuerySchema.ts';
import { extendedProfileQuerySchema } from '../_internal/request/extendedProfileQuerySchema.ts';
import { idParamsSchema } from '../_internal/request/idParamsSchema.ts';
import { pageQuerySchema } from '../_internal/request/pageQuerySchema.ts';
import { listResponseSchema } from '../_internal/response/listResponseSchema.ts';
import { listSortSchema } from '../_internal/response/listSortSchema.ts';
import { listTypeSchema } from '../_internal/response/listTypeSchema.ts';
import { personAwardResponseSchema } from '../_internal/response/personAwardResponseSchema.ts';
import { z } from '../_internal/z.ts';
import { peopleReportRequestSchema } from './schema/request/peopleReportRequestSchema.ts';
import { personLanguageQuerySchema } from './schema/request/personLanguageQuerySchema.ts';
import { peopleMovieCreditsResponseSchema } from './schema/response/peopleMovieCreditsResponseSchema.ts';
import { peopleShowCreditsResponseSchema } from './schema/response/peopleShowCreditsResponseSchema.ts';
import { peopleShowEpisodeCreditsResponseSchema } from './schema/response/peopleShowEpisodeCreditsResponseSchema.ts';
import { followedPersonResponseSchema } from './schema/response/followedPersonResponseSchema.ts';
import { followedPersonTitleResponseSchema } from './schema/response/followedPersonTitleResponseSchema.ts';
import {
  personFollowConflictResponseSchema,
  personFollowForbiddenResponseSchema,
  personFollowLimitResponseSchema,
  personFollowNotFoundResponseSchema,
} from './schema/response/personFollowErrorResponseSchema.ts';
import { personResponseSchema } from './schema/response/personResponseSchema.ts';

const startDateParamsSchema = z.object({
  start_date: z.string().describe('UTC date to start checking for updates.'),
});

const showIdParamsSchema = z.object({
  show_id: z.string().openapi({
    description: 'The id/slug of the show.',
  }),
});

const personUpdatedResponseSchema = z.object({
  updated_at: z.string().datetime(),
  person: personResponseSchema,
});

const ENTITY_LEVEL = builder.router(
  {
    summary: {
      summary: 'Get a single person',
      description: `#### ✨ Extended Info
Returns a single person's details.

#### Gender
If available, the \`gender\` property will be set to \`male\`, \`female\`, or \`non_binary\`.

#### Known For Department
If available, the \`known_for_department\` property will be set to \`production\`, \`art\`, \`crew\`, \`costume & make-up\`, \`directing\`, \`writing\`, \`sound\`, \`camera\`, \`visual effects\`, \`lighting\`, or \`editing\`. Many people have credits across departments, \`known_for\` allows you to select their default credits more accurately.

#### Biography
The \`biography\` is plain text. Request extended \`markdown\` to get markdown links to the movies and shows it mentions.

#### Social IDs
With extended \`full\`, \`social_ids\` includes \`twitter\`, \`facebook\`, \`instagram\`, \`tiktok\`, \`youtube\`, \`wikidata\` and \`wikipedia\`. \`wikipedia_language\` is the language of the \`wikipedia\` page. Pass \`language\` to pick the page language, it falls back to the base language, then English. A malformed \`language\` returns a \`400\`.`,
      path: '/',
      pathParams: idParamsSchema,
      query: extendedPersonQuerySchema.merge(personLanguageQuerySchema),
      method: 'GET',
      responses: {
        200: personResponseSchema,
        400: z.undefined(),
      },
    },
    movies: {
      summary: 'Get movie credits',
      description: `#### ✨ Extended Info
Returns all movies where this person is in the \`cast\` or \`crew\`. Each \`cast\` object will have a \`characters\` array and a standard \`movie\` object.

The \`crew\` object will be broken up by department into \`production\`, \`art\`, \`crew\`, \`costume & make-up\`, \`directing\`, \`writing\`, \`sound\`, \`camera\`, \`visual effects\`, \`lighting\`, and \`editing\` (if there are people for those crew positions). Each of those members will have a \`jobs\` array and a standard \`movie\` object.`,
      path: '/movies',
      pathParams: idParamsSchema,
      query: extendedMediaQuerySchema,
      method: 'GET',
      responses: {
        200: peopleMovieCreditsResponseSchema,
      },
    },
    shows: {
      summary: 'Get show credits',
      description: `#### ✨ Extended Info
Returns all shows where this person is in the \`cast\` or \`crew\`, including the \`episode_count\` for which they appear. Each \`cast\` object will have a \`characters\` array and a standard \`show\` object. If \`series_regular\` is \`true\`, this person is a series regular and not simply a guest star.

The \`crew\` object will be broken up by department into \`production\`, \`art\`, \`crew\`, \`costume & make-up\`, \`directing\`, \`writing\`, \`sound\`, \`camera\`, \`visual effects\`, \`lighting\`, \`editing\`, and \`created  by\` (if there are people for those crew positions). Each of those members will have a \`jobs\` array and a standard \`show\` object.`,
      path: '/shows',
      pathParams: idParamsSchema,
      query: extendedMediaQuerySchema,
      method: 'GET',
      responses: {
        200: peopleShowCreditsResponseSchema,
      },
    },
    showEpisodes: {
      summary: 'Get show episode credits',
      description: `#### 📄 Pagination ✨ Extended Info
Returns the episodes of a show this person is credited on, sorted by season then episode number. Specials are not included.

Each item has a \`characters\` array for acting roles and a \`jobs\` object of crew jobs by department, plus a standard \`episode\` object. \`characters\` is empty when the person only has crew jobs on that episode, and \`jobs\` is empty when they only acted. An episode credited both ways appears once with both merged.`,
      path: '/shows/:show_id/episodes',
      pathParams: idParamsSchema.merge(showIdParamsSchema),
      query: extendedMediaQuerySchema.merge(pageQuerySchema),
      method: 'GET',
      responses: {
        200: peopleShowEpisodeCreditsResponseSchema.array(),
      },
    },
    lists: {
      summary: 'Get lists containing this person',
      description: `#### 📄 Pagination 😁 Emojis

Lists no longer support people, so this always returns an empty array.`,
      deprecated: true,
      path: '/lists/:type/:sort',
      method: 'GET',
      query: extendedProfileQuerySchema.merge(pageQuerySchema),
      pathParams: idParamsSchema.merge(listSortSchema).merge(listTypeSchema),
      responses: {
        200: listResponseSchema.array(),
      },
    },
    awards: {
      summary: 'Get person awards',
      description: `#### 🫣 Limited Access
This endpoint is limited to official apps and may not be available to all API consumers.

Returns the award nominations and wins for a person, wins first, then the most recent year. \`won\` is \`null\` while the ceremony results are pending. Each entry holds either a \`movie\` or a \`show\`.`,
      path: '/awards',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: personAwardResponseSchema.array(),
        404: z.undefined(),
      },
    },
    follow: {
      summary: 'Follow a person',
      description: `#### 🔥 VIP Only 🔒 OAuth Required
Follow an actor, director, writer or creator. Returns \`201\` for a new follow and \`200\` with the original \`followed_at\` if the user already follows this person.

Check \`followable\` on the person first: anyone else returns a \`409\`. Returns a \`420\` when the user already follows the most people allowed.`,
      path: '/follow',
      method: 'POST',
      pathParams: idParamsSchema,
      body: z.undefined(),
      metadata: authMetadata('required'),
      responses: {
        200: followedPersonResponseSchema,
        201: followedPersonResponseSchema,
        401: z.undefined(),
        403: personFollowForbiddenResponseSchema,
        404: personFollowNotFoundResponseSchema,
        409: personFollowConflictResponseSchema,
        420: personFollowLimitResponseSchema,
      },
    },
    unfollow: {
      summary: 'Unfollow a person',
      description: `#### 🔒 OAuth Required
Stop following a person. Also returns \`204\` if the user did not follow them.`,
      path: '/follow',
      method: 'DELETE',
      pathParams: idParamsSchema,
      metadata: authMetadata('required'),
      responses: {
        204: z.undefined(),
        401: z.undefined(),
        404: personFollowNotFoundResponseSchema,
      },
    },
    report: {
      summary: 'Report a person',
      description: `#### 🔒 OAuth Required
Report a person for moderator review. Send a \`reason\` and optional \`message\` with additional context. A user can only have one \`pending\` report per person.

| reason | description |
|---|---|
| \`duplicate\` | Duplicate of another person on Trakt |
| \`remove\` | Should be removed from Trakt |
| \`data_refresh\` | Request a full metadata refresh |
| \`metadata\` | Metadata is wrong (name, biography, etc) |
| \`adult\` | Marked as adult when it shouldn't be (or vice versa) |
| \`language\` | Not in English |
| \`spam\` | Spam or fake person |
| \`tmdb\` | Should use TMDB as the datasource |
| \`other\` | Anything else (add details in \`message\`) |`,
      path: '/report',
      method: 'POST',
      pathParams: idParamsSchema,
      body: peopleReportRequestSchema,
      responses: {
        201: z.undefined(),
        400: z.undefined(),
        409: z.undefined(),
      },
    },
  },
  {
    pathPrefix: '/:id',
  },
);

const GLOBAL_LEVEL = builder.router({
  updates: {
    summary: 'Get recently updated people',
    description:
      'Returns all people updated since the specified UTC date. We recommend storing the latest `updated_at` locally and using it for the next request.',
    path: '/updates/:start_date',
    method: 'GET',
    pathParams: startDateParamsSchema,
    query: extendedPeopleQuerySchema.merge(pageQuerySchema),
    responses: {
      200: personUpdatedResponseSchema.array(),
    },
  },
  updatedIds: {
    summary: 'Get recently updated people Trakt IDs',
    description:
      'Returns Trakt IDs for people updated since the specified UTC date.',
    path: '/updates/id/:start_date',
    method: 'GET',
    pathParams: startDateParamsSchema,
    query: pageQuerySchema,
    responses: {
      200: z.number().int().array(),
    },
  },
});

/** ts-rest contract for the `people` endpoints. */
export const people = builder.router(
  {
    ...GLOBAL_LEVEL,
    ...ENTITY_LEVEL,
  },
  {
    pathPrefix: '/people',
  },
);

export { followedPersonResponseSchema };
/** The followed person response payload. */
export type FollowedPersonResponse = z.infer<
  typeof followedPersonResponseSchema
>;

export { followedPersonTitleResponseSchema };
/** The upcoming title with followed people response payload. */
export type FollowedPersonTitleResponse = z.infer<
  typeof followedPersonTitleResponseSchema
>;

export { personResponseSchema };
/** The person response payload. */
export type PersonResponse = z.infer<typeof personResponseSchema>;

export { peopleMovieCreditsResponseSchema };

export { peopleShowCreditsResponseSchema };

export { peopleShowEpisodeCreditsResponseSchema };

export { peopleReportRequestSchema };
/** The people report request payload. */
export type PeopleReportRequest = z.infer<typeof peopleReportRequestSchema>;
/** The people movie credits response payload. */
export type PeopleMovieCreditsResponse = z.infer<
  typeof peopleMovieCreditsResponseSchema
>;
/** The people show credits response payload. */
export type PeopleShowCreditsResponse = z.infer<
  typeof peopleShowCreditsResponseSchema
>;
/** The people show episode credits response payload. */
export type PeopleShowEpisodeCreditsResponse = z.infer<
  typeof peopleShowEpisodeCreditsResponseSchema
>;

import { authMetadata, builder } from '../_internal/builder.ts';
import { extendedMediaQuerySchema } from '../_internal/request/extendedMediaQuerySchema.ts';
import { idParamsSchema } from '../_internal/request/idParamsSchema.ts';
import { mediaFilterParamsSchema } from '../_internal/request/mediaFilterParamsSchema.ts';
import { themeQuerySchema } from '../_internal/request/themeQuerySchema.ts';
import { z } from '../_internal/z.ts';
import { anticipatedMediaRecommendationResponseSchema } from './schema/response/anticipatedMediaRecommendationResponseSchema.ts';
import { anticipatedMovieRecommendationResponseSchema } from './schema/response/anticipatedMovieRecommendationResponseSchema.ts';
import { anticipatedShowRecommendationResponseSchema } from './schema/response/anticipatedShowRecommendationResponseSchema.ts';
import {
  personFollowForbiddenResponseSchema,
  personFollowNotFoundResponseSchema,
} from '../people/schema/response/personFollowErrorResponseSchema.ts';
import { recommendationsQuerySchema } from './schema/request/recommendationsQuerySchema.ts';
import { recommendedPeopleResponseSchema } from './schema/response/recommendedPeopleResponseSchema.ts';
import { recommendedMovieResponse } from './schema/response/recommendedMovieResponse.ts';
import { recommendedShowResponse } from './schema/response/recommendedShowResponse.ts';
import { mediaRecommendationResponseSchema } from './schema/response/mediaRecommendationResponseSchema.ts';
import { movieRecommendationResponseSchema } from './schema/response/movieRecommendationResponseSchema.ts';
import { showRecommendationResponseSchema } from './schema/response/showRecommendationResponseSchema.ts';
import { personalizedRecommendationsQuerySchema } from './schema/request/personalizedRecommendationsQuerySchema.ts';

const movies = builder.router(
  {
    recommend: {
      summary: 'Get movie recommendations',
      description: `#### 🔒 OAuth Required ✨ Extended Info
Movie recommendations for a user. By default, \`10\` results are returned. You can send a \`limit\` to get up to \`100\` results per page. Set \`ignore_collected=true\` to filter out movies the user has already collected or \`ignore_watchlisted=true\` to filter out movies the user has already watchlisted.

The \`favorited_by\` array contains all users who favorited the item along with any notes they added.`,
      path: '/',
      method: 'GET',
      query: extendedMediaQuerySchema
        .merge(recommendationsQuerySchema)
        .merge(mediaFilterParamsSchema)
        .merge(themeQuerySchema),
      responses: {
        200: recommendedMovieResponse,
      },
    },
    hide: {
      summary: 'Hide a movie recommendation',
      description: `#### 🔒 OAuth Required
Hide a movie from getting recommended anymore.`,
      path: '/:id',
      method: 'DELETE',
      pathParams: idParamsSchema,
      responses: {
        204: z.undefined(),
      },
    },
  },
  { pathPrefix: '/movies' },
);

const shows = builder.router(
  {
    recommend: {
      summary: 'Get show recommendations',
      description: `#### 🔒 OAuth Required ✨ Extended Info
TV show recommendations for a user. By default, \`10\` results are returned. You can send a \`limit\` to get up to \`100\` results per page. Set \`ignore_collected=true\` to filter out shows the user has already collected or \`ignore_watchlisted=true\` to filter out shows the user has already watchlisted.

The \`favorited_by\` array contains all users who favorited the item along with any notes they added.`,
      path: '/',
      method: 'GET',
      query: extendedMediaQuerySchema
        .merge(recommendationsQuerySchema)
        .merge(mediaFilterParamsSchema)
        .merge(themeQuerySchema),
      responses: {
        200: recommendedShowResponse,
      },
    },
    hide: {
      summary: 'Hide a show recommendation',
      description: `#### 🔒 OAuth Required
Hide a show from getting recommended anymore.`,
      path: '/:id',
      method: 'DELETE',
      pathParams: idParamsSchema,
      responses: {
        204: z.undefined(),
      },
    },
  },
  { pathPrefix: '/shows' },
);

const people = builder.router(
  {
    recommend: {
      summary: 'Get people to follow',
      description: `#### 🔥 VIP Only 🔒 OAuth Required
Up to 24 actors, directors, writers and creators the user may want to follow. People they already follow or hid are left out.

\`source\` is \`taste\` when the list is based on what the user watched, and \`popular\` when there is too little history.`,
      path: '/',
      method: 'GET',
      responses: {
        200: recommendedPeopleResponseSchema,
        401: z.undefined(),
        403: personFollowForbiddenResponseSchema,
      },
    },
    hide: {
      summary: 'Hide a recommended person',
      description: `#### 🔥 VIP Only 🔒 OAuth Required
Hide a person from getting recommended anymore.`,
      path: '/:id/hide',
      method: 'POST',
      pathParams: idParamsSchema,
      body: z.undefined(),
      responses: {
        204: z.undefined(),
        401: z.undefined(),
        403: personFollowForbiddenResponseSchema,
        404: personFollowNotFoundResponseSchema,
      },
    },
    unhide: {
      summary: 'Unhide a recommended person',
      description: `#### 🔥 VIP Only 🔒 OAuth Required
Let a hidden person get recommended again.`,
      path: '/:id/hide',
      method: 'DELETE',
      pathParams: idParamsSchema,
      responses: {
        204: z.undefined(),
        401: z.undefined(),
        403: personFollowForbiddenResponseSchema,
        404: personFollowNotFoundResponseSchema,
      },
    },
  },
  { pathPrefix: '/people' },
);

/** ts-rest contract for the `recommendations` endpoints. */
export const recommendations = builder.router(
  {
    movies,
    shows,
    people,
  },
  {
    pathPrefix: '/recommendations',
    metadata: authMetadata('required'),
  },
);

export { recommendedMovieResponse };
/** The recommended movie response payload. */
export type RecommendedMovieResponse = z.infer<typeof recommendedMovieResponse>;

export { recommendedShowResponse };
/** The recommended show response payload. */
export type RecommendedShowResponse = z.infer<typeof recommendedShowResponse>;

export { recommendedPeopleResponseSchema };
/** The recommended people response payload. */
export type RecommendedPeopleResponse = z.infer<
  typeof recommendedPeopleResponseSchema
>;

export { recommendationsQuerySchema };

export { personalizedRecommendationsQuerySchema };

export { anticipatedMovieRecommendationResponseSchema };
/** The anticipated movie recommendation response payload. */
export type AnticipatedMovieRecommendationResponse = z.infer<
  typeof anticipatedMovieRecommendationResponseSchema
>;

export { anticipatedShowRecommendationResponseSchema };
/** The anticipated show recommendation response payload. */
export type AnticipatedShowRecommendationResponse = z.infer<
  typeof anticipatedShowRecommendationResponseSchema
>;

export { anticipatedMediaRecommendationResponseSchema };
/** The anticipated media recommendation response payload. */
export type AnticipatedMediaRecommendationResponse = z.infer<
  typeof anticipatedMediaRecommendationResponseSchema
>;

export { movieRecommendationResponseSchema };
/** The movie recommendation response payload. */
export type MovieRecommendationResponse = z.infer<
  typeof movieRecommendationResponseSchema
>;

export { showRecommendationResponseSchema };
/** The show recommendation response payload. */
export type ShowRecommendationResponse = z.infer<
  typeof showRecommendationResponseSchema
>;

export { mediaRecommendationResponseSchema };
/** The media recommendation response payload. */
export type MediaRecommendationResponse = z.infer<
  typeof mediaRecommendationResponseSchema
>;

import { builder } from '../../_internal/builder.ts';
import { extendedMediaQuerySchema } from '../../_internal/request/extendedMediaQuerySchema.ts';
import { hideFilterParamsSchema } from '../../_internal/request/hideFilterParamsSchema.ts';
import { ignoreQuerySchema } from '../../_internal/request/ignoreQuerySchema.ts';
import { mediaFilterParamsSchema } from '../../_internal/request/mediaFilterParamsSchema.ts';
import { pageQuerySchema } from '../../_internal/request/pageQuerySchema.ts';
import { sortQuerySchema } from '../../_internal/request/sortQuerySchema.ts';
import { commentResponseSchema } from '../../_internal/response/commentResponseSchema.ts';
import { listedMediaResponseSchema } from '../../_internal/response/listedMediaResponseSchema.ts';
import { listedMovieResponseSchema } from '../../_internal/response/listedMovieResponseSchema.ts';
import { listedShowResponseSchema } from '../../_internal/response/listedShowResponseSchema.ts';
import { z } from '../../_internal/z.ts';
import { listCommentsSortParamsSchema } from '../schema/request/listCommentsSortParamsSchema.ts';
import { profileParamsSchema } from '../schema/request/profileParamsSchema.ts';
import { watchlistSortEnumSchema } from '../schema/request/watchlistSortEnumSchema.ts';

const sortedWatchlistPathParamsSchema = profileParamsSchema.merge(
  z.object({ sort: watchlistSortEnumSchema.optional() }),
);

const watchlistQuerySchema = extendedMediaQuerySchema
  .merge(sortQuerySchema)
  .merge(pageQuerySchema)
  .merge(mediaFilterParamsSchema)
  .merge(hideFilterParamsSchema)
  .merge(ignoreQuerySchema);

const typedSortedWatchlistParamsSchema = profileParamsSchema.extend({
  type: z.string().describe('Watchlist media type filter.'),
  sort_by: z.string().describe('Sort by a specific property.'),
  sort_how: z.string().describe('Sort direction.'),
});

/** ts-rest contract for the `watchlist` endpoints. */
export const watchlist = builder.router(
  {
    movies: {
      summary: 'Get movie watchlist',
      description: `#### 🔓 OAuth Optional 📄 Pagination ✨ Extended Info 🎚 Filters
Returns movies on a user watchlist. Use the \`sort\` path parameter plus query sorting, pagination, and filters to control the result order and contents.`,
      path: '/movies/:sort',
      pathParams: sortedWatchlistPathParamsSchema,
      method: 'GET',
      query: watchlistQuerySchema,
      responses: {
        200: listedMovieResponseSchema.array(),
      },
    },
    shows: {
      summary: 'Get show watchlist',
      description: `#### 🔓 OAuth Optional 📄 Pagination ✨ Extended Info 🎚 Filters
Returns shows on a user watchlist. Use the \`sort\` path parameter plus query sorting, pagination, and filters to control the result order and contents.`,
      path: '/shows/:sort',
      pathParams: sortedWatchlistPathParamsSchema,
      method: 'GET',
      query: watchlistQuerySchema,
      responses: {
        200: listedShowResponseSchema.array(),
      },
    },
    all: {
      summary: 'Get media watchlist',
      description: `#### 🔓 OAuth Optional 📄 Pagination ✨ Extended Info 🎚 Filters
Returns movies and shows on a user watchlist. Use the \`sort\` path parameter plus query sorting, pagination, and filters to control the result order and contents.`,
      path: '/movie,show/:sort',
      pathParams: sortedWatchlistPathParamsSchema,
      method: 'GET',
      query: watchlistQuerySchema,
      responses: {
        200: listedMediaResponseSchema.array(),
      },
    },
    typedSorted: {
      summary: 'Get watchlist',
      description: `#### 🔓 OAuth Optional 📄 Pagination ✨ Extended Info 🎚 Filters
Returns all items in a user's watchlist filtered by type.`,
      path: '/:type/:sort_by/:sort_how',
      pathParams: typedSortedWatchlistParamsSchema,
      method: 'GET',
      query: watchlistQuerySchema,
      responses: {
        200: listedMediaResponseSchema.array(),
      },
    },
    comments: {
      summary: 'Get all watchlist comments',
      description: `#### 🔓 OAuth Optional 📄 Pagination 😁 Emojis

Returns all top level comments for the watchlist. By default, comments are sorted by \`newest\` first. Other sorting options include \`oldest\`, most \`likes\`, and most \`replies\`.

> ### Note
> _If you send OAuth, comments from blocked users will be automatically filtered out._`,
      path: '/comments/:sort',
      method: 'GET',
      pathParams: profileParamsSchema.merge(listCommentsSortParamsSchema),
      query: pageQuerySchema,
      responses: {
        200: commentResponseSchema.array(),
      },
    },
  },
  {
    pathPrefix: '/:id/watchlist',
  },
);

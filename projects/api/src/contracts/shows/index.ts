import { authMetadata, builder } from '../_internal/builder.ts';
import { commentsSortParamsSchema } from '../_internal/request/commentsSortParamsSchema.ts';
import { countryParamsSchema } from '../_internal/request/countryParamsSchema.ts';
import { extendedMediaQuerySchema } from '../_internal/request/extendedMediaQuerySchema.ts';
import { extendedProfileQuerySchema } from '../_internal/request/extendedProfileQuerySchema.ts';
import { extendedQuerySchemaFactory } from '../_internal/request/extendedQuerySchemaFactory.ts';
import { extendedRatingsQuerySchema } from '../_internal/request/extendedRatingsQuerySchema.ts';
import { extendedWatchNowQuerySchema } from '../_internal/request/extendedWatchNowQuerySchema.ts';
import { idParamsSchema } from '../_internal/request/idParamsSchema.ts';
import { ignoreQuerySchema } from '../_internal/request/ignoreQuerySchema.ts';
import { translationsLanguageQuerySchema } from '../_internal/request/translationsLanguageQuerySchema.ts';
import { limitlessQuerySchema } from '../_internal/request/limitlessQuerySchema.ts';
import { linksQuerySchema } from '../_internal/request/linksQuerySchema.ts';
import { mediaFilterParamsSchema } from '../_internal/request/mediaFilterParamsSchema.ts';
import { mediaReportRequestSchema } from '../_internal/request/mediaReportRequestSchema.ts';
import { pageQuerySchema } from '../_internal/request/pageQuerySchema.ts';
import { personalizedQuerySchema } from '../_internal/request/personalizedQuerySchema.ts';
import { periodParamsSchema } from '../_internal/request/periodParamsSchema.ts';
import { statsQuerySchema } from '../_internal/request/statsQuerySchema.ts';
import { commentResponseSchema } from '../_internal/response/commentResponseSchema.ts';
import { episodeResponseSchema } from '../_internal/response/episodeResponseSchema.ts';
import { episodeStatsResponseSchema } from '../_internal/response/episodeStatsResponseSchema.ts';
import { episodeTranslationResponseSchema } from '../_internal/response/episodeTranslationResponseSchema.ts';
import { languageQuerySchema } from '../_internal/request/languageQuerySchema.ts';
import { themeQuerySchema } from '../_internal/request/themeQuerySchema.ts';
import { justWatchLinkResponseSchema } from '../_internal/response/justWatchLinkResponseSchema.ts';
import { listResponseSchema } from '../_internal/response/listResponseSchema.ts';
import { listSortSchema } from '../_internal/response/listSortSchema.ts';
import { listTypeSchema } from '../_internal/response/listTypeSchema.ts';
import { peopleResponseSchema } from '../_internal/response/peopleResponseSchema.ts';
import { profileResponseSchema } from '../_internal/response/profileResponseSchema.ts';
import { ratingsResponseSchema } from '../_internal/response/ratingsResponseSchema.ts';
import { showRatingsResponseSchema } from '../_internal/response/showRatingsResponseSchema.ts';
import { sentimentsResponseSchema } from '../_internal/response/sentimentsResponseSchema.ts';
import type { showCertificationResponseSchema } from '../_internal/response/showCertificationResponseSchema.ts';
import { showResponseSchema } from '../_internal/response/showResponseSchema.ts';
import { showStatsResponseSchema } from '../_internal/response/showStatsResponseSchema.ts';
import { studioResponseSchema } from '../_internal/response/studioResponseSchema.ts';
import { translationResponseSchema } from '../_internal/response/translationResponseSchema.ts';
import { titleAwardResponseSchema } from '../_internal/response/titleAwardResponseSchema.ts';
import { videoResponseSchema } from '../_internal/response/videoResponseSchema.ts';
import { watchNowResponseSchema } from '../_internal/response/watchNowResponseSchema.ts';
import { z } from '../_internal/z.ts';
import { episodeParamsSchema } from './schema/request/episodeParamsSchema.ts';
import { seasonParamsSchema } from './schema/request/seasonParamsSchema.ts';
import { showProgressResetRequestSchema } from './schema/request/showProgressResetRequestSchema.ts';
import { showQueryParamsSchema } from './schema/request/showQueryParamsSchema.ts';
import { seasonResponseSchema } from './schema/response/seasonResponseSchema.ts';
import { anticipatedShowRecommendationResponseSchema } from '../recommendations/schema/response/anticipatedShowRecommendationResponseSchema.ts';
import { showAnticipatedResponseSchema } from './schema/response/showAnticipatedResponseSchema.ts';
import { showCollectionProgressResponseSchema } from './schema/response/showCollectionProgressResponseSchema.ts';
import { showCertificationEntryResponseSchema } from './schema/response/showCertificationEntryResponseSchema.ts';
import { showFavoritedResponseSchema } from './schema/response/showFavoritedResponseSchema.ts';
import { showProgressResetResponseSchema } from './schema/response/showProgressResetResponseSchema.ts';
import { showProgressResponseSchema } from './schema/response/showProgressResponseSchema.ts';
import { showTrendingResponseSchema } from './schema/response/showTrendingResponseSchema.ts';
import { showWatchedResponseSchema } from './schema/response/showWatchedResponseSchema.ts';
import { personalizedRecommendationsQuerySchema } from '../recommendations/schema/request/personalizedRecommendationsQuerySchema.ts';
import { showRecommendationResponseSchema } from '../recommendations/schema/response/showRecommendationResponseSchema.ts';

const episodePathParamsSchema = idParamsSchema
  .merge(seasonParamsSchema)
  .merge(episodeParamsSchema);

const seasonPathParamsSchema = idParamsSchema.merge(seasonParamsSchema);

const filteredMediaQuerySchema = extendedMediaQuerySchema
  .merge(mediaFilterParamsSchema)
  .merge(pageQuerySchema)
  .merge(ignoreQuerySchema);

const themedFilteredMediaQuerySchema = extendedMediaQuerySchema
  .merge(mediaFilterParamsSchema)
  .merge(themeQuerySchema)
  .merge(pageQuerySchema)
  .merge(ignoreQuerySchema);

const commentsPageQuerySchema = extendedProfileQuerySchema
  .merge(pageQuerySchema)
  .merge(limitlessQuerySchema)
  .merge(languageQuerySchema);

const startDateParamsSchema = z.object({
  start_date: z.string().describe('UTC date to start checking for updates.'),
});

const showAliasResponseSchema = z.object({
  title: z.string(),
  country: z.string().nullable().optional(),
});

const showUpdatedResponseSchema = z.object({
  updated_at: z.string().datetime(),
  show: showResponseSchema,
});

const EPISODE_LEVEL = builder.router(
  {
    summary: {
      summary: 'Get a single episode for a show',
      description: `#### ✨ Extended Info
Returns a single episode's details. All date and times are in UTC and were calculated using the episode's \`air_date\` and show's \`country\` and \`air_time\`.

> ### Note
> _If the \`first_aired\` is unknown, it will be set to \`null\`._

> ### Note
> _When getting \`full\` extended info, the \`episode_type\` field can have a value of \`standard\`, \`series_premiere\` (season 1, episode 1), \`season_premiere\` (episode 1), \`mid_season_finale\`, \`mid_season_premiere\` (the next episode after the mid season finale), \`season_finale\`, or \`series_finale\` (last episode to air for an ended show)._`,
      path: '',
      method: 'GET',
      query: extendedMediaQuerySchema,
      pathParams: episodePathParamsSchema,
      responses: {
        200: episodeResponseSchema,
      },
    },
    translations: {
      summary: 'Get all episode translations',
      description:
        'Returns all translations for an episode, including language, country, and translated values for title and overview. The `country` field can be used together with `language` to identify regional variants (for example `fr`/`fr` vs `fr`/`ca`). Use the optional `language` query param to filter to a single language.',
      path: '/translations',
      method: 'GET',
      pathParams: episodePathParamsSchema,
      query: translationsLanguageQuerySchema,
      responses: {
        200: episodeTranslationResponseSchema,
      },
    },
    stats: {
      summary: 'Get episode stats',
      description: 'Returns lots of episode stats.',
      path: '/stats',
      method: 'GET',
      pathParams: episodePathParamsSchema,
      responses: {
        200: episodeStatsResponseSchema,
      },
    },
    ratings: {
      summary: 'Get episode ratings',
      description: `Returns the Trakt rating (between 0 and 10), vote count, and rating distribution for an episode.

Use \`?extended=all\` to include ratings from TMDB, IMDb, Metascore, and Rotten Tomatoes. External ratings, vote counts, and links can be \`null\` when unavailable.`,
      path: '/ratings',
      method: 'GET',
      query: extendedRatingsQuerySchema,
      pathParams: episodePathParamsSchema,
      responses: {
        200: ratingsResponseSchema,
      },
    },
    watching: {
      summary: 'Get users watching right now',
      description: `#### ✨ Extended Info
Returns all users watching this episode right now.`,
      path: '/watching',
      method: 'GET',
      pathParams: episodePathParamsSchema,
      query: extendedQuerySchemaFactory<['full']>(),
      responses: {
        200: profileResponseSchema.array(),
      },
    },
    comments: {
      summary: 'Get all episode comments',
      description: `#### 🔓 OAuth Optional 📄 Pagination 😁 Emojis

Returns all top level comments for an episode. By default, comments are sorted by \`newest\` first. Other sorting options include \`oldest\`, most \`likes\`, most \`replies\`, \`highest\` and \`lowest\` rating from the comment author, and the author's most \`plays\`.

> ### Note
> _If you send OAuth, comments from blocked users will be automatically filtered out._`,
      path: '/comments/:sort',
      method: 'GET',
      pathParams: idParamsSchema
        .merge(seasonParamsSchema)
        .merge(episodeParamsSchema)
        .merge(commentsSortParamsSchema),
      query: commentsPageQuerySchema,
      responses: {
        200: commentResponseSchema.array(),
      },
    },
    people: {
      summary: 'Get all people for an episode',
      description: `#### ✨ Extended Info
Returns all \`cast\` and \`crew\` for an episode. Each \`cast\` member will have a \`characters\` array and a standard \`person\` object.

The \`crew\` object will be broken up by department into \`production\`, \`art\`, \`crew\`, \`costume & make-up\`, \`directing\`, \`writing\`, \`sound\`, \`camera\`, \`visual effects\`, \`lighting\`, and \`editing\` (if there are people for those crew positions). Each of those members will have a \`jobs\` array and a standard \`person\` object.

#### Guest Stars
If you add \`?extended=guest_stars\` to the URL, it will return all guest stars that appeared in the episode.

> ### Note
> _This returns a lot of data, so please only use this extended parameter if you actually need it!_

#### Markdown
If you add \`?extended=markdown\` to the URL, person biographies include links to the movies and shows they mention. Without it the biography is plain text.`,
      path: '/people',
      method: 'GET',
      query:
        extendedQuerySchemaFactory<['images', 'guest_stars', 'markdown']>(),
      pathParams: episodePathParamsSchema,
      responses: {
        200: peopleResponseSchema,
      },
    },
    lists: {
      summary: 'Get lists containing this episode',
      description: `#### 📄 Pagination 😁 Emojis

Returns all lists that contain this episode. By default, \`personal\` lists are returned sorted by the most \`popular\`.`,
      path: '/lists/:type/:sort',
      method: 'GET',
      query: extendedProfileQuerySchema.merge(pageQuerySchema),
      pathParams: idParamsSchema
        .merge(seasonParamsSchema)
        .merge(episodeParamsSchema)
        .merge(listSortSchema)
        .merge(listTypeSchema),
      responses: {
        200: listResponseSchema.array(),
      },
    },
    videos: {
      summary: 'Get all videos',
      description: `#### ✨ Extended Info
Returns all videos including trailers, teasers, clips, and featurettes.`,
      path: '/videos',
      method: 'GET',
      pathParams: episodePathParamsSchema,
      responses: {
        200: videoResponseSchema.array(),
      },
    },
    watchnow: {
      summary: 'Get episode watch now sources',
      description: `#### 🫣 Limited Access ✨ Extended Info
This endpoint is documented for visibility, but access is currently limited and may not be available to all API consumers.

Returns streaming and watch now sources for an episode in the requested country. Use \`links\` to include provider links when available.`,
      path: '/watchnow/:country',
      query: linksQuerySchema.merge(extendedWatchNowQuerySchema),
      method: 'GET',
      pathParams: idParamsSchema
        .merge(countryParamsSchema)
        .merge(seasonParamsSchema)
        .merge(episodeParamsSchema),
      responses: {
        200: watchNowResponseSchema,
      },
    },
    report: {
      summary: 'Report an episode',
      description: `#### 🔒 OAuth Required
Report an episode for moderator review. Send a \`reason\` and optional \`message\` with additional context. A user can only have one \`pending\` report per episode.

| reason | description |
|---|---|
| \`duplicate\` | Duplicate of another episode on Trakt |
| \`remove\` | Should be removed from Trakt |
| \`data_refresh\` | Request a full metadata refresh |
| \`metadata\` | Metadata is wrong (title, overview, etc) |
| \`adult\` | Marked as adult when it shouldn't be (or vice versa) |
| \`runtime\` | Runtime is incorrect |
| \`language\` | Not in English |
| \`spam\` | Spam or fake episode |
| \`tmdb\` | Should use TMDB as the datasource |
| \`other\` | Anything else (add details in \`message\`) |`,
      path: '/report',
      method: 'POST',
      pathParams: episodePathParamsSchema,
      body: mediaReportRequestSchema,
      responses: {
        201: z.undefined(),
        400: z.undefined(),
        409: z.undefined(),
      },
    },
  },
  {
    pathPrefix: '/seasons/:season/episodes/:episode',
  },
);

const ENTITY_LEVEL = builder.router(
  {
    summary: {
      summary: 'Get a single show',
      description: `#### ✨ Extended Info
Returns a single shows's details. If you request extended info, the \`airs\` object is relative to the show's country. You can use the \`day\`, \`time\`, and \`timezone\` to construct your own date then convert it to whatever timezone your user is in.

> ### Note
> _When getting \`full\` extended info, the \`status\` field can have a value of \`returning series\` (airing right now),  \`continuing\` (airing right now), \`in production\` (airing soon), \`planned\` (in development), \`upcoming\` (in development),  \`pilot\`, \`canceled\`, or \`ended\`._`,
      path: '',
      method: 'GET',
      query: extendedMediaQuerySchema,
      pathParams: idParamsSchema,
      responses: {
        200: showResponseSchema,
      },
    },
    ratings: {
      summary: 'Get show ratings',
      description: `Returns the Trakt rating (between 0 and 10), vote count, and rating distribution for a show.

Use \`?extended=all\` to include ratings from TMDB, IMDb, Metascore, Rotten Tomatoes, and MyAnimeList. External ratings, vote counts, and links can be \`null\` when unavailable.`,
      path: '/ratings',
      method: 'GET',
      query: extendedRatingsQuerySchema,
      pathParams: idParamsSchema,
      responses: {
        200: showRatingsResponseSchema,
      },
    },
    stats: {
      summary: 'Get show stats',
      description: 'Returns lots of show stats.',
      path: '/stats',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: showStatsResponseSchema,
      },
    },
    aliases: {
      summary: 'Get all show aliases',
      description:
        'Returns all title aliases for a show. Includes localized and alternate titles when available.',
      path: '/aliases',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: showAliasResponseSchema.array(),
      },
    },
    certifications: {
      summary: 'Get all show certifications',
      description:
        'Returns all content certifications for a show as a flat list of `certification` and `country` pairs.',
      path: '/certifications',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: showCertificationEntryResponseSchema.array(),
      },
    },
    progress: {
      collection: {
        summary: 'Get show collection progress',
        description: `#### 🔒 OAuth Required
Returns collection progress for a show including details on all aired seasons and episodes. The \`next_episode\` will be the next episode the user should collect, if there are no upcoming episodes it will be set to \`null\`.

By default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the \`hidden\` flag to \`true\`.

By default, the \`last_episode\` and \`next_episode\` are calculated using the last \`aired\` episode the user has collected, even if they've collected older episodes more recently. To use their last collected episode for these calculations, set the \`last_activity\` flag to \`collected\`.`,
        path: '/progress/collection',
        method: 'GET',
        pathParams: idParamsSchema,
        query: extendedMediaQuerySchema.merge(showQueryParamsSchema).merge(
          z.object({
            last_activity: z.enum(['aired', 'collected']).nullish().openapi({
              description:
                'Which episode `last_episode` and `next_episode` are calculated from.',
            }),
          }),
        ),
        responses: {
          200: showCollectionProgressResponseSchema,
        },
      },
      watched: {
        summary: 'Get show watched progress',
        description: `#### 🔒 OAuth Required
Returns watched progress for a show including details on all aired seasons and episodes. The \`next_episode\` will be the next episode the user should watch, if there are no upcoming episodes it will be set to \`null\`. If not \`null\`, the \`reset_at\` date is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a \`last_watched_at\` prior to the \`reset_at\`.

By default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the \`hidden\` flag to \`true\`.

By default, specials will be excluded from the response. Set the \`specials\` flag to \`true\` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set \`count_specials\` to \`false\`.

By default, the \`last_episode\` and \`next_episode\` are calculated using the last \`aired\` episode the user has watched, even if they've watched older episodes more recently. To use their last watched episode for these calculations, set the \`last_activity\` flag to \`watched\`.

> ### Note
> _Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored._`,
        path: '/progress/watched',
        method: 'GET',
        pathParams: idParamsSchema,
        query: extendedMediaQuerySchema
          .merge(showQueryParamsSchema)
          .merge(statsQuerySchema),
        responses: {
          200: showProgressResponseSchema,
        },
      },
      reset: {
        summary: 'Reset show progress',
        description: `#### 🔥 VIP Only 🔒 OAuth Required
Reset a show progress. This starts re-watching a show and allows watched progress calculations to ignore previous watches. Send an optional \`reset_at\` to start the reset from an earlier time; it defaults to now.`,
        path: '/progress/watched/reset',
        method: 'POST',
        pathParams: idParamsSchema,
        body: showProgressResetRequestSchema,
        responses: {
          201: showProgressResetResponseSchema,
        },
      },
      undoReset: {
        summary: 'Undo reset show progress',
        description: `#### 🔥 VIP Only 🔒 OAuth Required
Undo a show progress reset and restore normal watched progress calculations.`,
        path: '/progress/watched/reset',
        method: 'DELETE',
        pathParams: idParamsSchema,
        responses: {
          204: z.undefined(),
        },
      },
    },
    translations: {
      summary: 'Get all show translations',
      description:
        'Returns all translations for a show, including language, country, and translated values for title, tagline and overview. The `country` field can be used together with `language` to identify regional variants (for example `fr`/`fr` vs `fr`/`ca`). Use the optional `language` query param to filter to a single language.',
      path: '/translations',
      method: 'GET',
      pathParams: idParamsSchema,
      query: translationsLanguageQuerySchema,
      responses: {
        200: translationResponseSchema,
      },
    },
    related: {
      summary: 'Get related shows',
      description: `#### 📄 Pagination ✨ Extended Info

Returns related and similar shows. Pass \`personalized=true\` as a VIP to re-order them toward your taste.`,
      path: '/related',
      method: 'GET',
      pathParams: idParamsSchema,
      query: extendedMediaQuerySchema
        .merge(pageQuerySchema)
        .merge(personalizedQuerySchema),
      responses: {
        200: showResponseSchema.array(),
      },
    },
    watching: {
      summary: 'Get users watching right now',
      description: `#### ✨ Extended Info
Returns all users watching this show right now.`,
      path: '/watching',
      method: 'GET',
      pathParams: idParamsSchema,
      query: extendedQuerySchemaFactory<['full']>(),
      responses: {
        200: profileResponseSchema.array(),
      },
    },
    nextEpisode: {
      summary: 'Get next episode',
      description:
        'Returns the next scheduled episode for a show. If no episode is found, a `204` response is returned.',
      path: '/next_episode',
      method: 'GET',
      query: extendedMediaQuerySchema,
      pathParams: idParamsSchema,
      responses: {
        200: episodeResponseSchema,
        204: z.undefined(),
      },
    },
    lastEpisode: {
      summary: 'Get last episode',
      description:
        'Returns the most recently aired episode for a show. If no episode is found, a `204` response is returned.',
      path: '/last_episode',
      method: 'GET',
      query: extendedMediaQuerySchema,
      pathParams: idParamsSchema,
      responses: {
        200: episodeResponseSchema,
        204: z.undefined(),
      },
    },
    studios: {
      summary: 'Get show studios',
      description: 'Returns all studios for a show.',
      path: '/studios',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: studioResponseSchema.array(),
      },
    },
    watchnow: {
      summary: 'Get show watch now sources',
      description: `#### 🫣 Limited Access ✨ Extended Info
This endpoint is documented for visibility, but access is currently limited and may not be available to all API consumers.

Returns streaming and watch now sources for a show in the requested country. Use \`links\` to include provider links when available.`,
      path: '/watchnow/:country',
      query: linksQuerySchema.merge(extendedWatchNowQuerySchema),
      method: 'GET',
      pathParams: idParamsSchema.merge(countryParamsSchema),
      responses: {
        200: watchNowResponseSchema,
      },
    },
    justwatch: builder.router({
      link: {
        summary: 'Get show JustWatch links',
        description:
          '#### 🫣 Limited Access\nThis endpoint is documented for visibility, but access is currently limited and may not be available to all API consumers.\n\nReturns JustWatch links for a show in the requested country. Use the show `id` and two-character `country` path parameter to identify the lookup.',
        path: '/watchnow/justwatch_links/:country',
        method: 'GET',
        pathParams: idParamsSchema,
        responses: {
          200: justWatchLinkResponseSchema,
        },
      },
      refresh: {
        summary: 'Refresh show JustWatch links',
        description: `#### 🔥 VIP Only 🔒 OAuth Required
Queue a refresh of a show's JustWatch watch now links.`,
        path: '/refresh/justwatch',
        method: 'POST',
        pathParams: idParamsSchema,
        body: z.undefined(),
        responses: {
          201: z.undefined(),
        },
      },
    }),
    awards: {
      summary: 'Get show awards',
      description: `#### 🫣 Limited Access
This endpoint is limited to official apps and may not be available to all API consumers.

Returns the award nominations and wins for a show, wins first, then the most recent year. \`won\` is \`null\` while the ceremony results are pending. Awards given to a person credited on the title include that \`person\`.`,
      path: '/awards',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: titleAwardResponseSchema.array(),
        404: z.undefined(),
      },
    },
    people: {
      summary: 'Get all people for a show',
      description: `#### ✨ Extended Info
Returns all \`cast\` and \`crew\` for a show, including the \`episode_count\` for which they appears. Each \`cast\` member will have a \`characters\` array and a standard \`person\` object.

The \`crew\` object will be broken up by department into \`production\`, \`art\`, \`crew\`, \`costume & make-up\`, \`directing\`, \`writing\`, \`sound\`, \`camera\`, \`visual effects\`, \`lighting\`, \`editing\`, and \`created  by\` (if there are people for those crew positions). Each of those members will have a \`jobs\` array and a standard \`person\` object.

#### Guest Stars
If you add \`?extended=guest_stars\` to the URL, it will return all guest stars that appeared in at least 1 episode of the show.

> ### Note
> _This returns a lot of data, so please only use this extended parameter if you actually need it!_

#### Markdown
If you add \`?extended=markdown\` to the URL, person biographies include links to the movies and shows they mention. Without it the biography is plain text.`,
      path: '/people',
      method: 'GET',
      query:
        extendedQuerySchemaFactory<['images', 'guest_stars', 'markdown']>(),
      pathParams: idParamsSchema,
      responses: {
        200: peopleResponseSchema,
      },
    },
    seasons: {
      summary: 'Get all seasons for a show',
      description: `#### ✨ Extended Info
Returns all seasons for a show including the number of episodes in each season.

#### Episodes
If you add \`?extended=episodes\` to the URL, it will return all episodes for all seasons.

> ### Note
> _This returns a lot of data, so please only use this extended parameter if you actually need it!_`,
      path: '/seasons',
      method: 'GET',
      query: extendedMediaQuerySchema,
      pathParams: idParamsSchema,
      responses: {
        200: seasonResponseSchema.array(),
      },
    },
    season: builder.router(
      {
        info: {
          summary: 'Get single seasons for a show',
          description:
            'Returns a single season for a show including the number of episodes in that season.',
          path: '/info',
          method: 'GET',
          query: extendedMediaQuerySchema,
          pathParams: seasonPathParamsSchema,
          responses: {
            200: seasonResponseSchema,
          },
        },
        episodes: {
          summary: 'Get all episodes for a single season',
          description: `#### ✨ Extended Info
Returns all episodes for a specific season of a show.

#### Translations
If you'd like to included translated episode titles and overviews in the response, include the \`translations\` parameter in the URL. Include all languages by setting the parameter to \`all\` or use a specific 2 digit country language code to further limit it. Each translation includes both \`language\` and \`country\` so regional variants (for example \`fr\`/\`fr\` vs \`fr\`/\`ca\`) can be distinguished.

> ### Note
> _This returns a lot of data, so please only use this extended parameter if you actually need it!_`,
          path: '',
          method: 'GET',
          query: extendedMediaQuerySchema,
          pathParams: seasonPathParamsSchema,
          responses: {
            200: episodeResponseSchema.array(),
          },
        },
        translations: {
          summary: 'Get all season translations',
          description:
            'Returns all translations for a season, including language, country, and translated title and overview values. Use the optional `language` query param to filter to a single language.',
          path: '/translations',
          method: 'GET',
          pathParams: seasonPathParamsSchema,
          query: translationsLanguageQuerySchema,
          responses: {
            200: translationResponseSchema,
          },
        },
        comments: {
          summary: 'Get all season comments',
          description: `#### 🔓 OAuth Optional 📄 Pagination 😁 Emojis

Returns all top level comments for a season. By default, comments are sorted by \`newest\` first. Other sorting options include \`oldest\`, most \`likes\`, most \`replies\`, \`highest\` and \`lowest\` rating from the comment author, and the author's most \`plays\`.`,
          path: '/comments/:sort',
          method: 'GET',
          pathParams: idParamsSchema
            .merge(seasonParamsSchema)
            .merge(commentsSortParamsSchema),
          query: commentsPageQuerySchema,
          responses: {
            200: commentResponseSchema.array(),
          },
        },
        lists: {
          summary: 'Get lists containing this season',
          description: `#### 📄 Pagination 😁 Emojis

Returns all lists that contain this season. By default, \`personal\` lists are returned sorted by the most \`popular\`.`,
          path: '/lists/:type/:sort',
          method: 'GET',
          query: extendedProfileQuerySchema.merge(pageQuerySchema),
          pathParams: idParamsSchema
            .merge(seasonParamsSchema)
            .merge(listSortSchema)
            .merge(listTypeSchema),
          responses: {
            200: listResponseSchema.array(),
          },
        },
        people: {
          summary: 'Get all people for a season',
          description:
            'Returns all cast and crew for a season. Each cast member will have a characters array and a standard person object. Add `?extended=markdown` to include links to the movies and shows in person biographies; without it the biography is plain text.',
          path: '/people',
          method: 'GET',
          query: extendedQuerySchemaFactory<['images', 'markdown']>(),
          pathParams: seasonPathParamsSchema,
          responses: {
            200: peopleResponseSchema,
          },
        },
        ratings: {
          summary: 'Get season ratings',
          description: `Returns the Trakt rating (between 0 and 10), vote count, and rating distribution for a season.

Use \`?extended=all\` to include ratings from TMDB, IMDb, Metascore, and Rotten Tomatoes. External ratings, vote counts, and links can be \`null\` when unavailable.`,
          path: '/ratings',
          method: 'GET',
          query: extendedRatingsQuerySchema,
          pathParams: seasonPathParamsSchema,
          responses: {
            200: ratingsResponseSchema,
          },
        },
        stats: {
          summary: 'Get season stats',
          description: 'Returns lots of season stats.',
          path: '/stats',
          method: 'GET',
          pathParams: seasonPathParamsSchema,
          responses: {
            200: episodeStatsResponseSchema,
          },
        },
        watching: {
          summary: 'Get users watching right now',
          description: `#### ✨ Extended Info
Returns all users watching this season right now.`,
          path: '/watching',
          method: 'GET',
          pathParams: seasonPathParamsSchema,
          query: extendedQuerySchemaFactory<['full']>(),
          responses: {
            200: profileResponseSchema.array(),
          },
        },
        videos: {
          summary: 'Get all videos',
          description: `#### ✨ Extended Info
Returns all videos including trailers, teasers, clips, and featurettes.`,
          path: '/videos',
          method: 'GET',
          pathParams: seasonPathParamsSchema,
          responses: {
            200: videoResponseSchema.array(),
          },
        },
        justwatch: builder.router({
          link: {
            summary: 'Get season JustWatch links',
            description:
              '#### 🫣 Limited Access\nThis endpoint is documented for visibility, but access is currently limited and may not be available to all API consumers.\n\nReturns JustWatch links for a show season in the requested country. Use `id`, `season`, and the two-character `country` path parameter to identify the lookup.',
            path: '/watchnow/justwatch_links/:country',
            method: 'GET',
            pathParams: idParamsSchema,
            responses: {
              200: justWatchLinkResponseSchema,
            },
          },
        }),
        report: {
          summary: 'Report a season',
          description: `#### 🔒 OAuth Required
Report a season for moderator review. Send a \`reason\` and optional \`message\` with additional context. A user can only have one \`pending\` report per season.

| reason | description |
|---|---|
| \`duplicate\` | Duplicate of another season on Trakt |
| \`remove\` | Should be removed from Trakt |
| \`data_refresh\` | Request a full metadata refresh |
| \`metadata\` | Metadata is wrong (title, overview, etc) |
| \`adult\` | Marked as adult when it shouldn't be (or vice versa) |
| \`runtime\` | Runtime is incorrect |
| \`language\` | Not in English |
| \`spam\` | Spam or fake season |
| \`tmdb\` | Should use TMDB as the datasource |
| \`other\` | Anything else (add details in \`message\`) |`,
          path: '/report',
          method: 'POST',
          pathParams: seasonPathParamsSchema,
          body: mediaReportRequestSchema,
          responses: {
            201: z.undefined(),
            400: z.undefined(),
            409: z.undefined(),
          },
        },
      },
      {
        pathPrefix: '/seasons/:season',
      },
    ),
    videos: {
      summary: 'Get all videos',
      description: `#### ✨ Extended Info
Returns all videos including trailers, teasers, clips, and featurettes.`,
      path: '/videos',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: videoResponseSchema.array(),
      },
    },
    lists: {
      summary: 'Get lists containing this show',
      description: `#### 📄 Pagination 😁 Emojis

Returns all lists that contain this show. By default, \`personal\` lists are returned sorted by the most \`popular\`.`,
      path: '/lists/:type/:sort',
      method: 'GET',
      query: extendedQuerySchemaFactory<['images']>().merge(pageQuerySchema),
      pathParams: idParamsSchema.merge(listSortSchema).merge(listTypeSchema),
      responses: {
        200: listResponseSchema.array(),
      },
    },
    comments: {
      summary: 'Get all show comments',
      description: `#### 🔓 OAuth Optional 📄 Pagination 😁 Emojis

Returns all top level comments for a show. By default, comments are sorted by \`newest\` first. Other sorting options include \`oldest\`, most \`likes\`, most \`replies\`, \`highest\` and \`lowest\` rating from the comment author, and the author's most \`plays\`.

> ### Note
> _If you send OAuth, comments from blocked users will be automatically filtered out._`,
      path: '/comments/:sort',
      method: 'GET',
      pathParams: idParamsSchema.merge(commentsSortParamsSchema),
      query: commentsPageQuerySchema,
      responses: {
        200: commentResponseSchema.array(),
      },
    },
    sentiments: {
      summary: 'Get show sentiments',
      description:
        'Returns sentiment counts for comments and reactions attached to a show.',
      path: '/sentiments',
      method: 'GET',
      pathParams: idParamsSchema,
      responses: {
        200: sentimentsResponseSchema,
      },
    },
    report: {
      summary: 'Report a show',
      description: `#### 🔒 OAuth Required
Report a show for moderator review. Send a \`reason\` and optional \`message\` with additional context. A user can only have one \`pending\` report per show.

| reason | description |
|---|---|
| \`duplicate\` | Duplicate of another show on Trakt |
| \`remove\` | Should be removed from Trakt |
| \`data_refresh\` | Request a full metadata refresh |
| \`metadata\` | Metadata is wrong (title, overview, etc) |
| \`adult\` | Marked as adult when it shouldn't be (or vice versa) |
| \`runtime\` | Runtime is incorrect |
| \`language\` | Not in English |
| \`spam\` | Spam or fake title |
| \`tmdb\` | Should use TMDB as the datasource |
| \`other\` | Anything else (add details in \`message\`) |`,
      path: '/report',
      method: 'POST',
      pathParams: idParamsSchema,
      body: mediaReportRequestSchema,
      responses: {
        201: z.undefined(),
        400: z.undefined(),
        409: z.undefined(),
      },
    },
    episode: EPISODE_LEVEL,
  },
  {
    pathPrefix: '/:id',
  },
);

const GLOBAL_LEVEL = builder.router({
  anticipatedRecommendations: {
    summary: 'Get anticipated show recommendations',
    description: `#### 🔒 OAuth Required 📄 Pagination
Upcoming shows that have not been released yet, ranked for the taste of the user. Returns at most \`100\` results in total. Each result carries a \`score\` and the \`released\` date (\`YYYY-MM-DD\`, or \`null\` when unknown). \`followed_people\` lists the people the user follows who worked on the title, with their \`roles\`, and is empty when there are none.`,
    path: '/recommendations/anticipated',
    method: 'GET',
    metadata: authMetadata('required'),
    query: pageQuerySchema,
    responses: {
      200: anticipatedShowRecommendationResponseSchema.array(),
      401: z.object({ error: z.string() }),
    },
  },
  recommendations: {
    summary: 'Get show recommendations',
    description: `#### 🔒 OAuth Required ✨ Extended Info 🎚 Filters
Show recommendations for the user, each with its \`score\`. Titles the user has watched are left out unless \`ignore_watched=false\`. By default, \`100\` results are returned; send a \`limit\` for up to \`250\`.`,
    path: '/recommendations',
    method: 'GET',
    metadata: authMetadata('required'),
    query: extendedMediaQuerySchema
      .merge(personalizedRecommendationsQuerySchema)
      .merge(mediaFilterParamsSchema)
      .merge(themeQuerySchema),
    responses: {
      200: showRecommendationResponseSchema.array(),
      401: z.object({ error: z.string() }),
    },
  },
  trending: {
    summary: 'Get trending shows',
    description: `#### 📄 Pagination ✨ Extended Info 🎚 Filters

Returns the most watched shows over the last 24 hours. Shows with the most \`watchers\` are returned first.`,
    path: '/trending',
    method: 'GET',
    query: themedFilteredMediaQuerySchema,
    responses: {
      200: showTrendingResponseSchema.array(),
    },
  },
  watched: {
    summary: 'Get the most watched shows',
    description: `#### 📄 Pagination ✨ Extended Info 🎚 Filters

Returns the most watched (unique users) shows in the specified time \`period\`, defaulting to \`weekly\`. All stats are relative to the specific time \`period\`.`,
    path: '/watched/:period',
    method: 'GET',
    query: filteredMediaQuerySchema,
    pathParams: periodParamsSchema,
    responses: {
      200: showWatchedResponseSchema.array(),
    },
  },
  favorited: {
    summary: 'Get the most favorited shows',
    description: `#### 📄 Pagination ✨ Extended Info 🎚 Filters

Returns the most favorited shows in the specified time \`period\`, defaulting to \`weekly\`.`,
    path: '/favorited/:period',
    method: 'GET',
    query: filteredMediaQuerySchema,
    pathParams: periodParamsSchema,
    responses: {
      200: showFavoritedResponseSchema.array(),
    },
  },
  played: {
    summary: 'Get the most played shows',
    description: `#### 📄 Pagination ✨ Extended Info 🎚 Filters

Returns the most played shows in the specified time \`period\`, defaulting to \`weekly\`.`,
    path: '/played/:period',
    method: 'GET',
    query: filteredMediaQuerySchema,
    pathParams: periodParamsSchema,
    responses: {
      200: showWatchedResponseSchema.array(),
    },
  },
  collected: {
    summary: 'Get the most collected shows',
    description: `#### 📄 Pagination ✨ Extended Info 🎚 Filters

Returns the most collected shows in the specified time \`period\`, defaulting to \`weekly\`.`,
    path: '/collected/:period',
    method: 'GET',
    query: filteredMediaQuerySchema,
    pathParams: periodParamsSchema,
    responses: {
      200: showWatchedResponseSchema.array(),
    },
  },
  updates: {
    summary: 'Get recently updated shows',
    description:
      'Returns all shows updated since the specified UTC date. We recommend storing the latest `updated_at` locally and using it for the next request.',
    path: '/updates/:start_date',
    method: 'GET',
    pathParams: startDateParamsSchema,
    query: extendedMediaQuerySchema.merge(pageQuerySchema),
    responses: {
      200: showUpdatedResponseSchema.array(),
    },
  },
  updatedIds: {
    summary: 'Get recently updated show Trakt IDs',
    description:
      'Returns Trakt IDs for shows updated since the specified UTC date.',
    path: '/updates/id/:start_date',
    method: 'GET',
    pathParams: startDateParamsSchema,
    query: pageQuerySchema,
    responses: {
      200: z.number().int().array(),
    },
  },
  anticipated: {
    summary: 'Get the most anticipated shows',
    description: `#### 📄 Pagination ✨ Extended Info 🎚 Filters

Returns the most anticipated shows based on the number of lists a show appears on.`,
    path: '/anticipated',
    method: 'GET',
    query: themedFilteredMediaQuerySchema,
    responses: {
      200: showAnticipatedResponseSchema.array(),
    },
  },
  popular: {
    summary: 'Get popular shows',
    description: `#### 📄 Pagination ✨ Extended Info 🎚 Filters

Returns the most popular shows. Popularity is calculated using the rating percentage and the number of ratings.`,
    path: '/popular',
    method: 'GET',
    query: themedFilteredMediaQuerySchema,
    responses: {
      200: showResponseSchema.array(),
    },
  },
});

/** ts-rest contract for the `shows` endpoints. */
export const shows = builder.router(
  {
    ...ENTITY_LEVEL,
    ...GLOBAL_LEVEL,
  },
  {
    pathPrefix: '/shows',
  },
);

/** The show id parameters. */
export type ShowIdParams = z.infer<typeof idParamsSchema>;

export { showResponseSchema };
/** The show response payload. */
export type ShowResponse = z.infer<typeof showResponseSchema>;

export { showProgressResponseSchema };
/** The show progress response payload. */
export type ShowProgressResponse = z.infer<typeof showProgressResponseSchema>;

export { showCollectionProgressResponseSchema };
/** The show collection progress response payload. */
export type ShowCollectionProgressResponse = z.infer<
  typeof showCollectionProgressResponseSchema
>;

export { showQueryParamsSchema };
/** The show query parameters. */
export type ShowQueryParams = z.infer<typeof showQueryParamsSchema>;

export { showTrendingResponseSchema };
/** The show trending response payload. */
export type ShowTrendingResponse = z.infer<typeof showTrendingResponseSchema>;

export { showWatchedResponseSchema };
/** The show watched response payload. */
export type ShowWatchedResponse = z.infer<typeof showWatchedResponseSchema>;

export { showFavoritedResponseSchema };
/** The show favorited response payload. */
export type ShowFavoritedResponse = z.infer<typeof showFavoritedResponseSchema>;

/** The show stats response payload. */
export type ShowStatsResponse = z.infer<typeof showStatsResponseSchema>;

export { showAnticipatedResponseSchema };
/** The show anticipated response payload. */
export type ShowAnticipatedResponse = z.infer<
  typeof showAnticipatedResponseSchema
>;

/** The show certification entry response payload. */
export type ShowCertificationEntryResponse = z.infer<
  typeof showCertificationEntryResponseSchema
>;

/** The show certification response payload. */
export type ShowCertificationResponse = z.infer<
  typeof showCertificationResponseSchema
>;

export { seasonResponseSchema };
/** The seasons response payload. */
export type SeasonsResponse = z.infer<typeof seasonResponseSchema>[];

export { episodeParamsSchema };

export { seasonParamsSchema };

export { mediaReportRequestSchema };
/** The media report request payload. */
export type MediaReportRequest = z.infer<typeof mediaReportRequestSchema>;

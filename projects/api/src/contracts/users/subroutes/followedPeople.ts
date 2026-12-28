import { authMetadata, builder } from '../../_internal/builder.ts';
import { pageQuerySchema } from '../../_internal/request/pageQuerySchema.ts';
import { z } from '../../_internal/z.ts';
import { followedPersonResponseSchema } from '../../people/schema/response/followedPersonResponseSchema.ts';
import { followedPersonTitleResponseSchema } from '../../people/schema/response/followedPersonTitleResponseSchema.ts';
import { personFollowForbiddenResponseSchema } from '../../people/schema/response/personFollowErrorResponseSchema.ts';

/** ts-rest contract for the followed people endpoints. */
export const followedPeople = builder.router(
  {
    all: {
      summary: 'Get followed people',
      description: `#### 🔥 VIP Only 🔒 OAuth Required
Returns the actors, directors, writers and creators the user follows, newest first. For followed users, use \`/users/:id/following\`.`,
      path: '/',
      method: 'GET',
      responses: {
        200: followedPersonResponseSchema.array(),
        401: z.undefined(),
        403: personFollowForbiddenResponseSchema,
      },
    },
    titles: {
      summary: 'Get upcoming titles from followed people',
      description: `#### 🔥 VIP Only 🔒 OAuth Required 📄 Pagination
Returns movies and shows that are not out yet and have a followed person acting, directing, writing or creating. Soonest first, titles with no date last. \`people\` holds everyone the user follows on that title and what they do on it.`,
      path: '/titles',
      method: 'GET',
      query: pageQuerySchema,
      responses: {
        200: followedPersonTitleResponseSchema.array(),
        401: z.undefined(),
        403: personFollowForbiddenResponseSchema,
      },
    },
  },
  {
    pathPrefix: '/me/following/people',
    metadata: authMetadata('required'),
  },
);

import { expect, test } from 'bun:test';

import {
  followedPersonResponseSchema,
  followedPersonTitleResponseSchema,
  recommendedPeopleResponseSchema,
  traktContract,
} from '../../index.ts';

const person = {
  name: 'Danny Boyle',
  ids: { trakt: 1, slug: 'danny-boyle', imdb: null, tmdb: 2 },
};
const movie = {
  title: 'Antarctica',
  year: null,
  ids: { trakt: 3, slug: 'antarctica' },
};

test('followedPersonResponseSchema: rejects a date that cannot be parsed', () => {
  const parse = (followed_at: string) =>
    followedPersonResponseSchema.safeParse({ followed_at, person }).success;

  expect(parse('2026-12-28T16:08:56.000Z')).toBe(true);
  expect(parse('yesterday')).toBe(false);
});

test('followedPersonTitleResponseSchema: takes a movie or a show', () => {
  const people = [{ person, roles: ['directing', 'writing'] }];
  const parse = (item: unknown) =>
    followedPersonTitleResponseSchema.safeParse(item).success;

  expect(parse({ type: 'movie', movie, people })).toBe(true);
  expect(parse({ type: 'show', show: movie, people })).toBe(true);
  expect(parse({ type: 'episode', people })).toBe(false);
  expect(parse({ type: 'movie', movie })).toBe(false);
});

test('recommendedPeopleResponseSchema: parses a popular list', () => {
  const parsed = recommendedPeopleResponseSchema.parse({
    source: 'popular',
    people: [
      {
        person,
        role: 'directing',
        watched_count: 0,
        titles: [{ type: 'movie', movie }],
      },
    ],
  });

  expect(parsed.people[0]?.watched_count).toBe(0);
});

test('follow routes: live where the server serves them', () => {
  const { people, recommendations, users } = traktContract;

  expect(people.follow.path).toBe('/people/:id/follow');
  expect(people.unfollow.method).toBe('DELETE');
  expect(recommendations.people.recommend.path).toBe(
    '/recommendations/people/',
  );
  expect(recommendations.people.hide.path).toBe(
    '/recommendations/people/:id/hide',
  );
  expect(users.followedPeople.titles.path).toBe(
    '/users/me/following/people/titles',
  );
});

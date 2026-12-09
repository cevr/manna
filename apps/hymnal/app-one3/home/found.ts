import type { HymnText } from '~/hymns/hymns';

/** What the home list shows for `query`: every hymn while it is empty, else what `find` finds, and what it says when nothing is found. */
export const foundOf = (
  query: string,
  all: ReadonlyArray<HymnText>,
  find: (query: string) => ReadonlyArray<HymnText>,
) => ({
  hymns: listedFor(query, all, find),
  empty: `No hymn matches “${query}”.`,
});

const listedFor = (
  query: string,
  all: ReadonlyArray<HymnText>,
  find: (query: string) => ReadonlyArray<HymnText>,
) => {
  if (isBrowsing(query)) return all;
  return find(query);
};

/** Whether `query` asks for nothing, so the list is the whole hymnal. */
export const isBrowsing = (query: string) => query.trim() === '';

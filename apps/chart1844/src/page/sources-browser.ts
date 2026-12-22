import { Effect, Option } from 'effect';
import { FetchHttpClient } from 'effect/http';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';

import { paragraphNamed, type Paragraph } from '../sources.ts';
import { entryById, type Cited } from './records.ts';
import { fetchSource } from './source-fetch.ts';

/** Where each source file is served, by its work: the page carries these addresses and no file's text. */
const addresses = new Map(
  Object.entries(
    import.meta.glob<string>('../../sources/corpus/*.txt', {
      query: '?url&no-inline',
      import: 'default',
      eager: true,
    }),
  ).map(([path, address]) => [path.replace(/^.*\/|\.txt$/g, ''), address] as const),
);

/**
 * The paragraphs of a work's source file, fetched when one of them is first shown and kept for
 * the life of the page, so every other paragraph of the work opens without a fetch. Refreshing a
 * failed one fetches again.
 */
export const sourceOf = Atom.family((work: string) =>
  Atom.make(
    Effect.fromNullishOr(addresses.get(work)).pipe(
      Effect.flatMap((address) => fetchSource(new URL(address, document.baseURI).href)),
      Effect.tapError((error) =>
        Effect.logWarning(`source.fetch.failed work=${work} error=${error._tag}`),
      ),
      Effect.provide(FetchHttpClient.layer),
    ),
  ).pipe(Atom.keepAlive),
);

/** A cited paragraph as the page has it: on its way, here, or not come. */
export type Arrival =
  | { readonly _tag: 'loading' }
  | { readonly _tag: 'loaded'; readonly paragraph: Paragraph }
  | { readonly _tag: 'failed' };

const arrivalIn = (
  result: AsyncResult.AsyncResult<ReadonlyArray<Paragraph>, unknown>,
  ref: string,
): Arrival =>
  Option.match(
    Option.flatMap(AsyncResult.value(result), (paragraphs) => paragraphNamed(paragraphs, ref)),
    {
      onSome: (paragraph) => ({ _tag: 'loaded', paragraph }),
      onNone: () => {
        if (result.waiting || AsyncResult.isInitial(result)) return { _tag: 'loading' };
        return { _tag: 'failed' };
      },
    },
  );

/** A paragraph a record cites, and how far it has come. */
export interface Arriving {
  readonly cited: Cited;
  readonly arrival: Arrival;
}

/** Every paragraph the record `id` cites, in its order, each as the page has it; reading it fetches their works. */
export const arrivingOf = Atom.family((id: string) =>
  Atom.make((get): ReadonlyArray<Arriving> =>
    Option.match(entryById(id), {
      onNone: () => [],
      onSome: (entry) =>
        entry.cited.map((cited) => ({
          cited,
          arrival: arrivalIn(get(sourceOf(cited.work)), cited.ref),
        })),
    }),
  ),
);

/** What a screen reader is told of a set of paragraphs as a whole: one sentence, however many they are. */
const sentenceOf = (all: ReadonlyArray<Arriving>): string => {
  const count = (tag: Arrival['_tag']) => all.filter((each) => each.arrival._tag === tag).length;
  if (all.length === 0) return '';
  if (count('loading') > 0) return 'Fetching the source paragraphs.';
  if (count('failed') > 0)
    return `${String(count('failed'))} of ${String(all.length)} source paragraphs did not load.`;
  return 'The source paragraphs have loaded.';
};

/** How long the live region stands empty, so that its first words are a change and are read out. */
const REGION_SETTLES = '150 millis';

/** The words of the reader's live region while the sources of the record `id` are shown; none for no record. */
export const announcementOf = Atom.family((id: string) => {
  const settled = Atom.make(Effect.sleep(REGION_SETTLES));
  return Atom.make((get): string => {
    const sentence = sentenceOf(get(arrivingOf(id)));
    if (!AsyncResult.isSuccess(get(settled))) return '';
    return sentence;
  });
});

/** Where a paragraph is read on egwwritings.org. */
export const paragraphUrl = (paragraph: Paragraph) =>
  `https://egwwritings.org/read?panels=p${paragraph.id}`;

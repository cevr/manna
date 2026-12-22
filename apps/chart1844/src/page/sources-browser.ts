import { Option } from 'effect';
import * as Atom from 'effect/reactivity/Atom';

import type { Cited } from '../records/body.ts';
import { paragraphNamed, paragraphsOf, type Paragraph } from '../sources.ts';
import { bodyOf } from './bodies-browser.ts';
import { announced, arrivalOf, arrived, onDemand, type Arrival } from './loader.ts';

export type { Cited } from '../records/body.ts';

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

/** The paragraphs of a work's source file, fetched when one of them is first shown. */
export const sourceOf = onDemand('source', addresses, (text) =>
  Option.liftPredicate(paragraphsOf(text), (paragraphs) => paragraphs.length > 0),
);

/** A paragraph a record cites, and how far it has come. */
export interface Arriving {
  readonly cited: Cited;
  readonly arrival: Arrival<Paragraph>;
}

/** Every paragraph the record `id` cites, in its order, each as the page has it; reading it fetches their works. */
export const arrivingOf = Atom.family((id: string) =>
  Atom.make((get): ReadonlyArray<Arriving> =>
    Option.match(arrived(get(bodyOf(id))), {
      onNone: () => [],
      onSome: (body) =>
        body.cited.map((cited) => ({
          cited,
          arrival: arrivalOf(get(sourceOf(cited.work)), (paragraphs) =>
            paragraphNamed(paragraphs, cited.ref),
          ),
        })),
    }),
  ),
);

/** What a screen reader is told of a set of paragraphs as a whole: one sentence, however many they are. */
const sentenceOfAll = (all: ReadonlyArray<Arriving>): string => {
  const count = (tag: Arrival<Paragraph>['_tag']) =>
    all.filter((each) => each.arrival._tag === tag).length;
  if (all.length === 0) return '';
  if (count('loading') > 0) return 'Fetching the source paragraphs.';
  if (count('failed') > 0)
    return `${String(count('failed'))} of ${String(all.length)} source paragraphs did not load.`;
  return 'The source paragraphs have loaded.';
};

/** The words of the reader's live region while the sources of the record `id` are shown. */
export const sourcesAnnouncement = Atom.family((id: string) =>
  announced(Atom.make((get) => sentenceOfAll(get(arrivingOf(id))))),
);

/** Where a paragraph is read on egwwritings.org. */
export const paragraphUrl = (paragraph: Paragraph) =>
  `https://egwwritings.org/read?panels=p${paragraph.id}`;

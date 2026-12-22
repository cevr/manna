import { Match, Option } from 'effect';

import type { Furrow } from '../home';
import { passageReference, type Range } from '../passages';

/** What a list view's `Remove this list` takes away, named as its ask names it: a held passage by its range, or a planted Handbook list by its id. */
export type Removal =
  | { readonly _tag: 'Passage'; readonly name: string; readonly range: Range }
  | { readonly _tag: 'Handbook'; readonly name: string; readonly id: string };

/** The removal a list view's `Remove this list` offers, by its furrow's source: a passage named by its reference, a Handbook list by its title, and none for any other furrow. */
export const removalOf = (furrow: Furrow): Option.Option<Removal> =>
  Match.value(furrow.source).pipe(
    Match.tagsExhaustive({
      Own: () => Option.none<Removal>(),
      Passage: ({ range }) =>
        Option.some<Removal>({ _tag: 'Passage', name: passageReference(range), range }),
      Collection: () => Option.none<Removal>(),
      Handbook: ({ id }) => Option.some<Removal>({ _tag: 'Handbook', name: furrow.title, id }),
    }),
  );

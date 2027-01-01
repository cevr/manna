/**
 * What home shows, decided apart from any screen: the field, its lists and
 * its single verses, the Today card, and what a tap on a verse starts, over
 * the garden read, the reader's passages, the collections taught, the
 * session and the greeting. Every rule is `src/home`'s, as v2's root joins
 * them.
 */

import { Option } from 'effect';
import passage from 'virtual:heartseed-passage';

import { fieldOf, type Field, type FieldPassage } from '~/field';
import { ownPassagesOf } from '~/first/verse';
import type { GardenView, ReadGarden } from '~/garden';
import {
  fieldPassagesWith,
  type Furrow,
  furrowsOf,
  type Greeting,
  readyOf,
  type SinglePlant,
  singlesOf,
} from '~/home';
import { startOf } from '~/home/start';
import { type TodayCard, todayOf } from '~/home/today';
import { singleVersesOf } from '~/lists';
import { type PassagesView, singlesHeld } from '~/passages';
import type { Collection } from '~/promises';
import { fieldPassagesOf } from '~/promises/taught';
import type { SessionView } from '~/session/service';

/** The passages the field shows first: the app's own verse, alone. */
export const OWN: ReadonlyArray<FieldPassage> = ownPassagesOf(passage.reference);

/** The services' views home reads, each none until its first answer. */
export interface Views {
  readonly garden: Option.Option<GardenView>;
  readonly passages: Option.Option<PassagesView>;
  readonly taught: Option.Option<ReadonlyArray<Collection>>;
  readonly session: Option.Option<SessionView>;
  readonly greeting: Option.Option<Greeting>;
}

/** Everything home draws. */
export interface Shown {
  readonly field: Field;
  readonly furrows: ReadonlyArray<Furrow>;
  readonly singles: ReadonlyArray<SinglePlant>;
  readonly passages: PassagesView;
  readonly greeting: Greeting;
  readonly card: TodayCard;
  /** Whether a tap on a verse starts it. */
  readonly starts: (verse: string) => boolean;
}

/** The garden once a read of it completed. */
export const readOf = (garden: Option.Option<GardenView>): Option.Option<ReadGarden> =>
  Option.filter(garden, (view): view is ReadGarden => view._tag === 'Read');

/** What home shows over `views`: none until all of them have answered and, with the passages read, the plan is made, so no frame claims a history not read or a day not planned. */
export const shownOf = (views: Views): Option.Option<Shown> =>
  Option.all({ ...views, garden: readOf(views.garden) }).pipe(
    Option.filter(
      ({ passages, session }) => passages._tag === 'Unread' || Option.isSome(session.plan),
    ),
    Option.map(({ garden, passages, taught, session, greeting }): Shown => {
      const lists = fieldPassagesOf(OWN, passages, taught);
      const singles = singleVersesOf(OWN, passages);
      const ready = readyOf(session.plan, garden);
      return {
        field: fieldOf(garden, fieldPassagesWith(lists, singles)),
        furrows: furrowsOf(garden, lists, ready),
        singles: singlesOf(garden, lists, singles, singlesHeld(passages), ready),
        passages,
        greeting,
        card: todayOf(session, garden, passages._tag === 'Unread'),
        starts: (verse) => Option.isSome(startOf(session, garden, verse)),
      };
    }),
  );

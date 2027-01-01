/** What home's probe tells, as text (`HomeProbe.tsx`). */

import { Array as Arr, Match, Option } from 'effect';

import type { ReadGarden } from '~/garden';
import { countsOf } from '~/session';
import { shownOf } from '~/session/run';
import type { SessionView } from '~/session/service';
import { SHELVES, type Shelf } from '~/shelves';

import type { Shown } from './known';

/** How many of `all` icons loaded, then those that failed, when any did. */
export const iconLines = (
  all: number,
  loaded: ReadonlySet<string>,
  failed: ReadonlySet<string>,
): ReadonlyArray<string> => [
  `icons loaded ${loaded.size} of ${all}`,
  ...Arr.match([...failed], {
    onEmpty: () => [],
    onNonEmpty: (keys) => [`icons failed ${keys.join(', ')}`],
  }),
];

/** A shelf's title, icon and note, then how many lists it holds, or `chooser` for the whole Bible. */
const shelfLine = ({ title, icon, note, source }: Shelf) => {
  const offers = Match.value(source).pipe(
    Match.tagsExhaustive({
      Bible: () => 'chooser',
      Lists: ({ lists }) => `${lists.length} lists`,
    }),
  );
  return `shelf ${title} · ${icon} · ${note} · ${offers}`;
};

/** The probe's lines after its icons. */
export const probeLines = ({
  garden,
  session,
  shown,
}: {
  readonly garden: ReadGarden;
  readonly session: SessionView;
  readonly shown: Pick<Shown, 'furrows' | 'singles'>;
}): ReadonlyArray<string> => [
  `counts ${Option.match(session.plan, {
    onNone: () => 'none',
    onSome: (plan) => countsOf(plan, garden),
  })}`,
  ...shown.furrows.flatMap((furrow) => [
    `furrow ${furrow.title} · ${furrow.kind} · ${furrow.icon} · ${furrow.caption}`,
    ...furrow.plants.map((plant) => `plant ${plant.label}`),
  ]),
  ...shown.singles.map((plant) => `single ${plant.label}`),
  `lists ${shown.furrows.length}`,
  `shelves ${SHELVES.length}`,
  ...SHELVES.map(shelfLine),
  Option.match(Arr.head(session.visit), {
    onNone: () => 'visit none',
    onSome: ({ item }) => `visit ${item.reference} fresh ${item.fresh}`,
  }),
  Match.value(shownOf(session, Option.some(garden))).pipe(
    Match.tagsExhaustive({
      Unplanned: () => 'today shows Unplanned',
      Item: ({ piece }) => `today shows ${piece.reference}`,
      Done: () => 'today shows Done',
    }),
  ),
];

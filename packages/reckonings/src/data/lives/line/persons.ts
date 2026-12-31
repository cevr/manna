import { Option } from 'effect';

import { lives } from '../lives.ts';
import type { AxisYear } from '../schema.ts';
import { birth } from './birth.ts';
import { israel } from './israel.ts';
import { reigns } from './reigns.ts';
import type { Genealogy, Named, NameAt, PersonLink } from './schema.ts';

/** The year each record on the axis begins, by the link that names it: a birth, or the first year of a reign. */
const begins: ReadonlyMap<string, AxisYear> = new Map([
  ...lives.flatMap((life) =>
    Option.toArray(Option.fromUndefinedOr(life.born)).map(
      (born) => [`life:${life.id}`, born] as const,
    ),
  ),
  ...[...reigns, ...israel].map((reign) => [`reign:${reign.id}`, reign.from] as const),
  [`birth:${birth.id}`, birth.at] as const,
]);

/** The year a linked person's record begins, or none for a link that names no record with a year. */
export const beginsAt = (link: PersonLink): Option.Option<AxisYear> =>
  Option.fromUndefinedOr(begins.get(`${link.to}:${link.id}`));

/** A name of a genealogy with its verse. */
export type Placed = Named & NameAt;

/** Every name of a genealogy in order, with its verse. */
export const namesOf = (genealogy: Genealogy): ReadonlyArray<Placed> =>
  genealogy.verses.flatMap((verse) =>
    verse.names.map((named) => ({ ...named, ref: verse.scripture.ref })),
  );

/** Names with no year, in order, between the two dated persons they stand between. */
export type UndatedRun = {
  readonly after: Placed;
  readonly names: ReadonlyArray<Placed>;
  readonly before: Placed;
};

/** Each stretch of a genealogy with no year, between the dated names on its two sides. */
export const undatedRuns = (genealogy: Genealogy): ReadonlyArray<UndatedRun> => {
  const names = namesOf(genealogy);
  const dated = names
    .map((named, index) => ({ named, index }))
    .filter(({ named }) => Option.isSome(Option.fromUndefinedOr(named.person)));
  return dated.flatMap((after, at) => {
    const before = dated[at + 1];
    if (!before || before.index === after.index + 1) return [];
    return [
      {
        after: after.named,
        names: names.slice(after.index + 1, before.index),
        before: before.named,
      },
    ];
  });
};

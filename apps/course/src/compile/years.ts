/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is refused on the spot. */
/**
 * The years drawn to scale. A date is written once, in the lesson of `course.md` that has it, as
 * `[[year:babylon-falls|538 B.C.]]`; `garden/years.md` names the two a period runs between, and
 * where a bar begins and how long it is are worked out from them here.
 */
import { Effect, Schema } from 'effect';

import type { Years } from '../content/schema.ts';
import { type Line, linesOf, refuse, sectionsOf } from './source.ts';

/** A year on a line with no year zero in it: 1 B.C. is 0, and A.D. 1, the year after it, is 1. */
export const placeOf = (said: string): number => {
  const [, before, after] = /^(?:(\d+) B\.C\.|(?:A\.D\. )?(\d+))$/.exec(said) ?? [];
  if (before !== undefined) return 1 - Number(before);
  return Number(after);
};

/** A year as a lesson writes it: with its era, which only one of four figures may leave out. */
const isYear = Schema.is(
  Schema.String.check(Schema.isPattern(/^(?:[1-9]\d* B\.C\.|A\.D\. [1-9]\d*|[1-9]\d{3})$/)),
);

/** Two years as one stretch, an era they share said once. */
const stretchOf = (from: string, to: string) => {
  const isBefore = from.endsWith(' B.C.') && to.endsWith(' B.C.');
  return `${[from, from.replace(' B.C.', '')][Number(isBefore)] ?? from}–${[to, to.replace('A.D. ', '')][Number(from.startsWith('A.D. '))] ?? to}`;
};

/** The course's dated years, by name. */
const datesOf = Effect.fn('years.dates')(function* (lines: ReadonlyArray<Line>) {
  const dates = new Map<string, string>();
  for (const line of lines)
    for (const [, name = '', said = ''] of line.text.matchAll(
      /\[\[year:([\w-]+)(?:\|([^\]]*))?\]\]/g,
    )) {
      if (dates.has(name)) return yield* refuse(line, `the year "${name}" is dated twice`);
      if (!isYear(said))
        return yield* refuse(line, `"${said}" is not a year with its era, as "538 B.C." is`);
      dates.set(name, said);
    }
  return dates;
});

const PERIOD = /^- ([^:]+): ([\w-]+) to ([\w-]+), \[\[lesson:(\d+)\]\]$/;

/** The round years an axis names between its two ends. */
const ROUND = ['A.D. 1', '1000'];

/** The periods of `periods`, each held to two dates of `course` and set on one scale from the first year to the last. */
export const readYears = Effect.fn('years.read')(function* (
  course: string,
  file: string,
  periods: string,
) {
  const dates = yield* datesOf(linesOf('course.md', course));
  const groups = yield* Effect.forEach(
    sectionsOf(linesOf(file, periods), [2]).sections,
    (section) =>
      Effect.map(
        Effect.forEach(
          section.lines.filter((line) => line.text.startsWith('- ')),
          Effect.fn('years.period')(function* (line) {
            const [, name, first = '', last = '', lesson] = PERIOD.exec(line.text) ?? [];
            if (name === undefined)
              return yield* refuse(line, 'a period is "- Name: year to year, [[lesson:N]]"');
            const from = dates.get(first);
            const to = dates.get(last);
            if (from === undefined || to === undefined)
              return yield* refuse(
                line,
                `the course has no date for "${[first, last].find((each) => !dates.has(each)) ?? ''}"`,
              );
            const length = placeOf(to) - placeOf(from);
            if (length <= 0) return yield* refuse(line, `${name} ends before it begins`);
            return { name, from, to, length, lesson: Number(lesson) };
          }),
        ),
        (all) => ({ title: section.title, all }),
      ),
  );
  const all = groups.flatMap((group) => group.all);
  const ends = all
    .flatMap(({ from, to }) => [from, to])
    .toSorted((a, b) => placeOf(a) - placeOf(b));
  const [first] = ends;
  const last = ends.at(-1);
  if (first === undefined || last === undefined)
    return yield* refuse({ file, line: 1 }, 'there is no period to draw');
  const start = placeOf(first);
  const years: Years = {
    span: placeOf(last) - start,
    ticks: [
      first,
      ...ROUND.filter((year) => placeOf(year) > start && placeOf(year) < placeOf(last)),
      last,
    ].map((year) => ({ year, at: placeOf(year) - start })),
    groups: groups.map(({ title, all: own }) => ({
      title,
      periods: own.map(({ name, from, to, length, lesson }) => ({
        name,
        dates: stretchOf(from, to),
        start: placeOf(from) - start,
        length,
        lesson,
      })),
    })),
  };
  return years;
});

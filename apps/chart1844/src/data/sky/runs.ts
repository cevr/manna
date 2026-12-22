import type { Sources } from '../../corpus.ts';
import type { Work } from '../../schema.ts';
import type { Quote, Reading } from './schema.ts';
import { unless } from '../lives/check.ts';
import { witnessName } from './speakers.ts';

/** How many words in a row, the same in two writers, are the earlier writer's words in the later one's mouth. */
const RUN = 12;

const runsOf = (text: string): ReadonlyArray<string> => {
  const words = text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ');
  return words
    .slice(0, Math.max(0, words.length - RUN + 1))
    .map((_, index) => words.slice(index, index + RUN).join(' '));
};

/** The first run of words two texts have in common, or none. */
const sharedRun = (left: ReadonlySet<string>, right: ReadonlyArray<string>) =>
  right.filter((run) => left.has(run)).slice(0, 1);

/**
 * What is wrong between quotations that say the same twelve words in a row: two speakers of them, where no reading
 * names the other's paragraph as the `same` words; and an author said to speak for himself in words another pulled work,
 * not known to be later, already has. A reading whose words an earlier work has names one
 * paragraph there as the `same`, and that paragraph is held to have such a run too.
 */
export const runProblems = (
  spoken: ReadonlyArray<readonly [string, Quote]>,
  readings: ReadonlyArray<Reading>,
  sources: Sources,
  works: ReadonlyArray<Work>,
): ReadonlyArray<string> => {
  const quotes = spoken.map(([id, quote]) => {
    const runs = runsOf(quote.text);
    return { id, quote, runs, has: new Set(runs) };
  });
  const paragraphs = [...sources.byWork].flatMap(([work, all]) =>
    all.map(({ ref, text }) => ({ work, ref, runs: new Set(runsOf(text)) })),
  );
  const yearOf = new Map(works.map((work) => [work.id, work.year]));
  const later = (other: string, own: string) =>
    (yearOf.get(other) ?? 0) > (yearOf.get(own) ?? Number.POSITIVE_INFINITY);
  const joined = (one: Quote, other: Quote) =>
    readings.some(
      ({ refs, same, work }) =>
        work === one.work &&
        refs.includes(one.ref) &&
        same?.work === other.work &&
        same.ref === other.ref,
    );
  return [
    ...quotes.flatMap((one, index) =>
      quotes
        .slice(index + 1)
        .filter(
          ({ quote }) =>
            witnessName(quote.by) !== witnessName(one.quote.by) &&
            !joined(quote, one.quote) &&
            !joined(one.quote, quote),
        )
        .flatMap((other) =>
          sharedRun(one.has, other.runs).map(
            (run) =>
              `${one.quote.ref} by ${one.quote.by} and ${other.quote.ref} by ${other.quote.by}: "${run}"`,
          ),
        ),
    ),
    ...quotes
      .filter(({ quote }) => !quote.quotedIn)
      .flatMap(({ id, quote, runs }) =>
        paragraphs
          .filter(({ work }) => work !== quote.work && !later(work, quote.work))
          .flatMap((paragraph) =>
            sharedRun(paragraph.runs, runs).map(
              (run) => `${id} ${quote.ref} by ${quote.by}: ${paragraph.ref} has "${run}"`,
            ),
          ),
      ),
    ...readings.flatMap((reading) => {
      const { refs, same, work } = reading;
      const read = (
        reading.says ??
        quotes
          .filter(({ quote }) => quote.work === work && refs.includes(quote.ref))
          .map(({ quote }) => quote.text)
      ).map(runsOf);
      const printed = paragraphs.filter(
        (each) =>
          each.work !== work &&
          !later(each.work, work) &&
          read.some((runs) => sharedRun(each.runs, runs).length > 0),
      );
      const named = printed.some((each) => each.work === same?.work && each.ref === same.ref);
      return unless(
        named || printed.length === 0,
        `${refs.join(', ')} read as ${reading.by}: the same words stand in ${printed.map(({ ref }) => ref).join(', ')}, and the reading names none of them`,
      );
    }),
    ...readings.flatMap(({ refs, same, work }) => {
      if (!same) return [];
      const found = paragraphs
        .filter((each) => each.work === same.work && each.ref === same.ref)
        .some(({ runs }) =>
          quotes.some(
            (each) =>
              each.quote.work === work &&
              refs.includes(each.quote.ref) &&
              sharedRun(runs, each.runs).length > 0,
          ),
        );
      return unless(found, `${refs.join(', ')}: ${same.ref} does not say the same words`);
    }),
  ];
};

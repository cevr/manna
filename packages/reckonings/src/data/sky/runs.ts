import { Array as Arr, Option } from 'effect';

import type { Sources } from '../../corpus.ts';
import type { Work } from '../../schema.ts';
import { paragraphNamed, quotedIn } from '../../sources.ts';
import type { Cites, Neighbour, Quote, Reading } from './schema.ts';
import { unless } from '../lives/check.ts';
import { witnessName } from './speakers.ts';

/** How many words in a row, the same in two writers, are the earlier writer's words in the later one's mouth. */
const RUN = 12;

const wordsOf = (text: string): ReadonlyArray<string> =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .match(/[a-z0-9]+/g) ?? [];

const runsOf = (text: string): ReadonlyArray<string> => {
  const words = wordsOf(text);
  return words
    .slice(0, Math.max(0, words.length - RUN + 1))
    .map((_, index) => words.slice(index, index + RUN).join(' '));
};

/** Reads the runs of a text that are among `wanted`. A run is joined only where its first and last words are those of a wanted one. */
const runsAmong = (wanted: ReadonlySet<string>) => {
  const firsts = new Set([...wanted].map((run) => run.slice(0, run.indexOf(' '))));
  const lasts = new Set([...wanted].map((run) => run.slice(run.lastIndexOf(' ') + 1)));
  return (text: string): ReadonlySet<string> => {
    const words = wordsOf(text);
    const found = new Set<string>();
    for (const [index, last] of words.slice(RUN - 1).entries()) {
      if (!lasts.has(last) || !firsts.has(words[index] ?? '')) continue;
      const run = words.slice(index, index + RUN).join(' ');
      if (wanted.has(run)) found.add(run);
    }
    return found;
  };
};

/** The issue a paragraph of a paper stands in, or the paragraph's own reference in a book. */
const issueOf = (ref: string) => ref.replace(/, page .*$/, '');

/** The first run of words two texts have in common, or none. */
const sharedRun = (left: ReadonlySet<string>, right: ReadonlyArray<string>) =>
  Option.toArray(Arr.findFirst(right, (run) => left.has(run)));

/**
 * What is wrong between quotations that say the same twelve words in a row: two speakers of them, where no reading
 * names the other's paragraph as the `same` words; and an author said to speak for himself in words another pulled work,
 * not known to be later, already has. A reading whose words an earlier work has names one
 * paragraph there as the `same`, and that paragraph is held to have such a run too. The one named is not known to be
 * later than the reading's own work, nor than another print of the words: by the years of the works, or, for a work with
 * no year, by an issue we hold that cites it.
 */
export const runProblems = (
  spoken: ReadonlyArray<readonly [string, Quote]>,
  readings: ReadonlyArray<Reading>,
  sources: Sources,
  works: ReadonlyArray<Work>,
  citing: ReadonlyArray<Cites>,
): ReadonlyArray<string> => {
  const quotes = spoken.map(([id, quote]) => {
    const runs = runsOf(quote.text);
    return { id, quote, runs, has: new Set(runs), witness: witnessName(quote.by) };
  });
  const holders = new Map<string, Array<number>>();
  for (const [index, { has }] of quotes.entries())
    for (const run of has) holders.set(run, [...(holders.get(run) ?? []), index]);
  const among = runsAmong(
    new Set([
      ...quotes.flatMap(({ runs }) => runs),
      ...readings.flatMap(({ says = [] }) => says.flatMap(runsOf)),
    ]),
  );
  const paragraphs = [...sources.byWork].flatMap(([work, all]) =>
    all
      .map(({ ref, text }) => ({ work, ref, runs: among(text) }))
      .filter(({ runs }) => runs.size > 0),
  );
  const yearOf = new Map(works.map((work) => [work.id, work.year]));
  const later = (other: string, own: string) =>
    (yearOf.get(other) ?? 0) > (yearOf.get(own) ?? Number.POSITIVE_INFINITY);
  const before = (one: Neighbour, other: Neighbour) =>
    later(other.work, one.work) ||
    citing.some(
      ({ by, work }) =>
        work === one.work && by.work === other.work && issueOf(by.ref) === issueOf(other.ref),
    );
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
      [...new Set(one.runs.flatMap((run) => holders.get(run) ?? []))]
        .filter((at) => at > index)
        .toSorted((a, b) => a - b)
        .flatMap((at) => quotes.slice(at, at + 1))
        .filter(
          ({ quote, witness }) =>
            witness !== one.witness && !joined(quote, one.quote) && !joined(one.quote, quote),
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
      ).concat(
        [same ?? []]
          .flat()
          .flatMap((one) => [
            ...unless(
              !later(one.work, work),
              `${refs.join(', ')}: ${one.ref} is later than ${work}, and is named as the same words`,
            ),
            ...printed
              .filter((each) => before(each, one))
              .map((each) => `${refs.join(', ')}: ${one.ref} is named, and ${each.ref} is earlier`),
          ]),
      );
    }),
    ...citing.flatMap(({ by, text, work }) =>
      unless(
        Option.exists(paragraphNamed(sources.byWork.get(by.work) ?? [], by.ref), (paragraph) =>
          quotedIn(paragraph.text, text),
        ) && works.some((each) => each.id === work && !('year' in each)),
        `${work}: has a year, or "${text}" is not in ${by.ref}`,
      ),
    ),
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

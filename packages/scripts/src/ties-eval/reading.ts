import { keyVerse } from '@manna/core/find';
import { shownYear, type PioneerBook } from '@manna/core/pioneer-line';
import { citationsIn, excerptOf, inPassage, isBare, isThin, names } from '@manna/core/ties';
import { Option } from 'effect';

import type { TiePair } from './extract.ts';
import { holds } from './refs.ts';

/** What a reader sees of one shown tie: whether it is in the asked passage, thin, and whether its
 *  first source's excerpt is bare. */
export interface Read {
  readonly key: number;
  readonly passage: boolean;
  readonly thin: boolean;
  readonly bare: boolean;
}

/** The reading measures of the shown ties: the share in the asked verse's own passage
 *  (`inPassage`), made by one author or one paragraph (`isThin`), and whose first source's
 *  excerpt is bare (`isBare`). */
export const readingOf = (shown: readonly Read[]) => {
  const share = (count: number) => count / Math.max(1, shown.length);
  return {
    passage: share(shown.filter((tie) => tie.passage).length),
    thin: share(shown.filter((tie) => tie.thin).length),
    bare: share(shown.filter((tie) => tie.bare).length),
  };
};

/** A ranking tried on dev: each paragraph's vote, the order of ties, where passage ties go
 *  (mixed in, after the others, or apart beside the list), whether a non-bare source is shown
 *  first, and whether thin ties go last. */
export interface Candidate {
  readonly name: string;
  readonly vote: (unit: Paragraph, other: number) => number;
  readonly order: 'votes' | 'authors' | 'authorDamp';
  readonly passage: 'mixed' | 'after' | 'apart';
  readonly prose: boolean;
  readonly thinLast: boolean;
}

/** A folded paragraph as a candidate reads it. */
export interface Paragraph {
  readonly ref: string;
  readonly text: string;
  readonly books: readonly PioneerBook[];
  readonly verses: ReadonlySet<number>;
  readonly authors: readonly string[];
  readonly rangeOnly: (other: number) => boolean;
}

/** A folded paragraph with its citations read once. */
export const paragraphOf = (
  asked: readonly number[],
  unit: Omit<Paragraph, 'authors' | 'rangeOnly'>,
): Paragraph => {
  const citations = citationsIn(unit.text);
  const withAsked = new Set(citations.filter((one) => asked.some((key) => names(one, key))));
  return {
    ...unit,
    authors: [...new Set(unit.books.map((book) => book.author))],
    rangeOnly: (other) => {
      const naming = citations.filter((one) => names(one, other));
      return naming.length > 0 && naming.every((one) => withAsked.has(one));
    },
  };
};

const firstBare = (
  candidate: Candidate,
  asked: readonly number[],
  other: number,
  units: readonly Paragraph[],
) => {
  const read = units
    .filter((unit) => unit.verses.has(other))
    .map((unit) => {
      const excerpt = excerptOf(unit.text, asked, other);
      const year = Option.flatMap(Option.fromUndefinedOr(unit.books[0]), (row) =>
        shownYear(row, unit.ref),
      );
      return { unit, excerpt, year, bare: isBare(excerpt.text) };
    });
  const tier = (one: (typeof read)[number]) =>
    2 * Number(Option.isNone(one.excerpt.gap)) + Number(one.excerpt.oneCitation);
  const gap = (one: (typeof read)[number]) =>
    Option.getOrElse(one.excerpt.gap, () => Number.MAX_SAFE_INTEGER);
  const year = (one: (typeof read)[number]) => Option.getOrElse(one.year, () => '9999');
  const first = read.toSorted(
    (a, b) =>
      Number(candidate.prose) * (Number(a.bare) - Number(b.bare)) ||
      tier(a) - tier(b) ||
      gap(a) - gap(b) ||
      year(a).localeCompare(year(b)) ||
      a.unit.ref.localeCompare(b.unit.ref),
  )[0];
  return first?.bare ?? false;
};

const compare = (a: readonly number[], b: readonly number[]) =>
  a.reduce((found, value, at) => found || value - (b[at] ?? 0), 0);

/** A candidate's shown ties for the asked verses, at most `limit`, each read. */
export const candidateTies = (
  candidate: Candidate,
  asked: readonly number[],
  units: readonly Paragraph[],
  limit: number,
): readonly Read[] => {
  const skip = new Set(asked);
  const made = new Map<number, { votes: number; paragraphs: number; by: Map<string, number> }>();
  for (const unit of units) {
    for (const other of unit.verses) {
      if (skip.has(other)) continue;
      const vote = candidate.vote(unit, other);
      const tie = made.get(other) ?? { votes: 0, paragraphs: 0, by: new Map<string, number>() };
      tie.votes += vote;
      tie.paragraphs += 1;
      for (const author of unit.authors) tie.by.set(author, (tie.by.get(author) ?? 0) + vote);
      made.set(other, tie);
    }
  }
  const scored = [...made].map(([key, tie]) => {
    const passage = inPassage(asked, key);
    const thin = isThin({ paragraphs: tie.paragraphs, authors: tie.by.size });
    const damped = [...tie.by.values()].reduce((sum, vote) => sum + Math.log2(1 + vote), 0);
    const score = {
      votes: [tie.votes],
      authors: [tie.by.size, tie.votes],
      authorDamp: [damped],
    }[candidate.order];
    const tier =
      Number(candidate.passage !== 'mixed' && passage) + 2 * Number(candidate.thinLast && thin);
    return { key, passage, thin, tier, score };
  });
  return scored
    .toSorted((a, b) => a.tier - b.tier || compare(b.score, a.score) || a.key - b.key)
    .filter((tie) => candidate.passage !== 'apart' || !tie.passage)
    .slice(0, limit)
    .map(({ key, passage, thin }) => ({
      key,
      passage,
      thin,
      bare: firstBare(candidate, asked, key, units),
    }));
};

/** A paragraph's vote for a pair: `ranged` when it names the pair only inside one citation, else 1. */
const worth = (unit: Paragraph, other: number, ranged: number) => {
  if (unit.rangeOnly(other)) return ranged;
  return 1;
};

const VOTES: ReadonlyArray<readonly [string, Candidate['vote']]> = [
  ['1', () => 1],
  ['range.5', (unit, other) => worth(unit, other, 0.5)],
  ['range.25', (unit, other) => worth(unit, other, 0.25)],
  ['range0', (unit, other) => worth(unit, other, 0)],
  ['len-sqrt', (unit) => 1 / Math.sqrt(unit.verses.size)],
  ['len-log', (unit) => 1 / Math.log2(1 + unit.verses.size)],
  ['len-lin', (unit) => 1 / unit.verses.size],
  ['range.25*len-log', (unit, other) => worth(unit, other, 0.25) / Math.log2(1 + unit.verses.size)],
  [
    'range0*len-log',
    (unit, other) => Number(!unit.rangeOnly(other)) / Math.log2(1 + unit.verses.size),
  ],
  ['range.1*len-sqrt', (unit, other) => worth(unit, other, 0.1) / Math.sqrt(unit.verses.size)],
  ['range.25*len-sqrt', (unit, other) => worth(unit, other, 0.25) / Math.sqrt(unit.verses.size)],
  ['range.5*len-sqrt', (unit, other) => worth(unit, other, 0.5) / Math.sqrt(unit.verses.size)],
  [
    'range0*len-sqrt',
    (unit, other) => Number(!unit.rangeOnly(other)) / Math.sqrt(unit.verses.size),
  ],
  ['range.25*len-lin', (unit, other) => worth(unit, other, 0.25) / unit.verses.size],
];

/** Today's ranking as f7a1987b8 shipped it: most paragraphs first, today's source order. */
export const TODAY: Candidate = {
  name: 'today: 1/votes/mixed/today-src',
  vote: () => 1,
  order: 'votes',
  passage: 'mixed',
  prose: false,
  thinLast: false,
};

/** Every candidate scored on dev: each vote, order and passage place, with thin ties last or not,
 *  each showing a non-bare source first; today's ranking first. */
export const CANDIDATES: readonly Candidate[] = [
  TODAY,
  ...VOTES.flatMap(([name, vote]) =>
    (['votes', 'authors', 'authorDamp'] as const).flatMap((order) =>
      (['mixed', 'after', 'apart'] as const).flatMap((passage) =>
        [false, true].map((thinLast) => ({
          name: `${name}/${order}/${passage}/prose${['', '/thin-last'][Number(thinLast)]}`,
          vote,
          order,
          passage,
          prose: true,
          thinLast,
        })),
      ),
    ),
  ),
];

/** Where the first shown tie inside the pair's spans comes, 1 for first; 0 when none does. */
export const rankOfTie = (shown: readonly { readonly key: number }[], pair: TiePair): number =>
  shown.findIndex(({ key }) => holds(pair.toSpans, ...keyVerse(key))) + 1;

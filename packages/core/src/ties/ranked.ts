import { keyVerse } from '../find/rank.js';
import { type PioneerBook } from '../pioneer-line/index.js';
import { citationsIn, names } from './excerpt.js';

export interface Unit {
  readonly ref: string;
  readonly text: string;
  readonly books: readonly PioneerBook[];
  readonly verses: ReadonlySet<number>;
}

/** How many verses from an asked verse, in its chapter, a tie is in the asked verse's own passage:
 *  nine in ten of the pioneer index's citations naming more than one verse span nine or fewer. */
const PASSAGE_SPAN = 9;

/** What a paragraph's vote for a tie is worth when it reaches the pair only through one printed
 *  citation naming both (a range such as "14:6-12"), beside a vote through separate citations. */
const RANGE_VOTE = 0.25;

/** Whether the verse is in the asked verses' own passage: their book and chapter, at most
 *  `PASSAGE_SPAN` verses from one of them. */
export const inPassage = (asked: readonly number[], key: number): boolean => {
  const [book, chapter, verse] = keyVerse(key);
  return asked.some((one) => {
    const [askedBook, askedChapter, askedVerse] = keyVerse(one);
    return (
      askedBook === book && askedChapter === chapter && Math.abs(askedVerse - verse) <= PASSAGE_SPAN
    );
  });
};

/** Whether a tie is thin: one author or one paragraph makes it. */
export const isThin = (tie: { readonly paragraphs: number; readonly authors: number }): boolean =>
  tie.authors <= 1 || tie.paragraphs <= 1;

/** One verse cited beside the asked ones, as ranked: the paragraphs and distinct authors that make
 *  it, whether it is in the asked passage or thin, and its vote. */
interface RankedTie {
  readonly key: number;
  readonly paragraphs: number;
  readonly authors: number;
  readonly passage: boolean;
  readonly thin: boolean;
  readonly vote: number;
}

/** A paragraph's vote for each verse it cites beside the asked ones: one over how many verses it
 *  cites, times `RANGE_VOTE` for a verse it prints only inside a citation that names an asked
 *  verse too. */
const votesOf = (asked: readonly number[], unit: Pick<Unit, 'text' | 'verses'>) => {
  const citations = citationsIn(unit.text);
  const withAsked = new Set(
    citations.filter((citation) => asked.some((key) => names(citation, key))),
  );
  const share = 1 / unit.verses.size;
  return (other: number) => {
    const naming = citations.filter((citation) => names(citation, other));
    const ranged = naming.length > 0 && naming.every((citation) => withAsked.has(citation));
    if (ranged) return share * RANGE_VOTE;
    return share;
  };
};

/** The verses cited beside the asked ones, the asked verses left out, each folded paragraph
 *  counted once. Thin ties come last, and before them the ties in the asked passage; within each,
 *  more distinct authors first, then the larger vote, then canonical order. */
export const rankedTies = (
  asked: readonly number[],
  units: readonly {
    readonly text: string;
    readonly verses: ReadonlySet<number>;
    readonly books: readonly { readonly author: string }[];
  }[],
): readonly RankedTie[] => {
  const skip = new Set(asked);
  const made = new Map<number, { paragraphs: number; authors: Set<string>; vote: number }>();
  for (const unit of units) {
    const vote = votesOf(asked, unit);
    for (const other of unit.verses) {
      if (skip.has(other)) continue;
      const tie = made.get(other) ?? { paragraphs: 0, authors: new Set<string>(), vote: 0 };
      tie.paragraphs += 1;
      tie.vote += vote(other);
      for (const book of unit.books) tie.authors.add(book.author);
      made.set(other, tie);
    }
  }
  const tier = (tie: RankedTie) => 2 * Number(tie.thin) + Number(tie.passage);
  return [...made]
    .map(([key, tie]) => {
      const counts = { paragraphs: tie.paragraphs, authors: tie.authors.size };
      return {
        key,
        ...counts,
        passage: inPassage(asked, key),
        thin: isThin(counts),
        vote: tie.vote,
      };
    })
    .toSorted(
      (a, b) => tier(a) - tier(b) || b.authors - a.authors || b.vote - a.vote || a.key - b.key,
    );
};

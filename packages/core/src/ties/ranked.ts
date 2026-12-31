import { keyVerse } from '../find/rank.js';
import { type PioneerBook } from '../pioneer-line/index.js';
import { citationsIn, names } from './excerpt.js';

/** Where a paragraph stands among the printings of its text: the text's id, and how many printings
 *  are earlier. */
interface PrintingPlace {
  readonly witness: number;
  readonly place: number;
}

export interface Unit {
  readonly ref: string;
  readonly text: string;
  readonly books: readonly PioneerBook[];
  readonly verses: ReadonlySet<number>;
  /** The verses it cites by quoting them alone, each with where its words start in the text. */
  readonly quoted: ReadonlyMap<number, number>;
  readonly printing: PrintingPlace;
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

/** What a paragraph brings to the ranking; one with no `printing` is a text of its own. */
interface Voting {
  readonly text: string;
  readonly verses: ReadonlySet<number>;
  readonly books: readonly { readonly author: string }[];
  readonly printing?: PrintingPlace;
}

/** One verse cited beside the asked ones, as ranked: the paragraphs and distinct authors that make
 *  it, whether it is in the asked passage or thin, its vote, and the paragraphs themselves. */
interface RankedTie<One> {
  readonly key: number;
  readonly paragraphs: number;
  readonly authors: number;
  readonly passage: boolean;
  readonly thin: boolean;
  readonly vote: number;
  readonly units: readonly One[];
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

/** For each verse the paragraphs cite, who speaks for it: every paragraph that cites it, but of the
 *  printings of one text only the earliest, in the order the texts first come. */
const speakers = <One extends Voting>(
  units: readonly One[],
): ReadonlyMap<number, readonly One[]> => {
  const spoken = new Map<number, Map<unknown, One>>();
  for (const unit of units) {
    for (const verse of unit.verses) {
      const texts = spoken.get(verse) ?? new Map<unknown, One>();
      const text = unit.printing?.witness ?? unit;
      const known = texts.get(text)?.printing?.place ?? Infinity;
      if ((unit.printing?.place ?? 0) < known) texts.set(text, unit);
      spoken.set(verse, texts);
    }
  }
  return new Map([...spoken].map(([verse, texts]) => [verse, [...texts.values()]] as const));
};

/** The verses cited beside the asked ones, the asked verses left out, each folded paragraph
 *  counted once, and a text printed more than once counted once, in its earliest printing that
 *  makes the tie. Thin ties come last, and before them the ties in the asked passage; within each,
 *  more distinct authors first, then the larger vote, then canonical order. */
export const rankedTies = <One extends Voting>(
  asked: readonly number[],
  units: readonly One[],
): readonly RankedTie<One>[] => {
  const skip = new Set(asked);
  const votes = new Map(units.map((unit) => [unit, votesOf(asked, unit)] as const));
  const tier = (tie: RankedTie<One>) => 2 * Number(tie.thin) + Number(tie.passage);
  return [...speakers(units)]
    .filter(([key]) => !skip.has(key))
    .map(([key, making]) => {
      const authors = new Set(making.flatMap((unit) => unit.books.map((book) => book.author)));
      const counts = { paragraphs: making.length, authors: authors.size };
      return {
        key,
        ...counts,
        passage: inPassage(asked, key),
        thin: isThin(counts),
        vote: making.reduce((sum, unit) => sum + (votes.get(unit)?.(key) ?? 0), 0),
        units: making,
      };
    })
    .toSorted(
      (a, b) => tier(a) - tier(b) || b.authors - a.authors || b.vote - a.vote || a.key - b.key,
    );
};

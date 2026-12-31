import { Option } from 'effect';

/** A verse as the reader of quotations holds it: its `verseKey` and its King James words. */
export interface ScriptureVerse {
  readonly key: number;
  readonly text: string;
}

/** A verse a paragraph quotes, and where in the paragraph the words it shares start. */
export interface QuotedVerse {
  readonly key: number;
  readonly at: number;
}

/** The fewest words a quotation has to be found whole inside one verse. */
const LEAST_QUOTATION = 6;

/** The fewest words in a row that show a verse where they are neither the whole quotation nor the
 *  whole verse; they must be half the verse too. */
const LEAST_PART = 8;

/** The fewest words in a row, or a shorter verse whole, for a verse to contend for a stretch of a
 *  quotation. */
const LEAST_SHARED = 5;

/** How many words may stand between two runs of one verse for them to be one stretch. */
const STRETCH_GAP = 10;

/** The length of the runs of words the verses are looked up by; no verse shorter is read. */
const LOOKUP = 3;

/** A word, or the dots that stand for words left out, which end a run. */
const TOKEN = /[a-z]+(?:['’][a-z]+)*|\.\s*\.\s*\.|…/giu;

interface Token {
  readonly word: string;
  readonly at: number;
}

const tokensOf = (text: string): readonly Token[] =>
  [...text.matchAll(TOKEN)].map((match) => ({
    word: match[0].toLowerCase().replaceAll('’', "'"),
    at: match.index,
  }));

/** The stretches of a paragraph that stand in quotation marks. One left open runs to the next
 *  opening mark or the paragraph's end; one closed that was opened in an earlier paragraph starts
 *  with this one. */
export const quotationsIn = (
  text: string,
): readonly { readonly from: number; readonly text: string }[] => {
  const marks = [...text.matchAll(/[“”]/gu)];
  const openedBefore = marks.slice(0, 1).filter(([mark]) => mark === '”');
  return [...openedBefore.map(() => ({ index: -1 })), ...marks.filter(([mark]) => mark === '“')]
    .map(({ index }) => ({
      from: index + 1,
      to: marks.find((mark) => mark.index > index)?.index ?? text.length,
    }))
    .map(({ from, to }) => ({ from, text: text.slice(from, to) }));
};

/** The verses by their words as numbers, one after another with a 0 between, and where each run of
 *  `LOOKUP` words stands. */
interface Scripture {
  readonly numberOf: ReadonlyMap<string, number>;
  readonly words: Int32Array;
  readonly verses: readonly {
    readonly key: number;
    readonly from: number;
    readonly length: number;
  }[];
  readonly verseAt: Int32Array;
  readonly runs: ReadonlyMap<number, readonly number[]>;
}

/** The hash of the `LOOKUP` words from `at`, none where they pass a verse's end or hold a word the
 *  King James lacks. */
const runAt = (words: ArrayLike<number>, at: number): number => {
  const [a = 0, b = 0, c = 0] = [words[at], words[at + 1], words[at + 2]];
  if (a === 0 || b === 0 || c === 0) return 0;
  return (a * 2 ** 15 + b) * 2 ** 15 + c;
};

const scriptureOf = (verses: readonly ScriptureVerse[]): Scripture => {
  const numberOf = new Map<string, number>();
  const words: number[] = [];
  const verseAt: number[] = [];
  const placed = verses.map(({ key, text }, verse) => {
    const from = words.length;
    for (const { word } of tokensOf(text)) {
      const number = numberOf.get(word) ?? numberOf.size + 1;
      numberOf.set(word, number);
      words.push(number);
      verseAt.push(verse);
    }
    const length = words.length - from;
    words.push(0);
    verseAt.push(verse);
    return { key, from, length };
  });
  const runs = new Map<number, number[]>();
  for (let at = 0; at < words.length; at += 1) {
    const run = runAt(words, at);
    if (run === 0) continue;
    const places = runs.get(run);
    if (places) places.push(at);
    else runs.set(run, [at]);
  }
  return {
    numberOf,
    words: Int32Array.from(words),
    verses: placed,
    verseAt: Int32Array.from(verseAt),
    runs,
  };
};

/** Words in a row that a quotation shares with a verse: where they start in each, and how many. */
interface Run {
  readonly inQuotation: number;
  readonly inVerse: number;
  readonly length: number;
}

/** Every longest run of `LOOKUP` or more words a quotation shares with each verse. */
const sharedRuns = (
  scripture: Scripture,
  quotation: Int32Array,
): ReadonlyMap<number, readonly Run[]> => {
  const shared = new Map<number, Run[]>();
  for (let at = 0; at < quotation.length; at += 1) {
    for (const place of scripture.runs.get(runAt(quotation, at)) ?? []) {
      const before = quotation[at - 1] ?? 0;
      if (before !== 0 && before === scripture.words[place - 1]) continue;
      let length = LOOKUP;
      while (
        (quotation[at + length] ?? 0) !== 0 &&
        quotation[at + length] === scripture.words[place + length]
      )
        length += 1;
      const verse = scripture.verseAt[place] ?? 0;
      const run = {
        inQuotation: at,
        inVerse: place - (scripture.verses[verse]?.from ?? 0),
        length,
      };
      const runs = shared.get(verse);
      if (runs) runs.push(run);
      else shared.set(verse, [run]);
    }
  }
  return shared;
};

/** What a verse shares with one quotation: its longest run, and the stretch about it that the
 *  verse's words go on through in order, with how many of them do. */
interface Contender {
  readonly verse: number;
  readonly longest: Run;
  readonly from: number;
  readonly to: number;
  readonly shared: number;
}

const contenderOf = (verse: number, runs: readonly Run[]): Contender => {
  const longest = runs.reduce((best, run) => {
    if (run.length > best.length) return run;
    return best;
  });
  const follows = (left: Run, right: Run) => {
    const quoted = right.inQuotation - left.inQuotation - left.length;
    const inVerse = right.inVerse - left.inVerse - left.length;
    return quoted >= 0 && quoted <= STRETCH_GAP && inVerse >= 0 && inVerse <= STRETCH_GAP;
  };
  let [first, last, shared] = [longest, longest, longest.length];
  for (const run of runs) {
    if (!follows(last, run)) continue;
    last = run;
    shared += run.length;
  }
  for (const run of runs.toReversed()) {
    if (!follows(run, first)) continue;
    first = run;
    shared += run.length;
  }
  return { verse, longest, from: first.inQuotation, to: last.inQuotation + last.length, shared };
};

const overlap = (a: Run, b: Run): boolean =>
  a.inQuotation < b.inQuotation + b.length && b.inQuotation < a.inQuotation + a.length;

/** The verses a quotation is in the words of. A stretch of it belongs to the verse that shares most
 *  of its words, and to none where two verses share it alike. The verse is quoted when the whole
 *  quotation (`LEAST_QUOTATION` words or more) stands in it, when it stands whole in the quotation,
 *  or when `LEAST_PART` words in a row, half the verse or more, do. */
const versesQuoted = (scripture: Scripture, quotation: Int32Array): readonly Contender[] => {
  const lengthOf = (verse: number) => scripture.verses[verse]?.length ?? 0;
  const contenders = [...sharedRuns(scripture, quotation)]
    .filter(([verse, runs]) =>
      runs.some(({ length }) => length >= Math.min(LEAST_SHARED, lengthOf(verse))),
    )
    .map(([verse, runs]) => contenderOf(verse, runs))
    .toSorted((a, b) => b.shared - a.shared || b.longest.length - a.longest.length);
  const taken = new Uint8Array(quotation.length);
  const alike = Map.groupBy(contenders, (one) => `${one.shared}:${one.longest.length}`);
  return [...alike.values()].flatMap((tier) => {
    const free = tier.filter(({ verse, longest }) => {
      const words = taken.subarray(longest.inQuotation, longest.inQuotation + longest.length);
      return words.filter((one) => one === 0).length >= Math.min(LEAST_SHARED, lengthOf(verse));
    });
    for (const { from, to } of free) taken.fill(1, from, to);
    return free.filter(({ verse, longest }) => {
      const { length } = longest;
      const quotes =
        (length === quotation.length && length >= LEAST_QUOTATION) ||
        length === lengthOf(verse) ||
        (length >= LEAST_PART && 2 * length >= lengthOf(verse));
      return (
        quotes && !free.some((other) => other.verse !== verse && overlap(other.longest, longest))
      );
    });
  });
};

/** A reader of the verses a paragraph quotes in the King James words, inside quotation marks, each
 *  once, where it is first quoted (`versesQuoted` holds the rule). */
export const quotedVersesIn = (
  verses: readonly ScriptureVerse[],
): ((text: string) => readonly QuotedVerse[]) => {
  const scripture = scriptureOf(verses);
  return (text) => {
    const found = new Map<number, number>();
    for (const quotation of quotationsIn(text)) {
      const tokens = tokensOf(quotation.text);
      const numbers = Int32Array.from(tokens, ({ word }) => scripture.numberOf.get(word) ?? 0);
      for (const { verse, longest } of versesQuoted(scripture, numbers)) {
        const key = scripture.verses[verse]?.key ?? 0;
        const at = quotation.from + (tokens[longest.inQuotation]?.at ?? 0);
        found.set(key, Math.min(at, found.get(key) ?? at));
      }
    }
    return [...found].map(([key, at]) => ({ key, at })).toSorted((a, b) => a.at - b.at);
  };
};

/** The fewest short paragraphs of a book that hold one quotation for it to be a standing line. */
const LEAST_STANDING = 5;

/** The words at which a paragraph is too long for a standing line: a motto with its paper's date has
 *  36, an article's opening text more. */
const LONG_FOR_LINE = 40;

/** The words of the one quotation a short paragraph holds. */
const loneQuotation = (text: string): Option.Option<string> => {
  const quotations = quotationsIn(text)
    .map((quotation) => tokensOf(quotation.text))
    .filter((words) => words.length > 0);
  const [quotation = []] = quotations;
  return Option.liftPredicate(
    quotation.map(({ word }) => word).join(' '),
    () => quotations.length === 1 && tokensOf(text).length < LONG_FOR_LINE,
  );
};

/** Whether a paragraph of a book is one of its standing lines, by the book's paragraphs: a motto
 *  that a paper prints in issue after issue, alone or with the date. It says nothing of the verse. */
export const standingLineIn = (texts: Iterable<string>): ((text: string) => boolean) => {
  const times = new Map<string, number>();
  for (const text of texts) {
    for (const words of Option.toArray(loneQuotation(text)))
      times.set(words, (times.get(words) ?? 0) + 1);
  }
  return (text) =>
    Option.exists(loneQuotation(text), (words) => (times.get(words) ?? 0) >= LEAST_STANDING);
};

/** What the verses a paragraph quotes are read by, for the index's stamp. */
export const QUOTED_RULE: readonly unknown[] = [
  LEAST_QUOTATION,
  LEAST_PART,
  LEAST_SHARED,
  STRETCH_GAP,
  LOOKUP,
  TOKEN,
  tokensOf,
  quotationsIn,
  runAt,
  scriptureOf,
  sharedRuns,
  contenderOf,
  overlap,
  versesQuoted,
  quotedVersesIn,
  LEAST_STANDING,
  LONG_FOR_LINE,
  loneQuotation,
  standingLineIn,
];

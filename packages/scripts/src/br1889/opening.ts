import { Option } from 'effect';

import type { BookPage } from './layout.ts';

/** How often each word and each pair of words follow one another in the
 *  book's text, lower-cased: what a mended opening word is scored by. */
export interface WordCounts {
  readonly words: ReadonlyMap<string, number>;
  readonly pairs: ReadonlyMap<string, number>;
  /** The first two words of the book's numbered questions ("what is"). */
  readonly openers: ReadonlyMap<string, number>;
}

const wordsOf = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]+/g) ?? [];

/** The word and word-pair counts of the book's pages. */
export const wordCountsOf = (pages: readonly BookPage[]): WordCounts => {
  const words = new Map<string, number>();
  const pairs = new Map<string, number>();
  const openers = new Map<string, number>();
  for (const page of pages) {
    for (const line of page.lines) {
      const opener = line.match(/^\d{1,2}\.\s+([A-Z][a-z]*)\s+([a-z]+)/);
      if (opener) {
        const key = `${(opener[1] ?? '').toLowerCase()} ${opener[2] ?? ''}`;
        openers.set(key, (openers.get(key) ?? 0) + 1);
        const first = (opener[1] ?? '').toLowerCase();
        openers.set(first, (openers.get(first) ?? 0) + 1);
      }
    }
    const all = wordsOf(page.lines.join(' '));
    for (const [index, word] of all.entries()) {
      words.set(word, (words.get(word) ?? 0) + 1);
      const next = all[index + 1];
      if (next) pairs.set(`${word} ${next}`, (pairs.get(`${word} ${next}`) ?? 0) + 1);
    }
  }
  return { words, pairs, openers };
};

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/** Whether one letter added, dropped or changed turns `left` into `right`. */
const oneEdit = (left: string, right: string): boolean => {
  if (Math.abs(left.length - right.length) > 1) return false;
  const head = [...left].findIndex((char, index) => char !== right[index]);
  if (head < 0) return true;
  return [
    left.slice(head + 1) === right.slice(head + 1),
    left.slice(head + 1) === right.slice(head),
    left.slice(head) === right.slice(head + 1),
  ].some(Boolean);
};

/** A token in capitals, the rest of a drawn initial's word ("HAT", "ANIEL’S"). */
const CAPITALS = /^[^A-Za-z]*[A-Z]{2,}(?:[’'][A-Z]+)?[^A-Za-z]*$/;

/** A word with its first letter alone in capitals. */
const titleCase = (word: string): string =>
  `${word.slice(0, 1).toUpperCase()}${word.slice(1).toLowerCase()}`;

/** An opening mended and how well its first two words read together. */
interface Mended {
  readonly text: string;
  readonly score: number;
}

/** The opening of a question whose drawn initial OCR lost or misread: the
 *  specks before the rest of the initial's word dropped, and that word made
 *  the one, among the word as read, a letter put before it, and its first
 *  letter changed, that the book most often puts before the next word. */
const mendText = (text: string, counts: WordCounts): Mended => {
  const tokens = text.trim().split(/\s+/);
  const capitals = tokens.slice(0, 3).findIndex((token) => CAPITALS.test(token));
  const from = Math.max(0, capitals);
  const [token = '', ...rest] = tokens.slice(from);
  const core = token.match(/[A-Za-z]+/)?.[0] ?? '';
  const after =
    token.slice(token.indexOf(core) + core.length).match(/^(?:[’'][A-Za-z]+)?[,;:?.!”]*/)?.[0] ??
    '';
  const next = wordsOf(rest[0] ?? '')[0] ?? '';
  const read = core.toLowerCase();
  const near = [
    ...[read].filter((word) => (counts.words.get(word) ?? 0) > 1),
    ...[...LETTERS]
      .flatMap((letter) => [`${letter}${read}`, `${letter}${read.slice(1)}`])
      .filter((word) => word !== read && (counts.words.get(word) ?? 0) > 0),
  ];
  const opens = near.some((word) => (counts.openers.get(word) ?? 0) > 0);
  const edited = [...counts.openers.keys()].filter(
    (key) => !opens && !key.includes(' ') && read.length >= 2 && oneEdit(read, key),
  );
  const candidates = [...near, ...edited];
  const fit = (word: string): number =>
    (counts.openers.get(`${word} ${next}`) ?? 0) * 1_000_000 +
    (counts.openers.get(word) ?? 0) * 1000 +
    (counts.pairs.get(`${word} ${next}`) ?? 0);
  const scored = candidates.map((word) => ({
    word,
    score:
      fit(word) * (1 - 0.99 * Number(!near.includes(word))) +
      (counts.words.get(word) ?? 0) / 1_000_000,
  }));
  const best = scored.toSorted((left, right) => right.score - left.score)[0];
  if (next.length === 0) return { text, score: 0 };
  if (!best) return { text: [`${titleCase(core)}${after}`, ...rest].join(' '), score: 0 };
  const word = `${titleCase(best.word)}${after.toLowerCase()}`;
  return { text: [word, ...rest].join(' '), score: best.score };
};

/** Whether another reading's question 1 is the same question as `own`: the
 *  last letters of the shorter found in the longer. */
const sameQuestion = (own: string, other: string): boolean => {
  const letters = (text: string) => text.toLowerCase().replace(/[^a-z]/g, '');
  const left = letters(own);
  const right = letters(other);
  const tail = (text: string) => text.slice(-Math.min(12, Math.max(4, text.length - 3)));
  return (
    Math.min(left.length, right.length) >= 4 &&
    (right.includes(tail(left)) || left.includes(tail(right)))
  );
};

/** Question 1 of a reading with its opening mended: from tesseract's
 *  reading or the second reading of the page (`second`), whichever opens
 *  with words the book puts together more often; a tie keeps tesseract's. */
export const mendOpening = (
  question: string,
  second: Option.Option<string>,
  counts: WordCounts,
): string => {
  const body = question.replace(/^1\.\s*/, '');
  const own = mendText(body, counts);
  const other = Option.map(
    Option.filter(second, (text) => sameQuestion(body, text)),
    (text) => mendText(text, counts),
  );
  const chosen = Option.getOrElse(
    Option.filter(other, (found) => found.score > own.score),
    () => own,
  );
  return `1. ${chosen.text}`;
};

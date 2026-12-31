import { Option } from 'effect';

import { BIBLE_BOOK_ALIASES } from '../bible/canon.js';
import { keyVerse } from '../find/rank.js';

/** The longest excerpt a source shows, in characters. */
const EXCERPT_LENGTH = 320;

const CITATION =
  /(\d{1,3})\s*:\s*(\d{1,3})((?:\s*[-–]\s*\d{1,3})?(?:\s*,\s*\d{1,3}(?:\s*[-–]\s*\d{1,3})?)*)/gu;

const BOOK_BEFORE = /((?:[1-3]\s?)?[A-Za-z][A-Za-z]*)\.?\s*$/u;

const ABBREVIATIONS = new Set([
  'mr',
  'mrs',
  'dr',
  'eld',
  'st',
  'bro',
  'sr',
  'prof',
  'vs',
  'viz',
  'cf',
  'vol',
  'no',
  'p',
  'pp',
  'ch',
  'chap',
  'ver',
]);

/** The verse numbers a citation's tail names after its first verse: ranges and comma lists. */
const versesNamed = (first: number, tail: string): readonly number[] => {
  const named = [first];
  const parts = tail.split(',');
  const [opening = '', ...rest] = parts;
  const runTo = /[-–]\s*(\d+)/u.exec(opening);
  if (runTo) for (let verse = first + 1; verse <= Number(runTo[1]); verse += 1) named.push(verse);
  for (const part of rest) {
    const [from = 0, to = from] = part.split(/[-–]/u).map((digits) => Number(digits.trim()));
    for (let verse = from; verse <= to && verse - from < 200; verse += 1) named.push(verse);
  }
  return named;
};

/** The book a citation's preceding words name, when they name one. */
const bookBefore = (text: string, at: number): Option.Option<number> =>
  Option.flatMap(
    Option.fromNullishOr(BOOK_BEFORE.exec(text.slice(Math.max(0, at - 24), at))?.[1]),
    (word) =>
      Option.fromUndefinedOr(BIBLE_BOOK_ALIASES.get(word.replace(/\s+/gu, ' ').toLowerCase())),
  );

/** One printed `chapter:verse` citation: its offset, the book its preceding words name (none when
 *  they name none), its chapter and every verse it names. */
interface Citation {
  readonly at: number;
  readonly book: Option.Option<number>;
  readonly chapter: number;
  readonly verses: readonly number[];
}

/** Every printed `chapter:verse` citation of the paragraph, in order. */
export const citationsIn = (text: string): readonly Citation[] =>
  [...text.matchAll(CITATION)].map((match) => ({
    at: match.index,
    book: bookBefore(text, match.index),
    chapter: Number(match[1]),
    verses: versesNamed(Number(match[2]), match[3] ?? ''),
  }));

/** Whether a citation names the verse: its chapter and verse, and its book when it names one. */
export const names = (citation: Citation, key: number): boolean => {
  const [book, chapter, verse] = keyVerse(key);
  return (
    citation.chapter === chapter &&
    citation.verses.includes(verse) &&
    Option.match(citation.book, { onNone: () => true, onSome: (named) => named === book })
  );
};

/** Where the paragraph cites one of `keys`: the offset of each printed `chapter:verse` that
 *  names one of them, a citation whose words name another book left out, and of each it quotes alone. */
const citationsOf = (
  text: string,
  keys: readonly number[],
  quoted: ReadonlyMap<number, number>,
): readonly number[] => [
  ...citationsIn(text)
    .filter((citation) => keys.some((key) => names(citation, key)))
    .map((citation) => citation.at),
  ...keys.flatMap((key) => Option.toArray(Option.fromUndefinedOr(quoted.get(key)))),
];

/** Fewer words than this left in an excerpt once its citations are taken out make it bare. */
const BARE_WORDS = 6;

const BOOK_NAMES = new RegExp(
  `\\b(?:${[...BIBLE_BOOK_ALIASES.keys()]
    .filter((name) => /^[a-z0-9 ]+$/u.test(name))
    .toSorted((a, b) => b.length - a.length)
    .map((name) => name.replaceAll(' ', '\\s?'))
    .join('|')})\\b\\.?`,
  'giu',
);

const NUMBERS = /\d+(?:\s*[:.,;–-]\s*\d+)*/gu;

const POINTERS =
  /\b(?:see|also|read|compare|cf|chap|chapter|ch|ib|ibid|verse|verses|ver|etc|and|with|margin)\b\.?/giu;

/** Whether an excerpt is bare: a citation list, a pointer ("See …", "Read …") or an outline line,
 *  fewer than `BARE_WORDS` words of two or more letters left once Bible book names, numbers and
 *  pointer words are taken out. */
export const isBare = (excerpt: string): boolean =>
  (excerpt
    .replace(BOOK_NAMES, ' ')
    .replace(NUMBERS, ' ')
    .replace(POINTERS, ' ')
    .match(/\p{L}{2,}/gu)?.length ?? 0) < BARE_WORDS;

/** The offsets where the paragraph's sentences start, the first at 0; a full stop after a known
 *  abbreviation, an initial or a book's short name ends no sentence. */
const sentenceStarts = (text: string): readonly number[] => {
  const starts = [0];
  for (const match of text.matchAll(/[.!?]["'”’)\]]*\s+(?=["'“‘([]?[A-Z])/gu)) {
    const word =
      /([A-Za-z]+)$/u.exec(text.slice(Math.max(0, match.index - 12), match.index))?.[1] ?? '';
    const lower = word.toLowerCase();
    const short = word.length === 1 || ABBREVIATIONS.has(lower) || BIBLE_BOOK_ALIASES.has(lower);
    if (text[match.index] === '.' && short) continue;
    starts.push(match.index + match[0].length);
  }
  return starts;
};

const sentenceAround = (text: string, starts: readonly number[], at: number) => {
  const index = starts.findLastIndex((start) => start <= at);
  return { from: starts[index] ?? 0, to: starts[index + 1] ?? text.length };
};

const oneLine = (text: string) => text.replace(/\s+/gu, ' ').trim();

const clip = (text: string, from: number, to: number, at: number, room: number): string => {
  if (to - from <= room) return oneLine(text.slice(from, to));
  const start = Math.max(from, Math.min(at - Math.floor(room / 3), to - room));
  const end = Math.min(to, start + room);
  let head = text.slice(start, end);
  let before = '';
  let after = '';
  if (start > from) {
    head = head.slice(head.indexOf(' ') + 1);
    before = '…';
  }
  if (end < to) {
    head = head.slice(0, head.lastIndexOf(' '));
    after = '…';
  }
  return `${before}${oneLine(head)}${after}`;
};

/** A source's words: the excerpt, how many sentences apart its two citations sit, and whether
 *  one printed citation (a range such as "14:6-12") names both verses. */
export interface Excerpt {
  readonly text: string;
  readonly gap: Option.Option<number>;
  readonly oneCitation: boolean;
}

/** The sentences of a paragraph that hold its citation of one of `asked` and of `other`, the
 *  closest pair of two separate citations before one citation naming both, trimmed to `EXCERPT_LENGTH` around the citations; its opening when neither is
 *  printed. A verse in `quoted` is cited where its words start. `gap` is how many sentences apart the
 *  two citations sit (none when one is not printed). */
export const excerptOf = (
  text: string,
  asked: readonly number[],
  other: number,
  quoted: ReadonlyMap<number, number> = new Map(),
): Excerpt => {
  const starts = sentenceStarts(text);
  const here = citationsOf(text, asked, quoted);
  const there = citationsOf(text, [other], quoted);
  const sentenceOf = (at: number) => starts.findLastIndex((start) => start <= at);
  const pairs = here.flatMap((a) => there.map((b) => [a, b] as const));
  const best = pairs.toSorted(
    ([a1, b1], [a2, b2]) =>
      Number(a1 === b1) - Number(a2 === b2) ||
      Math.abs(sentenceOf(a1) - sentenceOf(b1)) - Math.abs(sentenceOf(a2) - sentenceOf(b2)) ||
      Math.abs(a1 - b1) - Math.abs(a2 - b2),
  )[0];
  if (best) {
    const [first, last] = [Math.min(...best), Math.max(...best)];
    const gap = Math.abs(sentenceOf(first) - sentenceOf(last));
    const from = sentenceAround(text, starts, first).from;
    const to = sentenceAround(text, starts, last).to;
    if (to - from <= EXCERPT_LENGTH || last - first < EXCERPT_LENGTH / 2) {
      return {
        text: clip(text, from, to, first, EXCERPT_LENGTH),
        gap: Option.some(gap),
        oneCitation: first === last,
      };
    }
    const one = sentenceAround(text, starts, first);
    const two = sentenceAround(text, starts, last);
    const half = Math.floor(EXCERPT_LENGTH / 2);
    return {
      text: `${clip(text, one.from, one.to, first, half).replace(/…$/u, '')} … ${clip(text, two.from, two.to, last, half).replace(/^…/u, '')}`,
      gap: Option.some(gap),
      oneCitation: first === last,
    };
  }
  const at = [...here, ...there][0] ?? 0;
  const around = sentenceAround(text, starts, at);
  return {
    text: clip(text, around.from, around.to, at, EXCERPT_LENGTH),
    gap: Option.none(),
    oneCitation: false,
  };
};

/**
 * Words of the book's Scripture quotations that OCR misread, set to the
 * verse's word: the safe correction of the answers' prose. A word inside a
 * quotation that closes right before a citation is corrected only when it is
 * no word of the KJV's vocabulary, the verse the citation names has a word
 * one or two letters from it (one for a word of three letters or fewer),
 * that word is the only one so near, and another reading of the page prints
 * it: the readings disagree, and the one that is a word is the verse's.
 */

import { placeOf, readCitations, type Bible, type LocalParagraph } from '@manna/core/local-book';
import { Option } from 'effect';

import type { VerseText } from './settle.ts';

/** One word corrected: its page, what OCR read and the verse's word. */
export interface QuoteFix {
  readonly page: number;
  readonly wrong: string;
  readonly right: string;
}

/** What a paragraph's quotations need to be corrected against. */
export interface QuoteSources {
  readonly bible: Bible;
  readonly verseText: VerseText;
  /** Every word of the KJV, lower-cased. */
  readonly kjvWords: ReadonlySet<string>;
}

/** How many letters added, dropped or changed turn one word into the other. */
const distance = (left: string, right: string): number => {
  let row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= right.length; j += 1)
      next.push(
        Math.min(
          (row[j] ?? 0) + 1,
          (next[j - 1] ?? 0) + 1,
          (row[j - 1] ?? 0) + Number(left[i - 1] !== right[j - 1]),
        ),
      );
    row = next;
  }
  return row[right.length] ?? 0;
};

const wordsIn = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]+/g) ?? [];

/** The letters a misread token may differ from the verse's word by: one
 *  for a token of letters alone or a word of five letters or fewer, else two. */
const slackFor = (core: string, word: string): number => {
  if (/^[A-Za-z]+$/.test(core) || word.length <= 5) return 1;
  return 2;
};

/** Whether a token is the KJV's words as printed: a word, a word with its
 *  possessive ("Father’s"), or words joined by a hyphen ("high-minded"). */
const isWord = (core: string, kjvWords: ReadonlySet<string>): boolean =>
  /^[A-Za-z]+(?:[’']s)?(?:-[A-Za-z]+(?:[’']s)?)*$/.test(core) &&
  core
    .toLowerCase()
    .replace(/[’']s\b/g, '')
    .split('-')
    .every((part) => kjvWords.has(part));

/** The verse's word a misread token stands for, if exactly one fits. */
const verseWordFor = (
  core: string,
  verseWords: readonly string[],
  read: ReadonlySet<string>,
): Option.Option<string> => {
  const lower = core.toLowerCase();
  const near = verseWords
    .filter((word) => read.has(word) && word.length >= core.length)
    .map((word) => ({ word, apart: distance(lower, word) }))
    .filter((entry) => entry.apart > 0 && entry.apart <= slackFor(core, entry.word));
  const closest = Math.min(...near.map((entry) => entry.apart));
  const best = near.filter((entry) => entry.apart === closest);
  if (best.length !== 1) return Option.none();
  return Option.fromUndefinedOr(best[0]?.word);
};

const capitalLike = (model: string, word: string, names: ReadonlySet<string>): string => {
  if (/^[^a-z]*[A-Z]/.test(model) || names.has(word))
    return `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
  return word;
};

/** The words verses print capitalised inside a sentence: names. */
const namesIn = (verses: readonly string[]): ReadonlySet<string> =>
  new Set(
    verses.flatMap((verse) =>
      [...verse.matchAll(/(?<=[a-z,;]\s)([A-Z][a-z]+)/g)].map((found) =>
        (found[1] ?? '').toLowerCase(),
      ),
    ),
  );

/** One quotation's tokens with the misread words set to the verse's. */
const correctQuote = (
  quote: string,
  verseWords: readonly string[],
  read: ReadonlySet<string>,
  kjvWords: ReadonlySet<string>,
  names: ReadonlySet<string>,
) => {
  const fixes: { wrong: string; right: string }[] = [];
  const text = quote
    .split(' ')
    .map((token) => {
      const found = /^([“‘"'([*—–-]*)(.*?)([.,;:!?’”"')\]*—–-]*)$/.exec(token);
      const core = found?.[2] ?? '';
      if (core.length < 2 || isWord(core, kjvWords)) return token;
      return Option.match(verseWordFor(core, verseWords, read), {
        onNone: () => token,
        onSome: (word) => {
          const right = capitalLike(core, word, names);
          fixes.push({ wrong: core, right });
          return `${found?.[1] ?? ''}${right}${found?.[3] ?? ''}`;
        },
      });
    })
    .join(' ');
  return { text, fixes };
};

/** A paragraph and the words of its quotations corrected. */
export interface Corrected {
  readonly paragraph: LocalParagraph;
  readonly fixes: readonly QuoteFix[];
}

/** A paragraph with each Scripture quotation's misread words corrected, and
 *  the corrections; `readings` are the page's other OCR readings. */
export const correctQuotes = (
  paragraph: LocalParagraph,
  readings: readonly string[],
  sources: QuoteSources,
): Corrected => {
  if (paragraph.kind === 'question' || paragraph.kind === 'heading' || paragraph.kind === 'table')
    return { paragraph, fixes: [] };
  const place = Option.flatMap(Option.fromUndefinedOr(paragraph.place), placeOf);
  const placed = (paragraph.placed ?? []).flatMap((entry) =>
    Option.toArray(
      Option.map(placeOf(entry.place), (at) => ({ printed: entry.printed, place: at })),
    ),
  );
  const read = new Set(readings.flatMap(wordsIn));
  const citations = readCitations(paragraph.text, place, placed, sources.bible).citations;
  const fixes: QuoteFix[] = [];
  let text = paragraph.text;
  for (const [index, citation] of [...citations.entries()].toReversed()) {
    const after = citations[index - 1]?.end ?? 0;
    const before = text.slice(0, citation.start);
    const close = /[”’"][’”"?.!,;:\s]*$/.exec(before);
    const open = Math.max(
      before.lastIndexOf('“'),
      before.lastIndexOf('"', (close?.index ?? 0) - 1),
    );
    if (!close || open < after) continue;
    const verses = citation.verses
      .slice(0, 30)
      .map((verse) => sources.verseText(citation.book, verse.chapter, verse.verse));
    const verseWords = [...new Set(verses.flatMap(wordsIn))];
    const corrected = correctQuote(
      text.slice(open, close.index),
      verseWords,
      read,
      sources.kjvWords,
      namesIn(verses),
    );
    if (corrected.fixes.length === 0) continue;
    text = `${text.slice(0, open)}${corrected.text}${text.slice(close.index)}`;
    fixes.push(...corrected.fixes.map((fix) => ({ page: paragraph.page, ...fix })));
  }
  return { paragraph: { ...paragraph, text }, fixes };
};

/**
 * Words of the book's Scripture quotations that OCR misread, set to the
 * verse's word: the safe correction of the answers' prose. A word inside a
 * quotation that closes right before a citation is corrected only when it is
 * no word of the KJV's vocabulary, not a lower-case word of four letters or
 * more that the page's other reading prints too ("aught"), and the cited
 * verses print one word at its place: the word between the words the
 * quotation prints on each side of it (or the two after it, or the two
 * before), the same wherever those words meet. That word must be one or two
 * letters from it (one for a token of letters alone or a word of five
 * letters or fewer), no shorter, and printed by another reading of the page.
 * It takes the page's case where it can be known (`caseOf`); a word that
 * opens a verse inside the quotation is left, its case unknown.
 */

import { placeOf, readCitations, type Bible, type LocalParagraph } from '@manna/core/local-book';
import { Option } from 'effect';

import type { VerseText } from './settle.ts';

/** One word corrected: its page, what OCR read, the verse's word and the
 *  words before it. */
export interface QuoteFix {
  readonly page: number;
  readonly wrong: string;
  readonly right: string;
  /** The words the quotation prints before it, to find it on the page. */
  readonly before: string;
}

/** What a paragraph's quotations need to be corrected against. */
export interface QuoteSources {
  readonly bible: Bible;
  readonly verseText: VerseText;
  /** Every word of the KJV, lower-cased. */
  readonly kjvWords: ReadonlySet<string>;
  /** The words the book prints with a capital inside a sentence, lower-cased. */
  readonly capitalised: ReadonlySet<string>;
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

/** Whether both readings of the page print the token as one lower-case word
 *  of four letters or more: then it is the page's own spelling ("aught",
 *  "repetition") more often than a misread, and is left. */
const agreed = (core: string, read: ReadonlySet<string>): boolean =>
  /^[a-z]{4,}$/.test(core) && read.has(core);

const capital = (word: string): string => `${word.charAt(0).toUpperCase()}${word.slice(1)}`;

/** The verse's word in the page's case, if it can be known: the token's own
 *  case when OCR read its first letter right; else the KJV's, unless the
 *  word opens the quotation lower case in the KJV (an italic run OCR opened
 *  with a quotation mark, "“hat whosoever"), or the book prints the word
 *  with a capital where the KJV has none ("Sabbath", "Devil"). */
const caseOf = (
  core: string,
  word: string,
  opensQuote: boolean,
  capitalised: ReadonlySet<string>,
): Option.Option<string> => {
  const first = core.charAt(0);
  if (first.toLowerCase() === word.charAt(0).toLowerCase()) {
    if (first === first.toUpperCase()) return Option.some(capital(word));
    return Option.some(word.toLowerCase());
  }
  const lower = word === word.toLowerCase();
  if (lower && (opensQuote || capitalised.has(word))) return Option.none();
  return Option.some(word);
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

/** A word as the check compares it: lower case, one apostrophe. */
const plain = (word: string): string => word.toLowerCase().replace(/’/g, "'");

/** The verses' words in order, as the KJV prints them, and which of them
 *  open a verse. */
interface VerseWords {
  readonly words: readonly string[];
  readonly opening: ReadonlySet<number>;
}

const verseWordsOf = (verses: readonly string[]): VerseWords => {
  const words: string[] = [];
  const opening = new Set<number>();
  for (const verse of verses) {
    opening.add(words.length);
    words.push(...(verse.match(/[A-Za-z]+(?:[’']s)?(?:-[A-Za-z]+)*/g) ?? []));
  }
  return { words, opening };
};

const coreOf = (token: string) => /^([“‘"'([*—–-]*)(.*?)([.,;:!?’”"')\]*—–-]*)$/.exec(token);

/** The verse's word at a misread token's place: the KJV word between the
 *  words the quotation prints on each side of it (or the two after it, or
 *  the two before), when one word stands there wherever those words meet in
 *  the verses; its index. */
const wordAt = (cores: readonly string[], at: number, verse: VerseWords): Option.Option<number> => {
  const sides: readonly (readonly [number, number])[] = [
    [-1, 1],
    [1, 2],
    [-2, -1],
  ];
  const found = new Set<number>();
  for (const [left, right] of sides) {
    const a = cores[at + left] ?? '';
    const b = cores[at + right] ?? '';
    if (a.length === 0 || b.length === 0) continue;
    verse.words.forEach((word, index) => {
      const mine = index - left;
      if (plain(word) === plain(a) && plain(verse.words[mine + right] ?? '') === plain(b))
        found.add(mine);
    });
    if (found.size > 0) break;
  }
  const words = new Set([...found].map((index) => plain(verse.words[index] ?? '')));
  if (words.size !== 1) return Option.none();
  return Option.fromUndefinedOr([...found][0]);
};

/** One quotation's tokens with the misread words set to the verse's. */
const correctQuote = (
  quote: string,
  verse: VerseWords,
  read: ReadonlySet<string>,
  kjvWords: ReadonlySet<string>,
  names: ReadonlySet<string>,
  capitalised: ReadonlySet<string>,
) => {
  const fixes: { wrong: string; right: string; before: string }[] = [];
  const tokens = quote.split(' ');
  const cores = tokens.map((token) => coreOf(token)?.[2] ?? '');
  const text = tokens
    .map((token, at) => {
      const found = coreOf(token);
      const core = cores[at] ?? '';
      if (core.length < 2 || isWord(core, kjvWords) || agreed(core, read)) return token;
      const right = Option.flatMap(wordAt(cores, at, verse), (index) => {
        const word = verse.words[index] ?? '';
        const apart = distance(core.toLowerCase(), plain(word));
        const fits =
          read.has(plain(word)) &&
          word.length >= core.length &&
          apart > 0 &&
          apart <= slackFor(core, word);
        const opensVerse = verse.opening.has(index) && !names.has(plain(word));
        if (!fits || (opensVerse && at > 0)) return Option.none<string>();
        return caseOf(core, word, at === 0, capitalised);
      });
      return Option.match(right, {
        onNone: () => token,
        onSome: (word) => {
          fixes.push({
            wrong: core,
            right: word,
            before: cores.slice(Math.max(0, at - 3), at).join(' '),
          });
          return `${found?.[1] ?? ''}${word}${found?.[3] ?? ''}`;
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
    const corrected = correctQuote(
      text.slice(open, close.index),
      verseWordsOf(verses),
      read,
      sources.kjvWords,
      namesIn(verses),
      sources.capitalised,
    );
    if (corrected.fixes.length === 0) continue;
    text = `${text.slice(0, open)}${corrected.text}${text.slice(close.index)}`;
    fixes.push(...corrected.fixes.map((fix) => ({ page: paragraph.page, ...fix })));
  }
  return { paragraph: { ...paragraph, text }, fixes };
};

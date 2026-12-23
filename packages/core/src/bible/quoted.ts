/**
 * Which verses of the KJV a text quotes, found by runs of its words: what the
 * local-book reader and the stored-link reader hold a citation's place to.
 */

import { Option } from 'effect';

/** One verse of the KJV by its canon number, chapter and verse. */
export interface KjvVerse {
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

/** The KJV as the reader asks it: the verses a text quotes. */
export interface Bible {
  readonly quotedIn: (text: string) => readonly KjvVerse[];
}

/** No Bible to read: nothing is quoted, so every quotation is taken as from elsewhere. */
export const noBible: Bible = { quotedIn: () => [] };

/** The words of `text`, as a quotation is compared by. */
export const wordsOf = (text: string): readonly string[] =>
  text.toLowerCase().match(/[a-z]+/g) ?? [];

/** How many of a verse's words in a row a text prints to quote it. */
export const QUOTED_WORDS = 8;
/** A verse shorter than this is never taken as quoted: its words are too common. */
const SHORTEST_QUOTED = 4;

const hashOf = (words: readonly string[]): number => {
  let hash = 0x811c9dc5;
  for (const char of words.join(' ')) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash;
};

/** Whether `text` quotes `verse`: `QUOTED_WORDS` of its words in a row, or the whole of a
 *  shorter verse. */
const quotes = (text: readonly string[], verse: readonly string[]): boolean => {
  const need = Math.min(QUOTED_WORDS, verse.length);
  let previous: readonly number[] = Array.from({ length: verse.length + 1 }, () => 0);
  for (const word of text) {
    const current = [0];
    for (const [index, other] of verse.entries()) {
      let run = 0;
      if (word === other) run = (previous[index] ?? 0) + 1;
      if (run >= need) return true;
      current.push(run);
    }
    previous = current;
  }
  return false;
};

/** One index entry is a run's hash and its verse's place in one number: the hash above, the
 *  place below this. */
const VERSE_ROOM = 2 ** 20;

/** The verses filed under `hash` in `index`, sorted. */
const versesAt = (index: Float64Array, hash: number): readonly number[] => {
  const first = hash * VERSE_ROOM;
  let low = 0;
  let high = index.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if ((index[middle] ?? 0) < first) low = middle + 1;
    else high = middle;
  }
  const found: number[] = [];
  for (let at = low; (index[at] ?? Infinity) < first + VERSE_ROOM; at += 1)
    found.push((index[at] ?? 0) - first);
  return found;
};

/** The KJV's verses indexed by each run of `QUOTED_WORDS` words (a shorter verse by all its
 *  words), so the verses a text quotes are found without reading every verse. The index is one
 *  array of numbers: the Worker that syncs the corpus holds it in little memory. */
export const bibleOf = (verses: Iterable<KjvVerse & { readonly text: string }>): Bible => {
  const kept: { readonly verse: KjvVerse; readonly text: string }[] = [];
  const runs: number[] = [];
  const lengths = new Set<number>();
  for (const { text, ...verse } of verses) {
    const printed = text.replace(/^\s*\d+\s*/, '');
    const words = wordsOf(printed);
    if (words.length < SHORTEST_QUOTED) continue;
    const size = Math.min(QUOTED_WORDS, words.length);
    lengths.add(size);
    const at = kept.length;
    kept.push({ verse, text: printed });
    for (let from = 0; from + size <= words.length; from += 1)
      runs.push(hashOf(words.slice(from, from + size)) * VERSE_ROOM + at);
  }
  const index = Float64Array.from(runs).sort();
  return {
    quotedIn: (text) => {
      const words = wordsOf(text);
      const hits = new Set<number>();
      for (const size of lengths)
        for (let from = 0; from + size <= words.length; from += 1)
          for (const at of versesAt(index, hashOf(words.slice(from, from + size)))) hits.add(at);
      return [...hits].flatMap((at) =>
        Option.toArray(
          Option.filter(Option.fromUndefinedOr(kept[at]), (found) =>
            quotes(words, wordsOf(found.text)),
          ),
        ).map((found) => found.verse),
      );
    },
  };
};

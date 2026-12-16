/**
 * The book's alphabet: the letters, digits and punctuation an 1889 English
 * book prints. A token with a character outside it, or a quotation mark
 * inside a word ("émmedia“ely"), is OCR's misreading, settled in a question
 * by what the page's other readings print in its place.
 */

const PRINTED = String.raw`A-Za-z0-9.,;:!?'’‘"“”()\[\]\-—–&*†‡§¶£/`;
const IN_ALPHABET = new RegExp(`^[${PRINTED}]+$`);
const QUOTE_IN_WORD = /[A-Za-z][“”"‘][A-Za-z]/;

/** Whether a token is printed in the book's alphabet. */
export const inAlphabet = (token: string): boolean =>
  IN_ALPHABET.test(token) && !QUOTE_IN_WORD.test(token);

/** The tokens of a text outside the book's alphabet, in order. */
export const outsideAlphabet = (text: string): readonly string[] =>
  text.split(/\s+/).filter((token) => token.length > 0 && !inAlphabet(token));

const escape = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** A word to anchor a search by: its letters, two or more. */
const anchorOf = (token: string): string => {
  const letters = token.replace(/[^A-Za-z]/g, '');
  if (letters.length < 2) return '';
  return letters;
};

/** What one reading prints between two anchor words: the word there, '' for
 *  nothing but marks, or none when the reading does not hold the anchors. */
const between = (reading: string, before: string, after: string): readonly string[] => {
  const found = new RegExp(
    `\\b${escape(before)}\\b[^A-Za-z]*?(?:([A-Za-z][^\\s]*?)[^A-Za-z]*)?\\b${escape(after)}\\b`,
  ).exec(reading);
  if (!found) return [];
  return [found[1] ?? ''];
};

/** One token's replacement as the other readings print it: what most of
 *  them print in its place, in the alphabet, and none when they split. */
const settledToken = (
  tokens: readonly string[],
  index: number,
  readings: readonly string[],
): readonly string[] => {
  const before = anchorOf(tokens.slice(Math.max(0, index - 1), index).join(''));
  const after = anchorOf(tokens.slice(index + 1, index + 2).join(''));
  if (before.length === 0 || after.length === 0) return [];
  const said = readings
    .flatMap((reading) => between(reading, before, after))
    .filter((word) => word === '' || inAlphabet(word));
  const counts = new Map<string, number>();
  for (const word of said) counts.set(word, (counts.get(word) ?? 0) + 1);
  const ranked = [...counts].toSorted((left, right) => right[1] - left[1]);
  const [best, second] = ranked;
  if (!best || (second && second[1] === best[1])) return [];
  return [best[0]];
};

/** A question's text as the other readings settle it. */
export interface SpelledQuestion {
  readonly text: string;
  readonly settled: number;
  readonly left: readonly string[];
}

/** A question's text with each token outside the alphabet replaced by what
 *  the page's other readings print in its place, and the tokens left. */
export const settleAlphabet = (text: string, readings: readonly string[]): SpelledQuestion => {
  const flat = readings.map((reading) => reading.replace(/-\n/g, '').replace(/\s+/g, ' '));
  const tokens = text.split(' ');
  let settled = 0;
  const out: string[] = [];
  for (const [index, token] of tokens.entries()) {
    const chosen = settledToken(tokens, index, flat);
    if (token.length === 0 || inAlphabet(token) || chosen.length === 0) {
      out.push(token);
      continue;
    }
    const word = chosen.join('');
    settled += 1;
    const tail = /[.,;:?!]+$/.exec(token)?.[0] ?? '';
    if (word.length > 0) out.push(`${word.replace(/[.,;:?!]+$/, '')}${tail}`);
    else if (tail.length > 0) out.push(`${out.pop() ?? ''}${tail}`);
  }
  const joined = out.join(' ');
  return { text: joined, settled, left: outsideAlphabet(joined) };
};

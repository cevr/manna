/**
 * The book's alphabet: the letters, digits and punctuation an 1889 English
 * book prints. A token with a character outside it, or a quotation mark
 * inside a word ("émmedia“ely"), is OCR's misreading, settled in a question
 * by what the page's other readings print in its place. A word no English
 * the book knows holds (on one page of the book alone and none of the KJV's:
 * "deginning", "conguer") is settled the same way in every paragraph, to a word the book
 * knows that most of the other readings print in its place.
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

/** What the readings print in a token's place, most first. */
interface Said {
  readonly ranked: readonly (readonly [string, number])[];
  readonly holding: number;
}

/** What the other readings print in one token's place, in the alphabet:
 *  each word with how many print it, most first, and how many readings
 *  hold the token's neighbours at all. */
const saidFor = (tokens: readonly string[], index: number, readings: readonly string[]): Said => {
  const before = anchorOf(tokens.slice(Math.max(0, index - 1), index).join(''));
  const after = anchorOf(tokens.slice(index + 1, index + 2).join(''));
  if (before.length === 0 || after.length === 0) return { ranked: [], holding: 0 };
  const said = readings.flatMap((reading) => between(reading, before, after));
  const counts = new Map<string, number>();
  for (const word of said.filter((found) => found === '' || inAlphabet(found)))
    counts.set(word, (counts.get(word) ?? 0) + 1);
  return {
    ranked: [...counts].toSorted((left, right) => right[1] - left[1]),
    holding: said.length,
  };
};

/** One token's replacement as the other readings print it: what most of
 *  them print in its place, in the alphabet, and none when they split. */
const settledToken = (
  tokens: readonly string[],
  index: number,
  readings: readonly string[],
): readonly string[] => {
  const [best, second] = saidFor(tokens, index, readings).ranked;
  if (!best || (second && second[1] === best[1])) return [];
  return [best[0]];
};

/** The word most of the readings that hold a token's two neighbours on
 *  each side print in its place: two or more of them, and more than half. */
const agreedToken = (
  tokens: readonly string[],
  index: number,
  readings: readonly string[],
): string => {
  const side = (from: number, to: number) => tokens.slice(Math.max(0, from), to).map(anchorOf);
  const before = side(index - 2, index);
  const after = side(index + 1, index + 3);
  if (before.length < 2 || after.length < 2 || [...before, ...after].some((word) => !word))
    return '';
  const gap = '[^A-Za-z]+';
  const found = new RegExp(
    `\\b${before.map(escape).join(gap)}${gap}([A-Za-z][^\\s]*?)[^A-Za-z]*${gap.replace('+', '*')}\\b${after.map(escape).join(gap)}\\b`,
  );
  const said = readings.flatMap((reading) => {
    const match = found.exec(reading);
    return [match?.[1] ?? ''].filter((word) => word.length > 0);
  });
  const counts = new Map<string, number>();
  for (const word of said) counts.set(word, (counts.get(word) ?? 0) + 1);
  const best = [...counts].toSorted((left, right) => right[1] - left[1])[0];
  if (!best || best[1] < 2 || best[1] * 2 <= said.length) return '';
  return best[0];
};

/** The letters two words differ by, as edits of one into the other. */
const distance = (left: string, right: string): number => {
  let row = Array.from({ length: right.length + 1 }, (_, at) => at);
  for (const [i, char] of [...left].entries()) {
    const next = [i + 1];
    for (const [j, other] of [...right].entries())
      next.push(
        Math.min((row[j + 1] ?? 0) + 1, (next[j] ?? 0) + 1, (row[j] ?? 0) + Number(char !== other)),
      );
    row = next;
  }
  return row[right.length] ?? 0;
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

/** One word OCR misread, and the word the other readings print. */
export interface SettledWord {
  readonly from: string;
  readonly to: string;
}

/** A text with its misread words settled, and those words. */
export interface SettledText {
  readonly text: string;
  readonly settled: readonly SettledWord[];
}

/** A token's word, between its opening and closing marks. */
const WORD = /^([“"‘'([]*)([A-Za-z][A-Za-z'’/]*[A-Za-z]|[A-Za-z])([.,;:!?”"’')\]]*)$/;

/** A text with each word the book does not know (`misread`) replaced
 *  by the word the page's other readings print in its place, between the
 *  same two words on each side, when two or more and most of those that
 *  hold them agree on one, the book knows it (`known`), and it is a misreading's
 *  distance from it (two letters, or a third of the word); the words
 *  replaced. */
export const settleWords = (
  text: string,
  readings: readonly string[],
  misread: (word: string) => boolean,
  known: (word: string) => boolean,
): SettledText => {
  const flat = readings.map((reading) => reading.replace(/-\n/g, '').replace(/\s+/g, ' '));
  const tokens = text.split(' ');
  const settled: SettledWord[] = [];
  const out = tokens.map((token, index) => {
    const parts = WORD.exec(token);
    const word = parts?.[2] ?? '';
    if (!parts || word.length < 3 || !misread(word)) return token;
    const chosen = agreedToken(tokens, index, flat);
    const core = WORD.exec(chosen)?.[2] ?? '';
    const near =
      distance(core.toLowerCase(), word.toLowerCase()) <= Math.max(2, Math.floor(core.length / 3));
    if (
      core.length < 2 ||
      core.toLowerCase() === word.toLowerCase() ||
      !near ||
      !/^[A-Za-z]+$/.test(core) ||
      !known(core)
    )
      return token;
    const first = core.charAt(0);
    const cased = `${(/^[A-Z]/.test(word) && first.toUpperCase()) || first}${core.slice(1)}`;
    settled.push({ from: word, to: cased });
    return `${parts[1] ?? ''}${cased}${parts[3] ?? ''}`;
  });
  return { text: out.join(' '), settled };
};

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

/** One side of a pattern: either of two texts. */
const either = (holds: boolean, yes: string, no: string): string => {
  if (holds) return yes;
  return no;
};

/** A neighbour's anchor as a pattern: for a misread one, any word within
 *  two letters of its length (a hyphen or stray stop inside it allowed,
 *  "sec-,nd"), so a garbled reading holds no anchor. */
const anchorPattern = (word: string, misread: (word: string) => boolean): string => {
  if (word.length > 0 && misread(word))
    return `[A-Za-z][A-Za-z,.-]{${String(Math.max(0, word.length - 3))},${String(word.length + 1)}}`;
  return escape(word);
};

/** The word most of the readings that hold a token's two neighbours on
 *  each side print in its place (two words, with `pair`): two or more of
 *  them, and more than half. */
const agreedToken = (
  tokens: readonly string[],
  index: number,
  readings: readonly string[],
  pair = false,
  misread: (word: string) => boolean = () => false,
): string => {
  const side = (from: number, to: number) =>
    tokens
      .slice(Math.max(0, from), to)
      .map(anchorOf)
      .map((word) => anchorPattern(word, misread));
  const before = side(index - 2, index);
  const ending = /[?!]$/.exec(tokens[index] ?? '')?.[0] ?? '';
  const after = side(index + 1, index + 3);
  const closed = after.length === 0 && ending.length > 0;
  if (
    before.length < 2 ||
    (after.length < 2 && !closed) ||
    [...before, ...after].some((word) => !word)
  )
    return '';
  const gap = '[^A-Za-z]+';
  const tail = either(
    closed,
    `\\s*\\${ending}`,
    `[^A-Za-z]*${gap.replace('+', '*')}\\b${after.join(gap)}\\b`,
  );
  const found = new RegExp(
    `\\b${before.join(gap)}${gap}(${either(pair, '[A-Za-z]+\\s[A-Za-z]+', '[A-Za-z][^\\s?!]*?')})${tail}`,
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

/** Whether the readings' two words (`chosen`) are the misread `word` run
 *  together, both words the book knows. */
const ranTogether = (chosen: string, word: string, known: (word: string) => boolean): boolean => {
  const [first = '', second = '', ...more] = chosen.split(' ');
  return (
    more.length === 0 &&
    /^[A-Za-z]+$/.test(first + second) &&
    second.length > 0 &&
    first + second === word &&
    known(first) &&
    known(second)
  );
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
 *  distance from it (two letters, or a third of the word), in the case the
 *  readings print it, or two words the book knows that the misread word
 *  ran together ("proveit", "tocome"), printed as two on one line; each word settled before the next
 *  is read, so two misread words side by side are each read between
 *  settled neighbours; the words replaced. */
export const settleWords = (
  text: string,
  readings: readonly string[],
  misread: (word: string) => boolean,
  known: (word: string) => boolean,
): SettledText => {
  const flat = readings.map((reading) => reading.replace(/-\n/g, '').replace(/\s+/g, ' '));
  const lined = readings.map((reading) =>
    reading
      .replace(/-\n/g, '')
      .replace(/\s*\n\s*/g, ' ¶ ')
      .replace(/[ \t]+/g, ' '),
  );
  const tokens = text.split(' ');
  const settled: SettledWord[] = [];
  const settle = (token: string, index: number): string => {
    const parts = WORD.exec(token);
    const word = parts?.[2] ?? '';
    if (!parts || word.length < 3 || !misread(word)) return token;
    const chosen = agreedToken(tokens, index, flat, false, misread);
    const two = agreedToken(tokens, index, lined, true, misread);
    if (ranTogether(two, word, known)) {
      settled.push({ from: word, to: two });
      return `${parts[1] ?? ''}${two}${parts[3] ?? ''}`;
    }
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
    settled.push({ from: word, to: core });
    return `${parts[1] ?? ''}${core}${parts[3] ?? ''}`;
  };
  let index = 0;
  while (index < tokens.length) {
    const words = settle(tokens[index] ?? '', index).split(' ');
    tokens.splice(index, 1, ...words);
    index += words.length;
  }
  return { text: tokens.join(' '), settled };
};

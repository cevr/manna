import { stream } from './sample.ts';

/** A KJV word and the plainer word a reader remembers in its place. */
const SYNONYMS: ReadonlyMap<string, string> = new Map([
  ['thee', 'you'],
  ['thou', 'you'],
  ['thy', 'your'],
  ['thine', 'your'],
  ['ye', 'you'],
  ['unto', 'to'],
  ['saith', 'says'],
  ['said', 'spoke'],
  ['shall', 'will'],
  ['hath', 'has'],
  ['doth', 'does'],
  ['art', 'are'],
  ['behold', 'look'],
  ['lo', 'see'],
  ['spake', 'spoke'],
  ['cometh', 'comes'],
  ['goeth', 'goes'],
  ['giveth', 'gives'],
  ['wherefore', 'therefore'],
  ['whosoever', 'whoever'],
  ['upon', 'on'],
  ['nigh', 'near'],
  ['beseech', 'urge'],
  ['brethren', 'brothers'],
  ['iniquity', 'sin'],
  ['transgression', 'sin'],
  ['wrath', 'anger'],
  ['glory', 'honour'],
  ['everlasting', 'eternal'],
  ['wicked', 'evil'],
  ['righteous', 'just'],
  ['heaven', 'sky'],
  ['children', 'sons'],
  ['people', 'nation'],
  ['great', 'mighty'],
  ['fear', 'dread'],
  ['seek', 'look for'],
  ['commandments', 'laws'],
  ['servant', 'slave'],
  ['king', 'ruler'],
]);

/** The small words a reader gets wrong, each swapped for the next in the ring. */
const SMALL = ['the', 'a', 'of', 'in', 'and', 'but', 'to', 'for', 'with', 'by', 'that', 'which'];

/** A garbled query and the changes that made it. */
export interface Garbled {
  readonly query: string;
  readonly ops: readonly string[];
}

/** A verse's words as a reader types them: lower case, no marks, no italics brackets. */
export const wordsOf = (text: string): readonly string[] =>
  text
    .replace(/[¶[\]]/gu, '')
    .toLowerCase()
    .replace(/[^a-z' ]+/gu, ' ')
    .split(' ')
    .filter((word) => word.length > 0);

const WINDOW = 12;

/** Where each clause of a verse starts, as word positions: the first word, and each word
 *  after a comma, colon, semicolon or stop, while eight words still follow. */
const clauseStarts = (text: string): readonly number[] => {
  const tokens = text
    .replace(/[¶[\]]/gu, '')
    .split(/\s+/u)
    .filter((token) => /[a-z]/iu.test(token));
  return tokens.flatMap((token, index) => {
    const opens = index === 0 || /[,;:.]$/u.test(tokens[index - 1] ?? '');
    if (opens && tokens.length - index >= 8) return [index];
    return [];
  });
};

/** KJV wording as half remembered, by a fixed script: at most twelve words from the start of
 *  one clause, then up to two archaic words made plain, one or two words dropped, one
 *  neighbouring pair swapped and one small word made wrong. The same seed gives the same query. */
export const garble = (text: string, seed: number): Garbled => {
  const next = stream(seed);
  const all = wordsOf(text);
  const starts = clauseStarts(text);
  const start = starts[Math.floor(next() * starts.length)] ?? 0;
  const words = all.slice(start, start + WINDOW);
  const ops: Array<string> = [];
  if (words.length < all.length) ops.push(`window ${start + 1}-${start + words.length}`);
  let swapped = 0;
  for (let index = 0; index < words.length && swapped < 2; index += 1) {
    const plain = SYNONYMS.get(words[index] ?? '') ?? '';
    if (plain !== '' && next() < 0.7) {
      ops.push(`synonym ${words[index]}>${plain}`);
      words[index] = plain;
      swapped += 1;
    }
  }
  const drops = 1 + Number(words.length > 9 && next() < 0.5);
  for (let count = 0; count < drops && words.length > 4; count += 1) {
    const at = 1 + Math.floor(next() * (words.length - 1));
    ops.push(`drop ${words[at]}`);
    words.splice(at, 1);
  }
  const pair = Math.floor(next() * (words.length - 1));
  const left = words[pair] ?? '';
  const right = words[pair + 1] ?? '';
  if (left !== right) {
    words[pair] = right;
    words[pair + 1] = left;
    ops.push(`swap ${left}/${right}`);
  }
  const small = words.flatMap((word, index) => {
    if (SMALL.includes(word)) return [index];
    return [];
  });
  if (small.length > 0) {
    const target = small[Math.floor(next() * small.length)] ?? 0;
    const was = words[target] ?? '';
    const wrong = SMALL[(SMALL.indexOf(was) + 1 + Math.floor(next() * 3)) % SMALL.length] ?? was;
    words[target] = wrong;
    ops.push(`wrong ${was}>${wrong}`);
  }
  return { query: words.join(' '), ops };
};

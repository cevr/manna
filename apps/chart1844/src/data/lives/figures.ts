import { Option } from 'effect';

/** A number a text prints: its value, whether it counts a place (eleventh, 22d) and the words that print it. */
export type Figure = { readonly value: number; readonly ordinal: boolean; readonly text: string };

type Word =
  | { readonly kind: 'small'; readonly value: number; readonly ordinal: boolean }
  | { readonly kind: 'scale'; readonly value: number; readonly ordinal: boolean };

const SMALL = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];
const PLACES = [
  '',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
  'thirteenth',
  'fourteenth',
  'fifteenth',
  'sixteenth',
  'seventeenth',
  'eighteenth',
  'nineteenth',
];
const TENS = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const SCORES = new Map([
  ['twoscore', 40],
  ['threescore', 60],
  ['fourscore', 80],
]);

/** Every number word and the value it stands for: the one mapping by which a word and a figure carry each other. */
export const NUMBER_WORDS: ReadonlyMap<string, Word> = new Map<string, Word>([
  ...SMALL.slice(1).map(
    (word, index) => [word, { kind: 'small', value: index + 1, ordinal: false }] as const,
  ),
  ...PLACES.slice(1).map(
    (word, index) => [word, { kind: 'small', value: index + 1, ordinal: true }] as const,
  ),
  ...TENS.map(
    (word, index) => [word, { kind: 'small', value: 20 + index * 10, ordinal: false }] as const,
  ),
  ...TENS.map(
    (word, index) =>
      [
        word.replace(/y$/, 'ieth'),
        { kind: 'small', value: 20 + index * 10, ordinal: true },
      ] as const,
  ),
  ...[...SCORES].map(([word, value]) => [word, { kind: 'small', value, ordinal: false }] as const),
  ['hundred', { kind: 'scale', value: 100, ordinal: false }],
  ['hundredth', { kind: 'scale', value: 100, ordinal: true }],
  ['thousand', { kind: 'scale', value: 1000, ordinal: false }],
  ['thousandth', { kind: 'scale', value: 1000, ordinal: true }],
]);

const isUnit = (word: Word) => word.kind === 'small' && word.value < 10;
const isTens = (word: Word) => word.kind === 'small' && word.value >= 20 && word.value % 10 === 0;

/** Whether a number word may follow another in one number, with "and" between them or not. */
const follows = (previous: Word, next: Word, joined: boolean) => {
  if (next.kind === 'scale')
    return !joined && (previous.kind === 'small' || previous.value < next.value);
  if (previous.kind === 'scale') return true;
  if (isTens(previous) && isUnit(next)) return true;
  return joined && isUnit(previous) && isTens(next);
};

type Token = {
  readonly word: string;
  readonly start: number;
  readonly end: number;
  readonly digits: Option.Option<string>;
  readonly ending: Option.Option<string>;
};

/** A number being read: what the thousands so far add up to, the group under a thousand, and its last word. */
type Count = { readonly total: number; readonly current: number; readonly last: Word };

const counted = (count: Count, word: Word): Count => {
  if (word.kind === 'scale' && word.value === 1000) {
    return { total: count.total + Math.max(count.current, 1) * 1000, current: 0, last: word };
  }
  if (word.kind === 'scale')
    return { ...count, current: Math.max(count.current, 1) * word.value, last: word };
  return { ...count, current: count.current + word.value, last: word };
};

const TOKEN = /(\d{1,3}(?:,\d{3})+|\d+)(st|nd|rd|th|d)?(?![A-Za-z0-9])|\d+|[A-Za-z]+/g;

const tokensOf = (text: string): ReadonlyArray<Token> =>
  [...text.matchAll(TOKEN)].map((match) => ({
    word: match[0],
    start: match.index,
    end: match.index + match[0].length,
    digits: Option.fromUndefinedOr(match[1]),
    ending: Option.fromUndefinedOr(match[2]),
  }));

const tokenAt = (tokens: ReadonlyArray<Token>, at: number) => Option.fromUndefinedOr(tokens[at]);

const wordAt = (tokens: ReadonlyArray<Token>, at: number) =>
  Option.flatMap(tokenAt(tokens, at), (token) =>
    Option.fromUndefinedOr(NUMBER_WORDS.get(token.word.toLowerCase())),
  );

const gapAfter = (text: string, tokens: ReadonlyArray<Token>, at: number) =>
  text.slice(
    Option.match(tokenAt(tokens, at), { onNone: () => text.length, onSome: (token) => token.end }),
    Option.match(tokenAt(tokens, at + 1), {
      onNone: () => text.length,
      onSome: (token) => token.start,
    }),
  );

const spaced = (gap: string) => /^\s+$/.test(gap);

/** The word a number phrase opens with: a number word, or "a" or "an" before hundred or thousand. */
const opening = (text: string, tokens: ReadonlyArray<Token>, at: number): Option.Option<Word> => {
  const article = Option.exists(tokenAt(tokens, at), (token) => /^an?$/i.test(token.word));
  if (
    article &&
    spaced(gapAfter(text, tokens, at)) &&
    Option.exists(wordAt(tokens, at + 1), (word) => word.kind === 'scale')
  ) {
    return Option.some({ kind: 'small', value: 1, ordinal: false });
  }
  return wordAt(tokens, at);
};

/** The next word of a number phrase after the token at `last`, with "and" between them or not, and where it stands. */
const nextWord = (text: string, tokens: ReadonlyArray<Token>, last: number, previous: Word) => {
  const gap = gapAfter(text, tokens, last);
  const joined =
    spaced(gap) &&
    Option.exists(tokenAt(tokens, last + 1), (token) => /^and$/i.test(token.word)) &&
    spaced(gapAfter(text, tokens, last + 1));
  const at = last + 1 + Number(joined);
  return Option.filter(
    Option.map(wordAt(tokens, at), (word) => ({ word, at })),
    ({ word }) => !previous.ordinal && /^[\s-]+$/.test(gap) && follows(previous, word, joined),
  );
};

/** The number phrase opening at a token, whole, and the index of its last token. */
const phraseAt = (text: string, tokens: ReadonlyArray<Token>, at: number, first: Word) => {
  let count = counted({ total: 0, current: 0, last: first }, first);
  let last = at;
  for (;;) {
    const next = nextWord(text, tokens, last, count.last);
    if (Option.isNone(next)) break;
    count = counted(count, next.value.word);
    last = next.value.at;
  }
  const from = Option.match(tokenAt(tokens, at), {
    onNone: () => 0,
    onSome: (token) => token.start,
  });
  const to = Option.match(tokenAt(tokens, last), {
    onNone: () => text.length,
    onSome: (token) => token.end,
  });
  return {
    figure: {
      value: count.total + count.current,
      ordinal: count.last.ordinal,
      text: text.slice(from, to),
    },
    last,
  };
};

const digitFigure = (token: Token): Figure => ({
  value: Number(Option.getOrElse(token.digits, () => token.word).replaceAll(',', '')),
  ordinal: Option.isSome(token.ending),
  text: token.word,
});

/**
 * The numbers a text prints, each whole: a run of digits (with or without thousands commas, with an ordinal ending
 * or not), or a whole phrase of number words ("four hundred and thirty-four", "a thousand two hundred and
 * threescore", "two and twenty", "twenty-second"), never a part of a longer one.
 */
export const numbersIn = (text: string): ReadonlyArray<Figure> => {
  const tokens = tokensOf(text);
  const figures: Array<Figure> = [];
  let index = 0;
  for (;;) {
    const token = tokenAt(tokens, index);
    if (Option.isNone(token)) return figures;
    if (/^\d/.test(token.value.word)) {
      figures.push(digitFigure(token.value));
      index += 1;
      continue;
    }
    const first = opening(text, tokens, index);
    if (Option.isNone(first)) {
      index += 1;
      continue;
    }
    const phrase = phraseAt(text, tokens, index, first.value);
    figures.push(phrase.figure);
    index = phrase.last + 1;
  }
};

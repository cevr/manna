import { Option } from 'effect';

/** A number a text prints: its value, whether it counts a place (eleventh, 22d) and the words that print it. */
export type Figure = { readonly value: number; readonly ordinal: boolean; readonly text: string };

/**
 * A number word: a unit, teen, tens or ordinal (`small`); a score compound such as threescore (`score`), which takes a
 * unit or teen after "and"; a multiplier such as hundred, dozen or million (`scale`); or a word that is a number on
 * its own and joins no other (`alone`: once, twice, thrice, double, triple and their kin, and a number word's -fold).
 */
type Word = {
  readonly kind: 'small' | 'score' | 'scale' | 'alone';
  readonly value: number;
  readonly ordinal: boolean;
};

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
const SCALES: ReadonlyArray<readonly [string, number]> = [
  ['pair', 2],
  ['couple', 2],
  ['dozen', 12],
  ['score', 20],
  ['hundred', 100],
  ['thousand', 1000],
  ['million', 1_000_000],
  ['billion', 1_000_000_000],
  ['trillion', 1_000_000_000_000],
];
const ALONE: ReadonlyArray<readonly [string, number]> = [
  ['once', 1],
  ['twice', 2],
  ['thrice', 3],
  ['double', 2],
  ['doubles', 2],
  ['doubled', 2],
  ['triple', 3],
  ['triples', 3],
  ['tripled', 3],
  ['treble', 3],
  ['quadruple', 4],
  ['twain', 2],
  ['twin', 2],
  ['twins', 2],
];

const entry = (kind: Word['kind'], value: number, ordinal = false): Word => ({
  kind,
  value,
  ordinal,
});

/**
 * Every number word and the value it stands for: the one mapping by which a word and a figure carry each other.
 * The units one to nineteen and their ordinals, the tens and theirs, the score compounds twoscore to ninescore, the
 * multipliers pair, couple, dozen, score, hundred, thousand, million, billion and trillion (and the ordinals hundredth
 * and thousandth), once, twice and thrice, the multiples double, triple, treble and quadruple, and twain and twins. `numberWord` adds
 * each cardinal's -fold.
 */
export const NUMBER_WORDS: ReadonlyMap<string, Word> = new Map<string, Word>([
  ...SMALL.slice(1).map((each, index) => [each, entry('small', index + 1)] as const),
  ...PLACES.slice(1).map((each, index) => [each, entry('small', index + 1, true)] as const),
  ...TENS.map((each, index) => [each, entry('small', 20 + index * 10)] as const),
  ...TENS.map(
    (each, index) => [each.replace(/y$/, 'ieth'), entry('small', 20 + index * 10, true)] as const,
  ),
  ...SMALL.slice(2, 10).map(
    (each, index) => [`${each}score`, entry('score', (index + 2) * 20)] as const,
  ),
  ...SCALES.map(([each, value]) => [each, entry('scale', value)] as const),
  ['hundredth', entry('scale', 100, true)],
  ['thousandth', entry('scale', 1000, true)],
  ...ALONE.map(([each, value]) => [each, entry('alone', value)] as const),
]);

/** The number a word stands for: a word of `NUMBER_WORDS`, or a cardinal of it with -fold (sevenfold, an hundredfold), alone. */
export const numberWord = (text: string): Option.Option<Word> => {
  const lower = text.toLowerCase();
  return Option.orElse(Option.fromUndefinedOr(NUMBER_WORDS.get(lower)), () =>
    Option.map(
      Option.filter(
        Option.fromUndefinedOr(NUMBER_WORDS.get(lower.replace(/fold$/, ''))),
        (stem) => lower.endsWith('fold') && !stem.ordinal && stem.kind !== 'alone',
      ),
      (stem) => entry('alone', stem.value),
    ),
  );
};

const isUnit = (each: Word) => each.kind === 'small' && each.value < 10;
const isUnder20 = (each: Word) => each.kind === 'small' && each.value < 20;
const isTens = (each: Word) => each.kind === 'small' && each.value >= 20 && each.value % 10 === 0;

/** Whether a number word may follow another in one number, with "and" between them or not. */
const follows = (previous: Word, next: Word, joined: boolean) => {
  if (previous.kind === 'alone' || next.kind === 'alone') return false;
  if (next.kind === 'scale') return !joined && previous.value < next.value;
  if (previous.kind === 'scale') return true;
  if (previous.kind === 'score') return joined && isUnder20(next);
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
  if (word.kind === 'scale' && word.value >= 1000) {
    return { total: count.total + Math.max(count.current, 1) * word.value, current: 0, last: word };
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
  Option.flatMap(tokenAt(tokens, at), (token) => numberWord(token.word));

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

import { Option } from 'effect';
import { BIBLE_BOOKS } from '../bible/canon.js';
import { kjvChapterEnds } from '../bible/chapter-ends.js';

/** One verse a text names. */
interface NamedVerse {
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

const UNITS = 'first second third fourth fifth sixth seventh eighth ninth'.split(' ');
const TEENS =
  'tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth'.split(
    ' ',
  );
const TENS = 'twent thirt fort fift sixt sevent eight ninet'.split(' ');

/** The number of each ordinal in words, to ninety-ninth. */
const WORDED: ReadonlyMap<string, number> = new Map([
  ...[...UNITS, ...TEENS].map((word, at) => [word, at + 1] as const),
  ...TENS.flatMap((stem, at) => [
    [`${stem}ieth`, (at + 2) * 10] as const,
    ...UNITS.map((unit, one) => [`${stem}y-${unit}`, (at + 2) * 10 + one + 1] as const),
  ]),
]);

const HUNDRED = String.raw`(?:(?:one|a)\s+)?hundred\s+and\s+`;
const ORDINAL = String.raw`(?:\d{1,3}(?:st|nd|rd|th|d)|(?:${HUNDRED})?(?:${[...WORDED.keys()]
  .toSorted((left, right) => right.length - left.length)
  .join('|')}))\b`;
const VERSES = String.raw`(?<verses>${ORDINAL}(?:\s*(?:,\s*and\b|,|\band\b|\bto\b)\s*(?:the\s+)?${ORDINAL})*),?\s+verses?\b`;
const BOOK = String.raw`(?:(?:the\s+)?(?:book|gospel|epistle|prophecy)\s+(?:of|by|to)\s+(?:the\s+)?)?(?<book>(?:(?:first|second|third|[1-3](?:st|nd|rd|d)?|I{1,3})\s+)?(?:Psalms|${[
  ...new Set(BIBLE_BOOKS.map((book) => book.name.replace(/^[1-3]\s*/, ''))),
].join('|')}))\b`;

/** The forms that name a verse in words with its chapter and book: "the 18th and 19th verses of the
 *  6th chapter of Ephesians", "the third chapter of Genesis and fifteenth verse", "the fourth verse
 *  of the ninetieth Psalm". */
const NAMED: readonly RegExp[] = [
  String.raw`\b${VERSES}\s+(?:of|in)\s+(?:the\s+)?(?<chapter>${ORDINAL})\s+chapter\s+(?:of|in|to)\s+(?:the\s+)?${BOOK}`,
  String.raw`\b(?<chapter>${ORDINAL})\s+chapter\s+(?:of|in|to)\s+(?:the\s+)?${BOOK},?\s+(?:and\s+)?(?:the\s+)?${VERSES}`,
  String.raw`\b${VERSES}\s+(?:of|in)\s+(?:the\s+)?(?<chapter>${ORDINAL})\s+(?<book>Psalm)\b`,
].map((form) => new RegExp(form, 'gi'));

const LEADING_HUNDRED = new RegExp(`^${HUNDRED}`);

const numberOf = (ordinal: string): number => {
  const printed = ordinal.toLowerCase();
  const small = printed.replace(LEADING_HUNDRED, '');
  return Option.getOrElse(
    Option.liftPredicate(Number.parseInt(printed, 10), (digits) => !Number.isNaN(digits)),
    () => Number(small !== printed) * 100 + (WORDED.get(small) ?? 0),
  );
};

/** The number before a book's name ("Second Peter", "1st John", "II Kings"), in canon's figures. */
const BOOK_ORDINALS: ReadonlyMap<string, string> = new Map(
  [
    ['1', '1st', 'first', 'i'],
    ['2', '2nd', '2d', 'second', 'ii'],
    ['3', '3rd', '3d', 'third', 'iii'],
  ].flatMap(([figure = '', ...forms]) => [figure, ...forms].map((form) => [form, figure] as const)),
);

/** The canon's number of each book by its name in lower case, the Psalms by one psalm too. */
const BOOK_NUMBERS: ReadonlyMap<string, number> = new Map(
  BIBLE_BOOKS.flatMap((book) =>
    [book.name, book.name.replace(/^Psalms$/, 'Psalm')].map(
      (name) => [name.toLowerCase(), book.number] as const,
    ),
  ),
);

const bookNamed = (printed: string): Option.Option<number> =>
  Option.fromUndefinedOr(
    BOOK_NUMBERS.get(
      printed
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .replace(/^\S+(?= )/, (first) => BOOK_ORDINALS.get(first) ?? first),
    ),
  );

const LISTED = new RegExp(String.raw`(?<to>\bto\s+(?:the\s+)?)?(?<ordinal>${ORDINAL})`, 'gi');

/** The numbers a list of ordinals names, "to" as the range between two. */
const listed = (list: string): readonly number[] => {
  const named = [...list.matchAll(LISTED)].map(({ groups }) => ({
    number: numberOf(groups?.['ordinal'] ?? ''),
    to: Option.fromUndefinedOr(groups?.['to']),
  }));
  return named.flatMap(({ number, to }, at) => {
    const first = Option.match(to, {
      onNone: () => number,
      onSome: () => (named[at - 1]?.number ?? number - 1) + 1,
    });
    return Array.from({ length: Math.max(0, number - first + 1) }, (_, next) => first + next);
  });
};

/** Each verse a text names in words with its chapter and book, as a paragraph that prints no figures
 *  cites one. A local book's reader reports these for its maker to place (`readCitations`); the index
 *  has none to ask, so it reads those that name all three. */
export const wordedVerses = (text: string): readonly NamedVerse[] =>
  NAMED.flatMap((form) =>
    [...text.matchAll(form)].flatMap(({ groups }) => {
      const chapter = numberOf(groups?.['chapter'] ?? '');
      return Option.match(bookNamed(groups?.['book'] ?? ''), {
        onNone: () => [],
        onSome: (book) =>
          listed(groups?.['verses'] ?? '')
            .filter((verse) =>
              Option.exists(kjvChapterEnds(book, chapter), (last) => verse >= 1 && verse <= last),
            )
            .map((verse) => ({ book, chapter, verse })),
      });
    }),
  );

/** Everything `wordedVerses` reads a text by, for the stamp an index carries. */
export const WORDED_RULE: readonly unknown[] = [
  ...NAMED,
  LISTED,
  LEADING_HUNDRED,
  ...WORDED,
  ...BOOK_ORDINALS,
  numberOf,
  bookNamed,
  listed,
  wordedVerses,
];

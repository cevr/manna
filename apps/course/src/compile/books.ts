import { Array as Arr, Option } from 'effect';

import type { BookId } from '../content/schema.ts';

interface Book {
  readonly id: BookId;
  readonly code: string;
  readonly title: string;
  readonly author: string;
  /** The book as the plan's size table names it. */
  readonly named: string;
}

/** The nine source books, in the order the course takes them. */
export const BOOKS: ReadonlyArray<Book> = [
  {
    id: 'sdp',
    code: 'SDP',
    title: 'The Story of Daniel the Prophet',
    author: 'Stephen Haskell',
    named: 'Daniel the Prophet (SDP)',
  },
  {
    id: 'ssp',
    code: 'SSP',
    title: 'The Story of the Seer of Patmos',
    author: 'Stephen Haskell',
    named: 'Seer of Patmos (SSP)',
  },
  {
    id: 'cis',
    code: 'CIS',
    title: 'The Cross and Its Shadow',
    author: 'Stephen Haskell',
    named: 'Cross and Its Shadow (CIS)',
  },
  {
    id: 'pp',
    code: 'PP',
    title: 'Patriarchs and Prophets',
    author: 'Ellen White',
    named: 'Patriarchs and Prophets',
  },
  {
    id: 'pk',
    code: 'PK',
    title: 'Prophets and Kings',
    author: 'Ellen White',
    named: 'Prophets and Kings',
  },
  {
    id: 'da',
    code: 'DA',
    title: 'The Desire of Ages',
    author: 'Ellen White',
    named: 'Desire of Ages',
  },
  {
    id: 'aa',
    code: 'AA',
    title: 'The Acts of the Apostles',
    author: 'Ellen White',
    named: 'Acts of the Apostles',
  },
  {
    id: 'gc',
    code: 'GC',
    title: 'The Great Controversy',
    author: 'Ellen White',
    named: 'Great Controversy',
  },
  {
    id: 'dar',
    code: 'DAR',
    title: 'Daniel and the Revelation',
    author: 'Uriah Smith',
    named: "Smith's Daniel and the Revelation",
  },
];

/** The other books the plan itself spells out (its "Short names"), by code. */
const OTHERS = new Map(
  Object.entries({
    BHB: 'Bible Handbook',
    DAR1909: 'Daniel and the Revelation, 1909',
    GC88: 'The Great Controversy, 1888',
    EW: 'Early Writings',
    SYNPT: 'Synopsis of the Present Truth',
    BRHC89: 'Bible Readings for the Home Circle, 1889',
    MWM: 'William Miller',
    MWV1: 'William Miller',
    MWV2: 'William Miller',
  }),
);

/** The title behind a book's code, empty for a code the plan does not spell out. */
export const titleOf = (code: string) =>
  Option.match(
    Arr.findFirst(BOOKS, (book) => book.code === code),
    {
      onNone: () => Option.getOrElse(Option.fromUndefinedOr(OTHERS.get(code)), () => ''),
      onSome: (book) => book.title,
    },
  );

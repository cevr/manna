import { Option } from 'effect';
import { type FindingKind, type Finding } from './findings.ts';

/** A finding the book's own print explains, by its paragraph's page, its
 *  kind and the start of its token. */
interface Explained {
  readonly page: number;
  /** A wrong link the reader makes that the format cannot prevent: counted apart. */
  readonly owed?: boolean;
  readonly kind?: FindingKind;
  readonly token?: string;
  /** The chapter a look places a page's relative citations in ("Daniel
   *  11"): it explains a link into that chapter alone. */
  readonly place?: string;
  readonly why: string;
}

const OTHER_WORK = 'a chapter of another work, which the reader takes for a relative chapter';

/** The findings the page explains: none of them is a fault of the transcription. */
export const EXPLAINED: readonly Explained[] = [
  {
    page: 283,
    kind: 'the readings print otherwise',
    token: 'Num. 4:15',
    why: 'the plate prints "Num. 4 : 15" with the 5 broken, which the readings take for "1"; the quoted words ("they shall not touch any holy thing, lest they die") are Num. 4:15\'s',
  },
  {
    page: 428,
    kind: 'the readings print otherwise',
    token: 'Dan. 7:11',
    why: 'the diagram prints "Body of Beast Destroyed. Dan. 7:11." beside "Dan. 7:25; Rev. 13:5" a column away; the readings\' window lands on the other label',
  },
  { page: 320, token: '5:20', why: 'a clock time: "There is one at 5:20"' },
  {
    page: 513,
    kind: 'unlinked',
    token: '2 Peter 4:7',
    why: 'the page prints "2 Peter 4:7" for 1 Peter 4:7 (crops/p513-2peter47.png); kept as printed, so it has no verse to link',
  },
  {
    page: 32,
    token: 'chap. 23',
    why: `${OTHER_WORK}: "The Catholic Christian Instructed," chap. 23`,
  },
  {
    page: 231,
    token: 'chap. 4',
    why: `${OTHER_WORK}: Maclaine's Mosheim, cent. 2, part 2, chap. 4`,
  },
  { page: 233, token: 'chap. 5', why: `${OTHER_WORK}: Polydorus, book 6, chap. 5` },
  {
    page: 363,
    token: 'chap. 2',
    why: `${OTHER_WORK}: Josephus's Jewish Antiquities, book 12, chap. 2`,
  },
  {
    page: 402,
    token: 'chap.',
    why: `${OTHER_WORK}: Coleman's Ancient Christianity, chap. 26; Jones's Church History, vol. 2, chap. 5`,
  },
  {
    page: 407,
    token: 'chap. 3',
    why: `${OTHER_WORK}: Ecclesiastical History, cent. 4, part 2, chap. 3`,
  },
  { page: 420, token: 'chap.', why: `${OTHER_WORK}: Gibbon's Rome, chap. 33 and 36` },
  { page: 421, token: 'chap. 34', why: `${OTHER_WORK}: Gibbon's Rome, chap. 34` },
  { page: 422, token: 'chap. 46', why: `${OTHER_WORK}: Gibbon's Rome, chap. 46` },
  { page: 423, token: 'chap. 57', why: `${OTHER_WORK}: Gibbon's Rome, chap. 57` },
  { page: 424, token: 'chap. 57', why: `${OTHER_WORK}: Gibbon's Rome, chap. 57` },

  {
    page: 51,
    kind: 'book named in words',
    token: 'Chap. 7:25 → Daniel 7:25',
    why: 'the page: "Daniel had reference when he said, He shall “think to change times and laws” Chap 7:25" (place-crops/p51-chap725.png)',
  },
  {
    page: 99,
    kind: 'relative with no anchor',
    token: 'chapter 10 → Revelation 10:1',
    why: 'a look: "an angel seen by John, as recorded in chapter 10", answered by Rev. 10:1 quoted (place-crops/p99-chapter10.png)',
  },
  {
    page: 121,
    kind: 'book named in words',
    token: 'chap. 10:37 → Matthew 10:37',
    why: 'the page: "Matthew, chap. 10:37" and "St. Matthew (chap. 10:37)" (place-crops/p121-matthewchap10.png, p121-stmatthew.png)',
  },
  ...[391, 392, 393, 394].map((page) => ({
    page,
    place: 'Daniel 11',
    why: 'a look: the reading on the Eastern Question goes through Daniel 11 verse by verse ("The eleventh chapter of Daniel entire is a literal historical prophecy"; place-crops/p391-*.png, p392-*.png, p393-verses615.png, p394-verses4143.png)',
  })),
  ...[422, 423].map((page) => ({
    page,
    kind: 'relative with no anchor' as const,
    place: 'Revelation 9',
    why: 'a look: the trumpets reading on Revelation 9, "Rev. 9:1, 2" in question 16, "the locusts of verse 3", "verse 4 — that they should not hurt grass", "verses 6-9", "verse 9 says, The sound of their wings", "Verse 11 states that they had a king over them" (crops/p422-top.jpg, p423-verses69.png)',
  })),
  {
    page: 424,
    kind: 'relative with no anchor',
    place: 'Revelation 9',
    why: 'a look: the trumpets reading on Revelation 9, "verses 12 and 13", "the four angels of verse 14" (place-crops/p424-verses12and13.png, p424-verse14.png)',
  },
];

export const explains = (entry: Explained, finding: Finding): boolean =>
  entry.page === finding.page &&
  (entry.kind ?? finding.kind) === finding.kind &&
  finding.token.startsWith(entry.token ?? '') &&
  Option.match(Option.fromUndefinedOr(entry.place), {
    onNone: () => true,
    onSome: (place) => finding.token.includes(`→ ${place}:`),
  });

/** A link the reader in packages/core narrows where the page prints a
 *  citation right: its first verse is right and its span short ("verses 12
 *  and 13" stored as verse 12). Each is keyed by its paragraph, the form the
 *  page prints and the links stored over it today, so a changed text, a
 *  changed link or a new case fails the point; the reader is to be fixed. */
export interface Narrowed {
  readonly refcode: string;
  readonly printed: string;
  readonly stored: string;
}

/** The links the reader narrows, by printed shape: "X and Y" of verses, and
 *  a range in a book of one chapter. */
export const NARROWED: readonly Narrowed[] = [];

/** A citation the page misprints so that it names no verse ("2 Peter 4:7",
 *  2 Peter having three chapters): the book keeps the print and links
 *  nothing. Each is keyed by its paragraph and printed form, and holds only
 *  while nothing is stored over it (orchestrator, round 2). */
export interface Misprint {
  readonly refcode: string;
  readonly printed: string;
  readonly why: string;
}

export const MISPRINTS: readonly Misprint[] = [
  {
    refcode: 'BRHC89 513.8',
    printed: '2 Peter 4:7',
    why: 'the plate prints "2 Peter 4:7" after the words of 1 Peter 4:7 (crops/p513-2peter47.png)',
  },
];

/** The explanation of a finding, if the page gives one. */
export const explanationOf = (finding: Finding): Option.Option<string> =>
  Option.map(
    Option.fromUndefinedOr(EXPLAINED.find((entry) => explains(entry, finding))),
    (entry) => entry.why,
  );

/**
 * The Scripture citations in a paragraph's printed text, found and read the
 * way the corpus links them: each becomes a `ScriptureRef` node titled with
 * its first verse in full ("Hebrews 11:26") around the text as printed, so
 * `manna egw relink` reads the same verses from a local book as from a
 * platform one.
 *
 * The printed shapes read (FORMAT.md lists them all):
 * - an explicit citation, which prints its book: "Heb. 11:26", "1 Cor. 10:2-4",
 *   "I Peter 1:9, 10", "Rom. 6:23; 5:12" (a later chapter of the same book),
 *   "Dan. viii. 14" (a Roman chapter, linked as "Daniel 8:14"), "Ps. 23" and
 *   "Daniel 2, 7 and 8" (chapters whole); always linked. A list or a range joined by "and" is one citation ("Dan.
 *   11:36 and 37", "Jude 14 and 15"), up to a number that is no verse there;
 * - a relative citation, which prints none: a verse ("Verse 31", "ver. 9",
 *   "v.9"), a chapter ("chap. 5:3", "chapter 7") or a bare chapter and verse
 *   ("25:34, 35"); linked only when its paragraph anchors it (`anchorOf`),
 *   else reported in `unlinked`.
 * A citation whose book or chapter the KJV lacks stays text, and is reported
 * in `unread` so a check can show it.
 */

import { Option } from 'effect';

import { BIBLE_BOOK_ALIASES, BIBLE_BOOKS, getBibleBook } from '../bible/canon.js';
import { kjvChapterEnds } from '../bible/chapter-ends.js';
import { parseBibleQuery } from '../bible/parse.js';
import type { Node } from '../egw/ast.js';

/** Where a relative citation stands: a book and chapter (0 when only the book is known). */
export interface CitationPlace {
  readonly book: number;
  readonly chapter: number;
}

/** One citation found: where it lies in the text, what it printed, and the
 *  verses it names (KJV numbering), the first being its title's. */
export interface Citation {
  readonly start: number;
  readonly end: number;
  readonly printed: string;
  readonly linked: string;
  readonly title: string;
  readonly book: number;
  readonly verses: readonly { readonly chapter: number; readonly verse: number }[];
  /** The chapters it names whole ("Ps. 23"), linked as the platform links
   *  them: titled with their first verse, read as the chapter alone. */
  readonly chapters: readonly number[];
  readonly relative: boolean;
  /** Whether its chapter was printed in Roman numerals ("Dan. viii. 14"): its link then
   *  prints the book's name and an Arabic chapter ("Daniel 8:14"), as the platform's books do. */
  readonly converted: boolean;
}

/** A relative citation left unlinked because nothing anchors it: where it lies, what it
 *  printed, and the verse an explicit citation earlier in its paragraph suggests ("Daniel
 *  8:14" for a "verse 14" after "Dan. 8:13"), which a person accepts by declaring the place. */
export interface Unlinked {
  readonly start: number;
  readonly end: number;
  readonly printed: string;
  readonly candidate: Option.Option<string>;
}

/** What reading one paragraph found: its citations, the printed ones it could
 *  not read, the relative ones it would not guess (`unlinked`), its nodes, and the place
 *  its last citation leaves. */
export interface CitationReading {
  readonly citations: readonly Citation[];
  readonly unread: readonly string[];
  readonly unlinked: readonly Unlinked[];
  readonly nodes: readonly Node[];
  readonly place: Option.Option<CitationPlace>;
}

/** Old abbreviations the canon's aliases lack, as nineteenth-century books
 *  print them, an ordinal's book under its ordinal ("1 jno"). */
const OLD_ABBREVIATIONS: ReadonlyMap<string, number> = new Map([
  ['cant', 22],
  ['canticles', 22],
  ['song of sol', 22],
  ['song of songs', 22],
  ['eccles', 21],
  ['eccl', 21],
  ['ezek', 26],
  ['eze', 26],
  ['jas', 59],
  ['phile', 57],
  ['philem', 57],
  ['thes', 52],
  ['jno', 43],
  ['1 jno', 62],
  ['2 jno', 63],
  ['3 jno', 64],
  ['1 thes', 52],
  ['2 thes', 53],
  ['apoc', 66],
  ['apocalypse', 66],
]);

const escape = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const NAME_TOKENS: readonly string[] = [
  ...new Set([
    ...[...BIBLE_BOOK_ALIASES.keys()].map((alias) => alias.replace(/^[1-3]\s*/, '')),
    ...BIBLE_BOOKS.map((book) => book.name.replace(/^[1-3]\s*/, '').toLowerCase()),
    ...[...OLD_ABBREVIATIONS.keys()].map((alias) => alias.replace(/^[1-3]\s*/, '')),
  ]),
]
  .filter((token) => /^[a-z][a-z ]*$/.test(token) && token.length >= 2)
  .toSorted((left, right) => right.length - left.length);

/** A token as a pattern that matches it capitalised, the rest in any case:
 *  the scanner's patterns are case-sensitive so a range's lookahead can tell a
 *  capitalised word from a lower-case one. */
const capitalised = (token: string): string =>
  [...token]
    .map((char, index) => {
      if (index === 0) return escape(char.toUpperCase());
      if (/[a-z]/.test(char)) return `[${char}${char.toUpperCase()}]`;
      return escape(char);
    })
    .join('');

const NUMBER = String.raw`\d{1,3}`;
/** A range or list continuing a citation: "-4", ", 10", "; 5:12". A 1, 2
 *  or 3 followed by a capitalised word is the next citation's ordinal
 *  ("2 Peter"), so it is left to that one. */
const LAST = String.raw`(?:(?![1-3](?!\d))${NUMBER}(?![\d:]|\s*\.\s*[A-Z][a-z]*\.?\s+\d)|${NUMBER}(?![\d:]|\s+[A-Z][a-z]|\s*\.\s*[A-Z][a-z]*\.?\s+\d))`;
/** A chapter in lower-case Roman numerals and its full stop ("viii. "), as older books print it. */
const ROMAN = String.raw`[ivxlc]+\.\s*`;
/** Words that, after a book's name and a number, make it a count ("John 7 years"), not a chapter. */
const COUNT_WORDS = String.raw`(?!\s+(?:years?|months?|weeks?|days?|hours?|minutes?|nights?|times|men|women|persons?|people|children|sons|daughters|brethren|miles?|feet|cubits?|talents?|shekels?|pounds?|dollars?|cents?|generations?|o'clock)\b)`;
/** A verse an "and" joins to the verses before it (" and 37", ", and 7"): never the ordinal of
 *  the next book ("and 2 Peter"), an ordinal ("and 8th"), a larger number's start ("and
 *  12,000"), a count ("and 20 years", "and 16 other passages") or a page ("and 20 pp."). */
const AND_VERSE = String.raw`\s*,?\s*\band\s+${LAST}(?![A-Za-z]|,\d{3}|\.\d|/|-[A-Za-z])${COUNT_WORDS}(?!\s+(?:others?|more|pages?|pp?|per)\b)`;
/** An "and" verse after a book or a chapter: a number of some thing ("and 17 of them") is none. */
const AND_VERSE_THERE = String.raw`${AND_VERSE}(?!\s+of\b)`;
const REST = String.raw`(?:\s*(?:[-–]|,|;)\s*(?:${NUMBER}\s*:\s*|${ROMAN})?${LAST}|${AND_VERSE_THERE})*`;

const ABSOLUTE = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?:(?<chapter>${NUMBER})\s*:\s*|(?<roman>[ivxlc]+)\.\s*)(?<verse>${NUMBER})(?!\d|\s*:\s*\d)(?<rest>${REST})`,
  'g',
);
/** A verse of a book of one chapter, printed with no chapter ("Jude 14",
 *  "2 John 7"): read as chapter 1, as the platform titles it ("Jude 1:14"). */
const ONE_CHAPTER = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<verse>${NUMBER})(?!\d|\s*:\s*\d)(?<rest>(?:\s*(?:[-–]|,)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z])|${AND_VERSE_THERE})*)`,
  'g',
);
/** A chapter cited whole ("Ps. 23", "Numbers 6"): titled with its first
 *  verse, as the platform titles one ("Numbers 6:1"). */
const WHOLE_CHAPTER = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<chapter>${NUMBER})(?!\d|\s*:\s*\d)${COUNT_WORDS}(?<more>(?:\.?\s*(?:,\s*and\b|,|;|\band\b)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z])${COUNT_WORDS})*)`,
  'g',
);
/** A Roman chapter that is a well-formed numeral in lower case, as older books print one
 *  ("xxiii", not "civil"), and its full stop: kept as text when it ends the sentence ("…
 *  Ps. xlv." or "Deut. xxx. There"), else taken with it ("Acts ix., we"). */
const ROMAN_CHAPTER = String.raw`(?=[ivxlc])c{0,3}(?:xc|xl|l?x{0,3})(?:ix|iv|v?i{0,3})(?![a-z])(?:\.(?!\s*(?:$|[A-Z“"‘(\[]))|(?=\.))`;
/** A chapter cited whole in Roman numerals after a book's name ("Ps. xxiii.", "Isa. liii.,
 *  liv."), read as its Arabic form is and written in Arabic ("Psalm 23"); never one with a
 *  verse after it (`ABSOLUTE`'s), nor a range of chapters, which is reported (`LOOKS_ROMAN_RANGE`).
 *  Upper case is left alone: after a capitalised word it is the pronoun or a king's number
 *  ("Mark I", "Job I am", "Charles I."), and no book prints a chapter so. */
const ROMAN_WHOLE = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<roman>${ROMAN_CHAPTER})(?!\.?\s*\d|\.?\s*[-–]\s*[ivxlc])(?<more>(?:\s*(?:,\s*and\b|,|;|\band\b)\s*${ROMAN_CHAPTER}(?!\.?\s*\d|\.?\s*[-–]\s*[ivxlc]))*)`,
  'g',
);
/** A range of Roman chapters after a book's name ("Isa. xl.-xlvi."): its Arabic form is not
 *  read as a range, so it is reported, not linked. */
const LOOKS_ROMAN_RANGE = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?:[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?:${NAME_TOKENS.map(capitalised).join('|')})\.?\s+[ivxlc]+\.?\s*[-–]\s*[ivxlc]+\b\.?`,
  'g',
);
/** A chapter named whole by its ordinal after the book ("Daniel 7th chapter", "2 Thessalonians
 *  2nd chap."), as one older book prints it. */
const ORDINAL_WHOLE = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<chapter>${NUMBER})(?:st|nd|rd|th)\s+chap(?:ter)?\b\.?`,
  'g',
);
/** What looks like a citation (a capitalised word or abbreviation, an
 *  optional ordinal before it, then chapter:verse): one no pattern above
 *  takes is reported unread, so a book's unknown forms are seen. */
const LOOKS_CITED =
  /(?<![A-Za-z\d])(?:(?:[1-3]|III|II|I)\.?\s+)?(?<word>[A-Z][a-z]+)\.?(?:\s+(?:of\s+)?[A-Z][a-z]+\.?)?\s+(?<chapter>\d{1,3})\s*:\s*\d{1,3}/g;
/** Words a "Word N:N" prints that cite no book of the Bible: a volume and page of the
 *  Testimonies ("Vol. 4:310", "Church 5:120", "Test. 2:40") or another work's page. */
const NOT_BIBLE: ReadonlySet<string> = new Set([
  'vol',
  'vols',
  'church',
  'test',
  'testimonies',
  'testimony',
  'page',
  'pp',
  'no',
  'art',
  'sec',
  'part',
  'gifts',
  'writings',
  'herald',
  'review',
  'signs',
  'tract',
]);
/** A capitalised word or a page's mark just before an "N:N": a book's name the reader does
 *  not know, or a volume and page ("Vol. 4:310", "p. 3:4"), so not a bare chapter and verse. */
const WORD_BEFORE =
  /(?:\b(?!(?:Do|Cf|See|Comp|Compare|Also)\b)[A-Z][A-Za-z]*|\b[Pp]p?|\b[Pp]age|\b[Vv]ols?)\.?\s*$/;
const RELATIVE_VERSE = new RegExp(
  String.raw`(?<![A-Za-z])(?<word>Key-verses?,|[Vv]erses?|[Vv]ers?\.|[Vv]er,|[Vv]{1,2}s?\.)\s*(?<verse>${NUMBER})(?!\d|\s*:\s*\d)(?<rest>(?:\s*(?:[-–]|,)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z])|${AND_VERSE})*)`,
  'g',
);
const RELATIVE_CHAPTER = new RegExp(
  String.raw`(?<![A-Za-z])(?:(?:(?<ordinal>[1-3])\s+)?(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s*[,(]\s*)?(?<word>[Cc]h(?:ap(?:ter)?)?\.?)\s*(?<chapter>${NUMBER})\s*:\s*(?<verse>${NUMBER})(?<rest>${REST})`,
  'g',
);
/** A chapter named whole with no book ("chapter 7", "Chap. 5"). */
const RELATIVE_WHOLE = new RegExp(
  String.raw`(?<![A-Za-z])(?<word>[Cc]hap(?:ter)?\.?|[Cc]h\.)\s*(?<chapter>${NUMBER})(?![\d:])${COUNT_WORDS}(?<more>(?:\s*(?:,|;|\band\b)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z])${COUNT_WORDS})*)`,
  'g',
);
/** A chapter and verse with no book ("8:35", "119:142, 151"). */
const BARE = new RegExp(
  String.raw`(?<![A-Za-z\d:.–/$£])(?<![A-Za-z\d:.]-)(?<chapter>${NUMBER})\s*:\s*(?<verse>${NUMBER})(?!\d|\s*:\s*\d|\s*[AaPp]\.?\s?[Mm]\b|\s*o'clock)(?<rest>${REST})`,
  'g',
);

const ORDINALS: ReadonlyMap<string, string> = new Map([
  ['I', '1'],
  ['II', '2'],
  ['III', '3'],
  ['1', '1'],
  ['2', '2'],
  ['3', '3'],
]);

/** The canon's number for a printed book name, with its ordinal if any. */
const bookOf = (ordinal: Option.Option<string>, name: string): Option.Option<number> => {
  const key = name.toLowerCase();
  const prefix = Option.getOrElse(
    Option.flatMap(ordinal, (printed) => Option.fromUndefinedOr(ORDINALS.get(printed))),
    () => '',
  );
  const old = Option.fromUndefinedOr(OLD_ABBREVIATIONS.get(`${prefix} ${key}`.trim()));
  if (Option.isSome(old)) return old;
  const parsed = parseBibleQuery(`${prefix} ${key} 1:1`.trim());
  if (parsed._tag === 'single') return Option.some(parsed.ref.book);
  return Option.none();
};

const ROMAN_DIGITS: ReadonlyMap<string, number> = new Map([
  ['i', 1],
  ['v', 5],
  ['x', 10],
  ['l', 50],
  ['c', 100],
]);

/** A lower-case Roman numeral's value ("viii" 8, "xiv" 14). */
const romanValue = (roman: string): number => {
  const digits = [...roman].map((char) => ROMAN_DIGITS.get(char) ?? 0);
  return digits.reduce((total, digit, index) => {
    if (digit < (digits[index + 1] ?? 0)) return total - digit;
    return total + digit;
  }, 0);
};

const inChapter = (book: number, chapter: number, verse: number): boolean =>
  Option.exists(kjvChapterEnds(book, chapter), (last) => verse >= 1 && verse <= last);

/** The verses a printed list names from its first chapter and verse on: a
 *  number after "-" ends a range, after ",", ";" or "and" is the next verse, and
 *  "c:v" moves to chapter c. A range into another chapter ("11:40-12:3")
 *  names its first verse alone and stays in that chapter, as relink reads
 *  it. */
const versesOf = (
  chapter: number,
  verse: number,
  rest: string,
): readonly { readonly chapter: number; readonly verse: number }[] => {
  const out = [{ chapter, verse }];
  let at = chapter;
  let last = verse;
  for (const part of rest.matchAll(/([-–]|,|;|\band\b)\s*(?:(\d+)\s*:\s*)?(\d+)/g)) {
    const separator = part[1] ?? ',';
    const number = Number(part[3]);
    const range = separator === '-' || separator === '–';
    if (range && Option.isSome(Option.fromUndefinedOr(part[2]))) continue;
    if (Option.isSome(Option.fromUndefinedOr(part[2]))) {
      at = Number(part[2]);
      last = number;
      out.push({ chapter: at, verse: number });
    } else if (range && number > last && number - last <= 200) {
      for (let next = last + 1; next <= number; next += 1) out.push({ chapter: at, verse: next });
      last = number;
    } else {
      last = number;
      out.push({ chapter: at, verse: number });
    }
  }
  return out;
};

/** `rest` with its Roman chapters in Arabic ("; ix. 24" as "; 9:24"). */
const arabic = (rest: string): string =>
  rest.replace(/([ivxlc]+)\.\s*(?=\d)/g, (_, roman: string) => `${String(romanValue(roman))}:`);

/** `rest` up to the first number an "and" joins that is no verse there: one the chapter lacks
 *  ("Jude 14 and 40"), or, unless `anyOrder` (after "verses"), one no later than the verse
 *  before it, which is more often a chapter ("Numbers 5:31 and 6"). With no `book` known yet
 *  only the order is judged. */
const joinedRest = (
  book: Option.Option<number>,
  chapter: number,
  verse: number,
  rest: string,
  anyOrder: boolean,
): string => {
  for (const join of rest.matchAll(/\s*,?\s*\band\s+(\d+)/g)) {
    const before = rest.slice(0, join.index);
    const last = versesOf(chapter, verse, arabic(before)).at(-1) ?? { chapter, verse };
    const number = Number(join[1]);
    const fits = Option.match(book, {
      onNone: () => true,
      onSome: (at) => inChapter(at, last.chapter, number),
    });
    if (!fits || (!anyOrder && number <= last.verse)) return before;
  }
  return rest;
};

interface Match {
  readonly start: number;
  readonly end: number;
  readonly printed: string;
  readonly kind:
    | 'absolute'
    | 'whole'
    | 'verse'
    | 'chapter'
    | 'chapterWhole'
    | 'listChapter'
    | 'bare';
  readonly groups: ReadonlyMap<string, string>;
  /** Whether it prints no book: a verse, a chapter or a bare chapter and verse, or a chapter
   *  listed after one ("chapter 7, 8"). */
  readonly relative: boolean;
}

const relativeKind = (kind: Match['kind'], groups: ReadonlyMap<string, string>): boolean =>
  kind === 'verse' ||
  kind === 'chapterWhole' ||
  kind === 'bare' ||
  (kind === 'chapter' && !groups.has('name'));

/** The chapter a match prints, in Arabic or Roman; 1 when it prints none. */
const chapterOf = (groups: RegExpMatchArray['groups']): number =>
  Option.match(Option.fromUndefinedOr(groups?.['roman']), {
    onNone: () => Number(groups?.['chapter'] ?? '1'),
    onSome: romanValue,
  });

/** A match's named groups that took part, its `rest` cut to the numbers that are verses there
 *  (`joinedRest`). */
const groupsOf = (match: RegExpMatchArray, kind: Match['kind']): ReadonlyMap<string, string> => {
  const printed = match.groups ?? {};
  const book = Option.filter(
    bookOf(Option.fromUndefinedOr(printed['ordinal']), printed['name'] ?? ''),
    () => kind === 'absolute',
  );
  const rest = joinedRest(
    book,
    chapterOf(printed),
    Number(printed['verse']),
    printed['rest'] ?? '',
    kind === 'verse',
  );
  return new Map(
    Object.entries({ ...printed, rest }).flatMap(([key, value]) =>
      Option.toArray(Option.map(Option.fromUndefinedOr(value), (found) => [key, found] as const)),
    ),
  );
};

const matchesIn = (text: string): readonly Match[] => {
  const found: Match[] = [];
  const add = (pattern: RegExp, kind: Match['kind'], keep = (_: RegExpMatchArray) => true) => {
    pattern.lastIndex = 0;
    for (;;) {
      const next = Option.fromNullOr(pattern.exec(text));
      if (Option.isNone(next)) break;
      const match = next.value;
      const ordinal = Option.fromUndefinedOr(match.groups?.['ordinal']);
      const name = match.groups?.['name'] ?? '';
      if (
        Option.isSome(ordinal) &&
        Option.isNone(bookOf(ordinal, name)) &&
        Option.isSome(bookOf(Option.none(), name))
      ) {
        pattern.lastIndex = match.index + match[0].indexOf(name, ordinal.value.length);
        continue;
      }
      if (!keep(match)) continue;
      const start = match.index;
      const more = match.groups?.['more'] ?? '';
      const groups = groupsOf(match, kind);
      const cut = (match.groups?.['rest'] ?? '').length - (groups.get('rest') ?? '').length;
      const printed = match[0].slice(0, match[0].length - more.length - cut);
      pattern.lastIndex = start + match[0].length - cut;
      const relative = relativeKind(kind, groups);
      for (const listed of more.matchAll(/([ivxlc]+)\.?/g)) {
        const at = start + printed.length + listed.index;
        found.push({
          start: at,
          end: at + listed[0].length,
          printed: listed[0],
          kind: 'listChapter',
          groups: new Map([
            ['chapter', String(romanValue(listed[1] ?? ''))],
            ['roman', listed[1] ?? ''],
          ]),
          relative,
        });
      }
      for (const listed of more.matchAll(/\d+/g)) {
        const at = start + printed.length + listed.index;
        found.push({
          start: at,
          end: at + listed[0].length,
          printed: listed[0],
          kind: 'listChapter',
          groups: new Map([['chapter', listed[0]]]),
          relative,
        });
      }
      found.push({ start, end: start + printed.length, printed, kind, groups, relative });
    }
  };
  add(ABSOLUTE, 'absolute');
  const chapters = (match: RegExpMatchArray) =>
    Option.flatMap(
      bookOf(Option.fromUndefinedOr(match.groups?.['ordinal']), match.groups?.['name'] ?? ''),
      (book) => Option.map(getBibleBook(book), (found) => found.chapters),
    );
  add(ONE_CHAPTER, 'absolute', (match) => Option.exists(chapters(match), (count) => count === 1));
  add(WHOLE_CHAPTER, 'whole', (match) => Option.exists(chapters(match), (count) => count > 1));
  add(ORDINAL_WHOLE, 'whole', (match) => Option.exists(chapters(match), (count) => count > 1));
  add(ROMAN_WHOLE, 'whole');
  add(RELATIVE_CHAPTER, 'chapter');
  add(RELATIVE_WHOLE, 'chapterWhole', (match) => text.trim().length > match[0].length + 2);
  add(RELATIVE_VERSE, 'verse');
  add(
    BARE,
    'bare',
    (match) => !WORD_BEFORE.test(text.slice(Math.max(0, (match.index ?? 0) - 16), match.index)),
  );
  const ordered = found.toSorted((left, right) => left.start - right.start || right.end - left.end);
  const kept: Match[] = [];
  for (const match of ordered) {
    if (
      Option.match(Option.fromUndefinedOr(kept.at(-1)), {
        onNone: () => true,
        onSome: (previous) => match.start >= previous.end,
      })
    )
      kept.push(match);
  }
  return kept;
};

/** A book's name as the platform prints it in a citation's text: "Psalm" for one psalm. */
const printedName = (book: number): string =>
  Option.match(getBibleBook(book), {
    onNone: () => String(book),
    onSome: (found) => found.name.replace(/^Psalms$/, 'Psalm'),
  });

const titleOf = (book: number, chapter: number, verse: number): string =>
  `${Option.match(getBibleBook(book), { onNone: () => String(book), onSome: (found) => found.name })} ${String(chapter)}:${String(verse)}`;

/** One match read at `place`: its citation, or none when its book, chapter
 *  or first verse is not the KJV's. */
const readMatch = (match: Match, place: Option.Option<CitationPlace>): Option.Option<Citation> => {
  const groups = match.groups;
  const firstVerse = Number(groups.get('verse'));
  const listed = groups.get('rest') ?? '';
  let book: Option.Option<number> = Option.none();
  let chapter = 0;
  if (match.kind === 'whole' || match.kind === 'chapterWhole' || match.kind === 'listChapter') {
    const roman = Option.fromUndefinedOr(groups.get('roman'));
    const whole = Option.match(roman, {
      onNone: () => Number(groups.get('chapter')),
      onSome: (printed) => romanValue(printed.replace(/\.$/, '')),
    });
    let named = Option.map(place, (at) => at.book);
    if (match.kind === 'whole')
      named = bookOf(Option.fromUndefinedOr(groups.get('ordinal')), groups.get('name') ?? '');
    const word = groups.get('word') ?? '';
    const asPrinted = match.printed.slice(match.printed.indexOf(word) + word.length).trimStart();
    return Option.flatMap(
      Option.filter(named, (number) => inChapter(number, whole, 1)),
      (number) =>
        Option.some({
          ...Option.match(roman, {
            onNone: () => ({ start: match.end - asPrinted.length, linked: asPrinted }),
            onSome: () => ({
              start: match.start,
              linked: [
                ...Option.toArray(
                  Option.liftPredicate(printedName(number), () => match.kind === 'whole'),
                ),
                String(whole),
              ].join(' '),
            }),
          }),
          end: match.end,
          printed: match.printed,
          title: titleOf(number, whole, 1),
          book: number,
          converted: Option.isSome(roman),
          verses: [],
          chapters: [whole],
          relative: match.kind !== 'whole',
        }),
    );
  }
  if (match.kind === 'absolute') {
    const name = groups.get('name') ?? '';
    book = bookOf(Option.fromUndefinedOr(groups.get('ordinal')), name);
    chapter = Option.match(Option.fromUndefinedOr(groups.get('roman')), {
      onNone: () => Number(groups.get('chapter') ?? '1'),
      onSome: romanValue,
    });
  } else if (match.kind === 'bare') {
    book = Option.map(place, (at) => at.book);
    chapter = Number(groups.get('chapter'));
  } else if (match.kind === 'chapter') {
    book = Option.match(Option.fromUndefinedOr(groups.get('name')), {
      onNone: () => Option.map(place, (at) => at.book),
      onSome: (name) => bookOf(Option.fromUndefinedOr(groups.get('ordinal')), name),
    });
    chapter = Number(groups.get('chapter'));
  } else {
    book = Option.map(place, (at) => at.book);
    chapter = Option.match(place, { onNone: () => 0, onSome: (at) => at.chapter });
  }
  return Option.flatMap(book, (number) => {
    if (!inChapter(number, chapter, firstVerse)) return Option.none();
    const word = groups.get('word') ?? '';
    const converted = groups.has('roman');
    const kept = joinedRest(book, chapter, firstVerse, listed, match.kind === 'verse');
    const cut = listed.length - kept.length;
    const rest = arabic(kept);
    const printed = match.printed.slice(0, match.printed.length - cut);
    const end = match.end - cut;
    let linked = printed;
    let start = match.start;
    if (converted)
      linked = `${printedName(number)} ${String(chapter)}:${String(firstVerse)}${rest}`;
    else if (match.kind !== 'absolute') {
      linked = printed.slice(printed.indexOf(word) + word.length).trimStart();
      start = end - linked.length;
    }
    return Option.some({
      converted,
      start,
      end,
      printed,
      linked,
      title: titleOf(number, chapter, firstVerse),
      book: number,
      verses: versesOf(chapter, firstVerse, rest).filter((at) =>
        inChapter(number, at.chapter, at.verse),
      ),
      chapters: [],
      relative: match.kind !== 'absolute',
    });
  });
};

/** A chapter named in full or in short ("Exodus 16", "Ex. 16") as the place
 *  relative citations read from; none when the KJV has no such chapter. */
export const placeOf = (printed: string): Option.Option<CitationPlace> => {
  const found = Option.fromNullOr(
    printed.trim().match(/^((?:[1-3]|III|II|I)\s+)?([A-Za-z][A-Za-z .]*?)\.?\s+(\d{1,3})$/),
  );
  return Option.flatMap(found, (match) => {
    const chapter = Number(match[3]);
    return Option.flatMap(
      bookOf(Option.fromUndefinedOr(match[1]?.trim()), match[2] ?? ''),
      (book) => Option.filter(Option.some({ book, chapter }), () => inChapter(book, chapter, 1)),
    );
  });
};

/** What before a relative chapter makes it a look back ("as in chapter 1:8", "(see chap.
 *  8:1)"): it is linked, and the verses after it still read from the chapter before it. */
const ASIDE_BEFORE = /(?:\bas in|\bsee|\bcompare|\bcomp\.|\bcf\.|\()\s*$/i;

/** Books a text names in words, so that a chapter and verse printed after it with no book
 *  ("Luke informs us (3:1-3)", "In 1Samuel … Chap 1:7") is of that book. A name that is
 *  also a common word or an apostle's ("John", "Acts", "Numbers") is left out. */
const NAMED_IN_WORDS = new RegExp(
  String.raw`(?<![A-Za-z])(?:(?<ordinal>[1-3]|III|II|I)\s*)?(?<name>${BIBLE_BOOKS.map((book) =>
    book.name.replace(/^[1-3]\s*/, ''),
  )
    .filter(
      (name) =>
        ![
          'John',
          'James',
          'Jude',
          'Peter',
          'Mark',
          'Acts',
          'Numbers',
          'Judges',
          'Job',
          'Ruth',
          'Ezra',
          'Kings',
          'Samuel',
          'Chronicles',
          'Corinthians',
          'Thessalonians',
          'Timothy',
        ].includes(name),
    )
    .map(escape)
    .join('|')}|Samuel|Kings|Chronicles|Corinthians|Thessalonians|Timothy)(?![A-Za-z])`,
  'g',
);

/** Every book's name in words, the common ones too ("John says", "James"): any of them but
 *  the anchor's between an anchor and a relative citation may have moved the text to it. */
const ANY_BOOK_IN_WORDS = new RegExp(
  String.raw`(?<![A-Za-z])(?:(?<ordinal>[1-3]|III|II|I)\s*)?(?<name>${BIBLE_BOOKS.map((book) =>
    escape(book.name.replace(/^[1-3]\s*/, '')),
  ).join('|')})(?![A-Za-z])`,
  'g',
);

/** Book names that are also the names of peoples a text tells history of ("the Romans
 *  prevented it", "the Jews and Romans", "blessings upon the Hebrews"): such a people is
 *  never the book a relative chapter reads from. The Galatians, Ephesians, Philippians and
 *  Colossians are in the corpus only ever Paul's readers, and a chapter after them is his
 *  letter's ("easy for the Galatians to understand the words of chapter 2:20"). */
const PEOPLE_BOOKS: ReadonlySet<string> = new Set(['Romans', 'Hebrews']);

/** Words in a sentence that make "the Romans" Paul's readers, so the epistle: "Paul tells the
 *  Romans", "his letter to the Hebrews", "exhorts the Ephesians". */
const EPISTLE_CUE =
  /\b(?:Paul|[Aa]postle|[Ee]pistles?|[Ll]etters?|[Bb]ook|writ\w*|wrote|tells?|told|exhort\w*|saith|says?|said|remind\w*|warn\w*|admonish\w*|beseech\w*|assur\w*|instruct\w*|teach\w*|taught)\b/;

/** The sentence `before` ends in: the text after its last full stop that ends a sentence. */
const sentenceOf = (before: string): string => {
  const ends = [...before.matchAll(/[.!?][”"’)]?\s+(?=[A-Z“"])/g)];
  return before.slice(Math.max(0, ...ends.map((end) => end.index + end[0].length)));
};

/** "the" before a people's name, with up to two words that describe the people between
 *  ("the Romans", "the unwarlike Romans"), not words that make it a book's name ("the book
 *  of Hebrews", "the author of Hebrews"). */
const THE_BEFORE =
  /\b[Tt]he\s+(?:(?!(?:of|to|from|in|on|by|with|for|unto|and|or|book|epistles?|letters?|author|writer|text|passage|apostle)\s)[a-z][a-z-]*\s+){0,2}$/;

/** Whether a people's name that is also a book's ("Romans"), printed after `before`, names
 *  the people: after "the", or "the" and words that describe them, in a sentence that does
 *  not speak of Paul or his letter ("the empire of the Romans", "the unwarlike Romans"), or
 *  joined to another people ("the Jews and Romans", "the Phoenicians and Romans"). */
const namedAsPeople = (before: string): boolean => {
  if (THE_BEFORE.test(before)) return !EPISTLE_CUE.test(sentenceOf(before));
  return Option.match(
    Option.fromNullOr(/([A-Z][a-z]+)\s*(?:,\s*(?:and\s+|or\s+)?|and\s+|or\s+)$/.exec(before)),
    {
      onNone: () => false,
      onSome: (joined) => {
        const people = joined[1] ?? '';
        if (!/(?:ans|ites|ews|eeks|ens)$/.test(people)) return false;
        return !PEOPLE_BOOKS.has(people) || namedAsPeople(before.slice(0, joined.index));
      },
    },
  );
};

/** Writers whose epistles the Bible holds, and words that stand where a writer's name would
 *  ("The Epistle of the Apostle"). */
const BIBLE_WRITERS: ReadonlySet<string> = new Set([
  'Paul',
  'Peter',
  'James',
  'John',
  'Jude',
  'Apostle',
  'Saint',
  'The',
  'His',
  'This',
  'That',
]);

/** An epistle "to the <people>" whose writer the text names just before ("The Epistle of
 *  Polycarp to the Philippians", "Clement’s first epistle to the Corinthians", "Ignatius,
 *  To the Ephesians"). */
const WRITER_BEFORE =
  /(?:(?:[Ee]pistles?|[Ll]etters?)\s+of\s+(?:St\.\s+|Saint\s+)?(?<of>[A-Z][a-z]+)|(?<own>[A-Z][a-z]+)[’']s?\s+(?:(?:first|second|third)\s+)?(?:[Ee]pistle|[Ll]etter)|(?<comma>[A-Z][a-z]+),\s+(?:[Ee]pistle\s+)?)\s*[Tt]o\s+the\s+$/;

/** Whether the book's name printed after `before` is the address of another writer's epistle
 *  than a Bible writer's: Polycarp's, Ignatius's or Clement's "to the Philippians" is that
 *  father's letter, not Paul's. */
const byAnotherWriter = (before: string): boolean =>
  Option.exists(Option.fromNullOr(WRITER_BEFORE.exec(before)), (found) => {
    const writer = found.groups?.['of'] ?? found.groups?.['own'] ?? found.groups?.['comma'] ?? '';
    return !BIBLE_WRITERS.has(writer) && Option.isNone(bookOf(Option.none(), writer));
  });

/** A source line after a quotation: the quotation, a dash, then the work's name ("…the Lord
 *  himself.”—Epistle to the Ephesians, chap. 4"). */
const ATTRIBUTED =
  /[“"]([^“”"]+)[”"]\s*[.,;]?\s*[—–-]+\s*(?:[A-Z][\w’']*\s+|(?:of|to|the|on)\s+)*$/;
/** An extract the citation introduces with a colon and a dash, as a book sets off a long
 *  quotation ("In the epistle to the Ephesians, chapter 1, we find the following:— “On
 *  hearing …”"). */
const INTRODUCED = /^[^.!?“”"]{0,60}?:\s*[—–-]+\s*[“"]([^“”"]+)/;

/** Whether a citation of `book`, its name in words printed before `between` and the citation,
 *  is the source of a quotation of `QUOTED_WORDS` words or more that says the work is
 *  another's: one printed before the name with a dash, the name then only a reference, that is
 *  nowhere in that book ("…”—Epistle to the Romans, chap. 2" under Ignatius's words), or an
 *  extract the citation introduces with a colon and a dash that is nowhere in the Bible ("…, chapter 1, we find
 *  the following:— “On hearing …”"). With no Bible to read, no quotation is in it. */
const quotesElsewhere = (
  book: number,
  beforeName: string,
  between: string,
  after: string,
  bible: Bible,
): boolean => {
  const attributed = Option.filter(Option.fromUndefinedOr(ATTRIBUTED.exec(beforeName)?.[1]), () =>
    REFERENCE_ONLY.test(between),
  );
  const long = (quotation: string) => wordsOf(quotation).length >= QUOTED_WORDS;
  const fromSource = Option.exists(
    Option.filter(attributed, long),
    (quotation) => !bible.quotedIn(quotation).some((found) => found.book === book),
  );
  const introduced = Option.exists(
    Option.filter(Option.fromUndefinedOr(INTRODUCED.exec(after)?.[1]), long),
    (quotation) => bible.quotedIn(quotation).length === 0,
  );
  return fromSource || introduced;
};

/** The book a relative chapter's text before it names in words, when the citation names a
 *  chapter but no book; an ordinal's book needs its ordinal ("1Samuel", "2 Kings"), and a
 *  people's name is no book ("the empire of the Romans … chap. 3"). `preceding` is the whole
 *  text before the citation, `gap` its end since the citation before. */
const namedBefore = (
  match: Match,
  preceding: string,
  gap: string,
  after: string,
  bible: Bible,
): Option.Option<number> => {
  if (
    match.kind !== 'bare' &&
    match.kind !== 'chapterWhole' &&
    !(match.kind === 'chapter' && !match.groups.has('name'))
  )
    return Option.none();
  const last = Option.fromUndefinedOr([...gap.matchAll(NAMED_IN_WORDS)].at(-1));
  return Option.flatMap(last, (found) => {
    const ordinal = Option.fromUndefinedOr(found.groups?.['ordinal']);
    const name = found.groups?.['name'] ?? '';
    if (
      Option.isNone(ordinal) &&
      ['Samuel', 'Kings', 'Chronicles', 'Corinthians', 'Thessalonians', 'Timothy'].includes(name)
    )
      return Option.none();
    const beforeName = preceding.slice(0, preceding.length - gap.length + found.index);
    if (Option.isNone(ordinal) && PEOPLE_BOOKS.has(name) && namedAsPeople(beforeName))
      return Option.none();
    if (byAnotherWriter(beforeName)) return Option.none();
    return Option.filter(
      bookOf(ordinal, name),
      (book) =>
        !quotesElsewhere(
          book,
          beforeName,
          preceding.slice(beforeName.length + found[0].length),
          after,
          bible,
        ),
    );
  });
};

/** What names another work than the Bible: its author ("Gibbon", "Josephus’s"), a word of its
 *  title ("Decline and Fall", "Antiquities", "History of …", "Commentary", a creed), "Id."
 *  or "Ibid.", or a part only such a work has ("book xi", "B. 12", "part ii", "vol. 2",
 *  "cent. xiii", "lect. 3"). */
const ANOTHER_WORK = new RegExp(
  String.raw`(?<![A-Za-z])(?:${[
    'Gibbon',
    'Josephus',
    'Mosheim',
    'Eusebius',
    'Socrates',
    'Sozomen',
    'Prideaux',
    'Rollin',
    'Rol\\.',
    'Mommsen',
    'Merivale',
    'Milman',
    'Neander',
    "D[’']Aubign[eé]",
    'Hume',
    'Macaulay',
    'Plutarch',
    'Tacitus',
    'Livy',
    'Herodotus',
    'Thucydides',
    'Strabo',
    'Pliny',
    'Polybius',
    'Diodorus',
    'Xenophon',
    'Suetonius',
    'Ignatius',
    'Irenaeus',
    'Tertullian',
    'Origen',
    'Cyprian',
    'Chrysostom',
    'Augustine',
    'Bower',
    'Heylyn',
    'Whiston',
    'Newton',
    'Clarke',
    'Barnes',
    'Decline and Fall',
    'Antiquities',
    'Ant\\.',
    'Wars',
    'History',
    'Histories',
    'Hist\\.',
    'Annals',
    'Commentary',
    'Comm\\.',
    'Creed',
    'Catechism',
    'Confession',
    'Encyclop(?:a|æ|e)dia',
    'Cyclop(?:a|æ|e)dia',
    'Dictionary',
    'Observations',
    'Dissertations?',
    'Lectures',
    'Institutes',
    'Lives',
    'Life of',
    'Memoirs',
    'Chronicle',
    'Maccabees',
    'Mac\\.',
    'Esdras',
    'Ecclesiasticus',
    'Tobit',
    'Judith',
    'Enoch',
    'Id\\.',
    'Ibid\\.?',
    '(?:[Bb]ook|[Vv]olume|[Bb]\\.|[Pp]art|[Pp]t\\.|[Vv]ol\\.|cent\\.|lect\\.|lib\\.|tom\\.|tit\\.|title)\\s*(?:\\d+|[ivxlcIVXLC]+\\b)',
  ].join('|')})(?![A-Za-z])`,
  'g',
);

/** A title printed in quotation marks before a comma ("“Ancient History,” book xix",
 *  "“Epistle to the Ephesians,” chap"): its words of four letters or more capitalised, as a
 *  title's are and a verse's are not. */
const QUOTED_TITLE = /[“"]([^“”"]{1,80})[,.]?[”"]\s*,|[“"]([^“”"]{1,80}),[”"]/g;
const isTitle = (words: string): boolean => {
  const long = words.match(/[A-Za-z]{4,}/g) ?? [];
  return long.length > 0 && long.length <= 10 && long.every((word) => /^[A-Z]/.test(word));
};

/** What may stand between a work's name and its chapter and still be that work's reference:
 *  capitalised title words, a title's little words, its parts and numbers, and punctuation
 *  ("’s Decline and Fall of the Roman Empire, chap", ", (Ant. b. 12. chap"). */
const REFERENCE_ONLY =
  /^(?:[A-Z][\w’'.-]*|(?:of|the|and|on|in|to|under|upon|an?|book|b|part|pt|vol|cent|lect|lib|tom|tit|title|cap|sect?|ch|chap|chapter|p|pp|par|art|ed|no|[ivxlc]+)(?![A-Za-z])\.?|[\d\s.,;:()[\]“”"'’—–-]+)*$/;

/** What after a chapter says it is another work's: a paragraph, section or page of it
 *  ("chap. 3, par. 37"); a chapter of the Bible is never so divided. */
const PART_AFTER = /^\s*[.,]?\s*(?:par|sect?|p|pp|§)\.?\s*\d/;

/** Whether a relative citation is a chapter of another work than the Bible: printed after that
 *  work's author, title or part with nothing but the rest of its reference between and no
 *  Bible book named as a book there ("Gibbon’s Decline and Fall of the Roman Empire, chap. 3",
 *  "Josephus, Ant., B. 12, chap. 10", "Id., chap. 13"), or followed by a part only such a
 *  work has ("chap. 3, par. 37"). "Clarke on 2 Thessalonians, chap 2" names the book after
 *  the work, so it is of the book. */
const ofAnotherWork = (preceding: string, after: string): boolean => {
  if (PART_AFTER.test(after)) return true;
  const titles = [...preceding.matchAll(QUOTED_TITLE)]
    .filter((found) => isTitle(found[1] ?? found[2] ?? ''))
    .map((found) => found.index + found[0].length);
  const names = [...preceding.matchAll(ANOTHER_WORK)].map((found) => found.index + found[0].length);
  const end = Math.max(-1, ...titles, ...names);
  if (end < 0) return false;
  const rest = preceding.slice(end);
  if (!REFERENCE_ONLY.test(rest)) return false;
  return ![...rest.matchAll(NAMED_IN_WORDS)].some(
    (found) =>
      !(
        PEOPLE_BOOKS.has(found.groups?.['name'] ?? '') &&
        Option.isNone(Option.fromUndefinedOr(found.groups?.['ordinal'])) &&
        namedAsPeople(rest.slice(0, found.index))
      ),
  );
};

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

const wordsOf = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]+/g) ?? [];

/** How many of a verse's words in a row a text prints to quote it. */
const QUOTED_WORDS = 8;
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

/** The KJV's verses indexed by each run of `QUOTED_WORDS` words (a shorter verse by all its
 *  words), so the verses a text quotes are found without reading every verse. */
export const bibleOf = (verses: Iterable<KjvVerse & { readonly text: string }>): Bible => {
  const kept: { readonly verse: KjvVerse; readonly words: readonly string[] }[] = [];
  const index = new Map<number, number[]>();
  const lengths = new Set<number>();
  for (const { text, ...verse } of verses) {
    const words = wordsOf(text.replace(/^\s*\d+\s*/, ''));
    if (words.length < SHORTEST_QUOTED) continue;
    const size = Math.min(QUOTED_WORDS, words.length);
    lengths.add(size);
    const at = kept.length;
    kept.push({ verse, words });
    for (let from = 0; from + size <= words.length; from += 1) {
      const key = hashOf(words.slice(from, from + size));
      const list = index.get(key) ?? [];
      if (list.at(-1) !== at) list.push(at);
      index.set(key, list);
    }
  }
  return {
    quotedIn: (text) => {
      const words = wordsOf(text);
      const hits = new Set<number>();
      for (const size of lengths)
        for (let from = 0; from + size <= words.length; from += 1)
          for (const at of index.get(hashOf(words.slice(from, from + size))) ?? []) hits.add(at);
      return [...hits].flatMap((at) =>
        Option.toArray(
          Option.filter(Option.fromUndefinedOr(kept[at]), (found) => quotes(words, found.words)),
        ).map((found) => found.verse),
      );
    },
  };
};

/** The verses a relative citation names, as numbers: its first and those its rest lists. */
const citedVerses = (match: Match): readonly number[] => {
  const first = Number(match.groups.get('verse'));
  if (Number.isNaN(first)) return [];
  return versesOf(0, first, match.groups.get('rest') ?? '').map((at) => at.verse);
};

/** Where a relative citation reads from by the words quoted just before it: the one book and
 *  chapter whose verse, among those it names, the text quotes ("“And Enos lived ninety
 *  years, and begat Cainan.” v. 9" is Gen. 5:9); none when no verse or more than one chapter
 *  fits. */
const quotedPlace = (match: Match, before: string, bible: Bible): Option.Option<CitationPlace> => {
  const verses = citedVerses(match);
  if (verses.length === 0) return Option.none();
  const chapter = Option.map(Option.fromUndefinedOr(match.groups.get('chapter')), Number);
  const places = new Map(
    quotationsIn(before)
      .flatMap((quotation) => bible.quotedIn(quotation))
      .filter(
        (found) =>
          verses.includes(found.verse) &&
          Option.match(chapter, { onNone: () => true, onSome: (at) => at === found.chapter }),
      )
      .map((found) => [`${String(found.book)}:${String(found.chapter)}`, found] as const),
  );
  if (places.size !== 1) return Option.none();
  return Option.map(Option.fromUndefinedOr([...places.values()][0]), (found) => ({
    book: found.book,
    chapter: found.chapter,
  }));
};

/** The words a text prints in quotation marks: each “…” or "…", and the end of one opened
 *  before the text began. */
const quotationsIn = (text: string): readonly string[] =>
  [...text.matchAll(/“([^“”]*)(?:”|$)|"([^"]+)"|^([^“”]*)”/g)].map(
    (found) => found[1] ?? found[2] ?? found[3] ?? '',
  );

/** Only a list's separators between two citations ("; ", ", ", ", and "): a bare chapter
 *  and verse so joined to an explicit citation continues its list ("Acts 3:22 and 7:27"). */
const LIST_GAP = /^[\s,;]*(?:and\s*)?$/;

/** A quotation printed right after a citation ("verse 16, “Honor thy father …”"). */
const QUOTED_AFTER = /^\s*[,:;.]?\s*[“"][^”"]+[”"]/;
/** What after a relative verse says it is of somewhere else ("verse 6 of Revelation 12",
 *  "verses 2-17 of that chapter", "verse 20, of chapter 17"): it is not guessed. */
const OF_ELSEWHERE = /^,?\s+of\s/;

/** A quotation long enough to say where it is from. */
const QUOTATION = /[“"]([^”"]+)[”"]/g;

/** Whether nothing foreign lies in `between`, the text from an anchor to a relative citation:
 *  no book named in words but the anchor's, and no quotation of `QUOTED_WORDS` words or more
 *  that is not of the anchor's chapter. */
const nothingForeign = (anchor: CitationPlace, between: string, bible: Bible): boolean => {
  const named = [...between.matchAll(ANY_BOOK_IN_WORDS)].some((found) =>
    Option.exists(
      bookOf(Option.fromUndefinedOr(found.groups?.['ordinal']), found.groups?.['name'] ?? ''),
      (book) => book !== anchor.book,
    ),
  );
  if (named) return false;
  return [...between.matchAll(QUOTATION)].every(
    (quotation) =>
      wordsOf(quotation[1] ?? '').length < QUOTED_WORDS ||
      bible
        .quotedIn(quotation[1] ?? '')
        .some(
          (found) =>
            found.book === anchor.book &&
            (anchor.chapter === 0 || found.chapter === anchor.chapter),
        ),
  );
};

/** Where a relative citation reads from, when it is anchored: the one chapter the words
 *  quoted just before it are from; else a book named in words just before a citation that
 *  prints its chapter ("Luke informs us (3:1-3)"); else `anchor`, with nothing foreign
 *  between. */
const anchorOf = (
  match: Match,
  preceding: string,
  gap: string,
  after: string,
  anchor: Option.Option<CitationPlace>,
  between: string,
  bible: Bible,
): Option.Option<Anchored> => {
  const quoted = Option.map(
    Option.orElse(quotedPlace(match, gap, bible), () =>
      quotedPlace(match, QUOTED_AFTER.exec(after)?.[0] ?? '', bible),
    ),
    (place) => ({ place, moves: false, declared: false }),
  );
  if (Option.isSome(quoted) || ofAnotherWork(preceding, after)) return quoted;
  return Option.firstSomeOf([
    Option.map(namedBefore(match, preceding, gap, after, bible), (book) => ({
      place: { book, chapter: 0 },
      moves: true,
      declared: false,
    })),
    Option.map(
      Option.filter(anchor, (at) => nothingForeign(at, between, bible)),
      (place) => ({ place, moves: true, declared: true }),
    ),
  ]);
};

/** Where a relative citation reads from, whether the citations after it may read from
 *  there too (not when only its quotation placed it), and whether the paragraph's declared
 *  place placed it, so that it may carry that anchor on. */
interface Anchored {
  readonly place: CitationPlace;
  readonly moves: boolean;
  readonly declared: boolean;
}

/** Where a relative citation with no declared place reads from: the explicit citation whose
 *  list it continues (a bare "7:27" after "Acts 3:22 and"); none when the text says it is of
 *  somewhere else ("verse 6 of Revelation 12"); else where `anchorOf` anchors it. */
const relativeFrom = (
  match: Match,
  context: {
    readonly text: string;
    readonly gap: string;
    readonly after: string;
    readonly anchor: Option.Option<CitationPlace>;
    readonly between: string;
    readonly listed: Option.Option<CitationPlace>;
    readonly bible: Bible;
  },
): Option.Option<Anchored> => {
  if (match.kind === 'bare' && Option.isSome(context.listed))
    return Option.map(context.listed, (place) => ({ place, moves: true, declared: false }));
  if (OF_ELSEWHERE.test(context.text.slice(match.end))) return Option.none();
  return anchorOf(
    match,
    context.text.slice(0, match.start),
    context.gap,
    context.after,
    context.anchor,
    context.between,
    context.bible,
  );
};

/** The citation `match` would be if the explicit citation before it anchored it (`context`'s
 *  anchor being the place that citation leaves): reported as its candidate, never linked. */
const candidateOf = (
  match: Match,
  context: Parameters<typeof relativeFrom>[1],
): Option.Option<Citation> =>
  Option.flatMap(relativeFrom(match, context), (at) => readMatch(match, Option.some(at.place)));

/** A paragraph's text read for citations. `place` is the paragraph's declared place, and a
 *  relative citation printed as one of `placed` reads from that entry's place instead, each
 *  entry once. A relative citation is linked only when anchored (`anchorOf`) by the declared
 *  place, carried by the relative citations it placed and ended by any other citation, or by
 *  its quotation; any other is left as text and reported in `unlinked`, with the verse the
 *  explicit citation before it would give as its candidate, since a guess from an earlier
 *  citation is wrong too often to link. A relative citation links only its numbers
 *  ("Verse " stays text, "31" is the link), so the link's printed text names the verses
 *  relink reads. */
export const readCitations = (
  text: string,
  place: Option.Option<CitationPlace>,
  placed: readonly { readonly printed: string; readonly place: CitationPlace }[] = [],
  bible: Bible = noBible,
): CitationReading => {
  const citations: Citation[] = [];
  const unread: string[] = [];
  const unlinked: Unlinked[] = [];
  const nodes: Node[] = [];
  const open = [...placed];
  let anchor = place;
  let earlier = place;
  let lastCited = place;
  let since = 0;
  let sinceEarlier = 0;
  let cursor = 0;
  let previousEnd = 0;
  const ordinals = ordinalForms(text);
  const matches = matchesIn(text).filter(
    (match) =>
      !match.relative || !ordinals.some((form) => form.start < match.end && match.start < form.end),
  );
  let previousExplicit = false;
  for (const [index, match] of matches.entries()) {
    const gap = text.slice(previousEnd, match.start);
    previousEnd = match.end;
    let from = lastCited;
    let moves = true;
    let declared = false;
    if (match.relative) {
      const override = Option.fromUndefinedOr(
        open.find((entry) => entry.printed === match.printed.trim()),
      );
      const context = {
        text,
        gap,
        after: text.slice(
          match.end,
          Option.match(Option.fromUndefinedOr(matches[index + 1]), {
            onNone: () => text.length,
            onSome: (next) => next.start,
          }),
        ),
        anchor,
        between: text.slice(since, match.start),
        listed: Option.filter(lastCited, () => previousExplicit && LIST_GAP.test(gap)),
        bible,
      };
      const found: Option.Option<Anchored> = Option.match(override, {
        onNone: () => relativeFrom(match, context),
        onSome: (entry) => {
          open.splice(open.indexOf(entry), 1);
          return Option.some({ place: entry.place, moves: true, declared: true });
        },
      });
      if (Option.isNone(found)) {
        const suggested = candidateOf(match, {
          ...context,
          anchor: earlier,
          between: text.slice(sinceEarlier, match.start),
        });
        unlinked.push({
          start: match.start,
          end: match.end,
          printed: match.printed,
          candidate: Option.map(suggested, (citation) => citation.title),
        });
        if (Option.isSome(suggested)) {
          earlier = placeAfter(text, match, suggested.value, earlier, true);
          sinceEarlier = match.end;
        }
        continue;
      }
      from = Option.some(found.value.place);
      moves = found.value.moves;
      declared = found.value.declared;
    }
    const read = readMatch(match, from);
    if (Option.isNone(read)) {
      unread.push(match.printed);
      continue;
    }
    const citation = read.value;
    if (
      !match.relative &&
      match.kind === 'chapter' &&
      quotesElsewhere(citation.book, text.slice(0, match.start), '', text.slice(match.end), bible)
    ) {
      unread.push(match.printed);
      continue;
    }
    if (citation.start > cursor)
      nodes.push({ _tag: 'Text', text: text.slice(cursor, citation.start) });
    nodes.push({
      _tag: 'ScriptureRef',
      title: citation.title,
      dataLink: '',
      children: [{ _tag: 'Text', text: citation.linked }],
    });
    cursor = citation.end;
    citations.push(citation);
    previousExplicit = !match.relative;
    lastCited = placeAfter(text, match, citation, lastCited, false);
    if (moves) {
      earlier = placeAfter(text, match, citation, earlier, true);
      sinceEarlier = match.end;
      anchor = Option.filter(placeAfter(text, match, citation, anchor, true), () => declared);
      since = match.end;
    }
  }
  if (cursor < text.length) nodes.push({ _tag: 'Text', text: text.slice(cursor) });
  unread.push(...looksCited(text, matches));
  unlinked.push(...looksRelative(text, matches));
  return {
    citations,
    unread,
    unlinked: unlinked.toSorted((left, right) => left.start - right.start),
    nodes,
    place: earlier,
  };
};

/** Whether `at` lies inside parentheses the text opened before it and has not closed. */
const inParentheses = (text: string, at: number): boolean => {
  const before = text.slice(0, at);
  return before.lastIndexOf('(') > before.lastIndexOf(')');
};

/** Where relative citations read from after `citation`: its book and last chapter; but a
 *  relative chapter printed as a look back leaves the place as it was, and an explicit
 *  citation printed as an aside ("(See … Psalms 114.)", "compare Isa. 8:19") anchors nothing
 *  after it, since the text goes on about what it was about before. */
const placeAfter = (
  text: string,
  match: Match,
  citation: Citation,
  at: Option.Option<CitationPlace>,
  anchoring: boolean,
): Option.Option<CitationPlace> => {
  const aside =
    ASIDE_BEFORE.test(text.slice(Math.max(0, match.start - 16), match.start)) ||
    inParentheses(text, match.start);
  if ((match.kind === 'chapter' || match.kind === 'chapterWhole') && aside) return at;
  if (anchoring && !match.relative && aside) return Option.none();
  const lastVerse = citation.verses.at(-1);
  return Option.some({
    book: citation.book,
    chapter: lastVerse?.chapter ?? Number(citation.title.split(' ').at(-1)?.split(':')[0]),
  });
};

/** A relative chapter in Roman numerals with no book ("chap. xii. 5", "chap. lxii"): left as printed,
 *  and reported, since no book says what it cites. */
const LOOKS_ROMAN = /(?<![A-Za-z])[Cc]h(?:ap(?:ter)?)?\.?\s*[ivxlc]+\b(?:\.\s*\d{1,3})?/g;

/** Relative citations in forms the reader does not link, reported so none is missed
 *  silently: an ordinal ("13th and 14th verses", "15th v.", "eighth chapter of 1 Kings"), a
 *  chapter put after its number ("21 chap.", "14 Rev."), a range of chapters in words
 *  ("chapters 53 to 59", "Chaps. 36 - 39"), numbered chapters ("13. 14. 15. and 16.
 *  chapters"), chapters listed in prose after "Chapter 53." ("; 54. the New Jerusalem"), and
 *  a chapter's number alone before a quotation ("flow. 22, “And he shewed"). */
const ORDINAL_FORMS: readonly RegExp[] = [
  /\b\d{1,3}(?:st|nd|rd|th)\b(?:\s*(?:,|and|&)\s*\d{1,3}(?:st|nd|rd|th)\b)*\s*(?:verses?\b|chapters?\b|chap\b\.?|ver\b\.?|v\b\.?)(?:\s+of\s+chapter\s+\d{1,3})?/g,
  /\b(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth)\s+(?:verses?|chapters?)\s+of\s+(?:[1-3]\s+)?[A-Z][a-z]+/gi,
];

/** Where an ordinal form lies: no match inside one is read ("the 8th verse of chapter 3" is
 *  not chapter 3). */
const ordinalForms = (text: string): readonly Unlinked[] =>
  ORDINAL_FORMS.flatMap((pattern) =>
    [...text.matchAll(pattern)].map((found) => ({
      start: found.index,
      end: found.index + found[0].length,
      printed: found[0],
      candidate: Option.none(),
    })),
  );

const LOOKS_RELATIVE: readonly RegExp[] = [
  ...ORDINAL_FORMS,
  /(?<![\d:.,])\b\d{1,3}\s*chap(?:ter)?\b\.?/g,
  new RegExp(
    String.raw`(?<![\d:.,])\b(?:[4-9]|\d{2,3})\s+(?:${NAME_TOKENS.map(capitalised).join('|')})\b\.?(?!\s*\d)`,
    'g',
  ),
  /\b[Cc]hap(?:ter)?s\.?\s*\d{1,3}\s*(?:to|-|–)\s*\d{1,3}/g,
  /\b\d{1,3}\.?(?:\s*(?:,|and)?\s*\d{1,3}\.?)+\s+chapters\b/g,
  /(?<=[.!?]\s)\d{1,3},(?=\s*[“"])/g,
];
const PROSE_CHAPTERS = /(?<=(?:;|—)\s*(?:and\s+)?)\d{1,3}\.(?=\s+[a-z])/g;

/** The relative citations in `LOOKS_RELATIVE`'s forms that no match covers. */
const looksRelative = (text: string, matches: readonly Match[]): readonly Unlinked[] => {
  const patterns = [...LOOKS_RELATIVE];
  if (/\b[Cc]hapter \d{1,3}\./.test(text)) patterns.push(PROSE_CHAPTERS);
  const found = patterns.flatMap((pattern) =>
    [...text.matchAll(pattern)].map((looks) => ({
      start: looks.index,
      end: looks.index + looks[0].length,
      printed: looks[0],
      candidate: Option.none(),
    })),
  );
  return found.filter(
    (looks, index) =>
      !matches.some((match) => match.start <= looks.start && looks.end <= match.end) &&
      !found.some(
        (other, at) =>
          at !== index &&
          other.start <= looks.start &&
          looks.end <= other.end &&
          (other.end - other.start > looks.end - looks.start || at < index),
      ),
  );
};

/** What looks cited but no match covers: a "Word N:N" whose word is no work's but the
 *  Bible's, and a Roman chapter with no book. */
const looksCited = (text: string, matches: readonly Match[]): readonly string[] => {
  const unread: string[] = [];
  for (const looks of text.matchAll(LOOKS_CITED)) {
    const number = looks.index + looks[0].lastIndexOf(looks.groups?.['chapter'] ?? '');
    const word = (looks.groups?.['word'] ?? '').toLowerCase();
    if (
      !NOT_BIBLE.has(word) &&
      !matches.some((match) => match.start <= number && number < match.end)
    )
      unread.push(looks[0]);
  }
  for (const looks of text.matchAll(LOOKS_ROMAN)) unread.push(looks[0]);
  for (const looks of text.matchAll(LOOKS_ROMAN_RANGE)) unread.push(looks[0]);
  return unread;
};

/** A table read as its rows (its lines) and their cells (split by tabs): a cell's relative
 *  citation ("” 3:5", a ditto under "Hosea 1:10") reads from the chapter its column cited
 *  last in the rows above (columns counted from the row's end, so a row whose first cells
 *  are joined keeps its last ones in line), or the table cited last when its column has cited none; nothing carries into or out of the table. Each citation's span
 *  is where it lies in the whole table's text, and the nodes keep its line breaks and tabs. */
export const readTable = (text: string, bible: Bible = noBible): CitationReading => {
  const columns: Option.Option<CitationPlace>[] = [];
  let last: Option.Option<CitationPlace> = Option.none();
  const citations: Citation[] = [];
  const unread: string[] = [];
  const unlinked: Unlinked[] = [];
  const nodes: Node[] = [];
  let offset = 0;
  text.split('\n').forEach((line, row) => {
    if (row > 0) nodes.push({ _tag: 'LineBreak' });
    const cells = line.split('\t');
    cells.forEach((cell, index) => {
      if (index > 0) nodes.push({ _tag: 'Text', text: '\t' });
      const column = cells.length - 1 - index;
      const reading = readCitations(
        cell,
        Option.orElse(columns[column] ?? Option.none(), () => last),
        [],
        bible,
      );
      if (reading.citations.length > 0) {
        columns[column] = reading.place;
        last = reading.place;
      }
      const at = offset;
      citations.push(
        ...reading.citations.map((citation) => ({
          ...citation,
          start: citation.start + at,
          end: citation.end + at,
        })),
      );
      unread.push(...reading.unread);
      unlinked.push(
        ...reading.unlinked.map((entry) => ({
          ...entry,
          start: entry.start + at,
          end: entry.end + at,
        })),
      );
      nodes.push(...reading.nodes);
      offset += cell.length + 1;
    });
  });
  return { citations, unread, unlinked, nodes, place: Option.none() };
};

/**
 * The Scripture citations in a paragraph's printed text, found and read the
 * way the corpus links them: each becomes a `ScriptureRef` node titled with
 * its first verse in full ("Hebrews 11:26") around the text as printed, so
 * `manna egw relink` reads the same verses from a local book as from a
 * platform one.
 *
 * The printed shapes read (FORMAT.md lists them all):
 * - a citation with its book: "Heb. 11:26", "1 Cor. 10:2-4", "I Peter 1:9, 10",
 *   "Rom. 6:23; 5:12" (a later chapter of the same book), "Dan. viii. 14" (a
 *   Roman chapter, linked as "Daniel 8:14"), "Ps. 23" and "Daniel 2, 7 and 8"
 *   (chapters whole);
 * - a verse of the chapter last cited: "Verse 31", "ver. 9", "v.9";
 * - a chapter and verse, or a chapter, of the book last cited: "chap. 5:3",
 *   "Ch 15:7", "chapter 7", "25:34, 35", or of the book named in words just
 *   before it: "Matthew, chap. 10:37", "Luke informs us (3:1-3)".
 * A citation whose book or chapter the KJV lacks stays text, and is reported
 * in `unread` so a check can show it.
 */

import { Option } from 'effect';

import { BIBLE_BOOK_ALIASES, BIBLE_BOOKS, getBibleBook } from '../bible/canon.js';
import { kjvChapterEnds } from '../bible/chapter-ends.js';
import { parseBibleQuery } from '../bible/parse.js';
import type { Node } from '../egw/ast.js';

/** Where a relative citation stands: the book and chapter cited last. */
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

/** What reading one paragraph found: its citations, the printed ones it could
 *  not place, its nodes, and the place the next paragraph starts from. */
export interface CitationReading {
  readonly citations: readonly Citation[];
  readonly unread: readonly string[];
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
const REST = String.raw`(?:\s*(?:[-–]|,|;)\s*(?:${NUMBER}\s*:\s*|${ROMAN})?${LAST})*`;
/** Words that, after a book's name and a number, make it a count ("John 7 years"), not a chapter. */
const COUNT_WORDS = String.raw`(?!\s+(?:years?|months?|weeks?|days?|hours?|minutes?|nights?|times|men|women|persons?|people|children|sons|daughters|brethren|miles?|feet|cubits?|talents?|shekels?|pounds?|dollars?|cents?|generations?|o'clock)\b)`;

const ABSOLUTE = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?:(?<chapter>${NUMBER})\s*:\s*|(?<roman>[ivxlc]+)\.\s*)(?<verse>${NUMBER})(?!\d|\s*:\s*\d)(?<rest>${REST})`,
  'g',
);
/** A verse of a book of one chapter, printed with no chapter ("Jude 14",
 *  "2 John 7"): read as chapter 1, as the platform titles it ("Jude 1:14"). */
const ONE_CHAPTER = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<verse>${NUMBER})(?!\d|\s*:\s*\d)(?<rest>(?:\s*(?:[-–]|,)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z]))*)`,
  'g',
);
/** A chapter cited whole ("Ps. 23", "Numbers 6"): titled with its first
 *  verse, as the platform titles one ("Numbers 6:1"). */
const WHOLE_CHAPTER = new RegExp(
  String.raw`(?:(?<![A-Za-z\d])(?<ordinal>[1-3]|III|II|I)\.?\s*|(?<![A-Za-z]))(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<chapter>${NUMBER})(?![\d:])${COUNT_WORDS}(?<more>(?:\s*(?:,|;|\band\b)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z])${COUNT_WORDS})*)`,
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
const WORD_BEFORE = /(?:\b(?!Do\b)[A-Z][A-Za-z]*|\b[Pp]p?|\b[Pp]age|\b[Vv]ols?)\.?\s*$/;
const RELATIVE_VERSE = new RegExp(
  String.raw`(?<![A-Za-z])(?<word>[Vv]erses?|[Vv]ers?\.|[Vv]er,|[Vv]{1,2}s?\.)\s*(?<verse>${NUMBER})(?![\d:])(?<rest>(?:\s*(?:[-–]|,)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z]))*)`,
  'g',
);
const RELATIVE_CHAPTER = new RegExp(
  String.raw`(?<![A-Za-z])(?:(?:(?<ordinal>[1-3])\s+)?(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s*[,(]\s*)?(?<word>[Cc]h(?:ap(?:ter)?)?\.?)\s*(?<chapter>${NUMBER})\s*:\s*(?<verse>${NUMBER})(?<rest>${REST})`,
  'g',
);
/** A chapter of the book cited last, named whole ("chapter 7", "Chap. 5"). */
const RELATIVE_WHOLE = new RegExp(
  String.raw`(?<![A-Za-z])(?<word>[Cc]hap(?:ter)?\.?|[Cc]h\.)\s*(?<chapter>${NUMBER})(?![\d:])${COUNT_WORDS}(?<more>(?:\s*(?:,|;|\band\b)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z])${COUNT_WORDS})*)`,
  'g',
);
/** A chapter and verse with no book ("8:35", "119:142, 151"), of the book cited last. */
const BARE = new RegExp(
  String.raw`(?<![A-Za-z\d:.\-–/$£])(?<chapter>${NUMBER})\s*:\s*(?<verse>${NUMBER})(?!\d|\s*:\s*\d|\s*[AaPp]\.?\s?[Mm]\b|\s*o'clock)(?<rest>${REST})`,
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
 *  number after "-" ends a range, after "," or ";" is the next verse, and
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
  for (const part of rest.matchAll(/([-–]|,|;)\s*(?:(\d+)\s*:\s*)?(\d+)/g)) {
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
}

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
      const printed = match[0].slice(0, match[0].length - more.length);
      for (const listed of more.matchAll(/\d+/g)) {
        const at = start + printed.length + listed.index;
        found.push({
          start: at,
          end: at + listed[0].length,
          printed: listed[0],
          kind: 'listChapter',
          groups: new Map([['chapter', listed[0]]]),
        });
      }
      found.push({
        start,
        end: start + printed.length,
        printed,
        kind,
        groups: new Map(
          Object.entries(match.groups ?? {}).flatMap(([key, value]) =>
            Option.toArray(
              Option.map(Option.fromUndefinedOr(value), (found) => [key, found] as const),
            ),
          ),
        ),
      });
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
  const rest = (groups.get('rest') ?? '').replace(
    /([ivxlc]+)\.\s*(?=\d)/g,
    (_, roman: string) => `${String(romanValue(roman))}:`,
  );
  let book: Option.Option<number> = Option.none();
  let chapter = 0;
  if (match.kind === 'whole' || match.kind === 'chapterWhole' || match.kind === 'listChapter') {
    const whole = Number(groups.get('chapter'));
    let named = Option.map(place, (at) => at.book);
    if (match.kind === 'whole')
      named = bookOf(Option.fromUndefinedOr(groups.get('ordinal')), groups.get('name') ?? '');
    const word = groups.get('word') ?? '';
    const linked = match.printed.slice(match.printed.indexOf(word) + word.length).trimStart();
    return Option.flatMap(
      Option.filter(named, (number) => inChapter(number, whole, 1)),
      (number) =>
        Option.some({
          start: match.end - linked.length,
          end: match.end,
          printed: match.printed,
          linked,
          title: titleOf(number, whole, 1),
          book: number,
          converted: false,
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
    let linked = match.printed;
    let start = match.start;
    if (converted)
      linked = `${printedName(number)} ${String(chapter)}:${String(firstVerse)}${rest}`;
    else if (match.kind !== 'absolute') {
      linked = match.printed.slice(match.printed.indexOf(word) + word.length).trimStart();
      start = match.end - linked.length;
    }
    return Option.some({
      converted,
      start,
      end: match.end,
      printed: match.printed,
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

/** The book a relative chapter's text before it names in words, when the citation names a
 *  chapter but no book; an ordinal's book needs its ordinal ("1Samuel", "2 Kings"). */
const namedBefore = (match: Match, before: string): Option.Option<number> => {
  if (
    match.kind !== 'bare' &&
    match.kind !== 'verse' &&
    match.kind !== 'chapterWhole' &&
    !(match.kind === 'chapter' && !match.groups.has('name'))
  )
    return Option.none();
  const last = Option.fromUndefinedOr([...before.matchAll(NAMED_IN_WORDS)].at(-1));
  return Option.flatMap(last, (found) => {
    const ordinal = Option.fromUndefinedOr(found.groups?.['ordinal']);
    const name = found.groups?.['name'] ?? '';
    if (
      Option.isNone(ordinal) &&
      ['Samuel', 'Kings', 'Chronicles', 'Corinthians', 'Thessalonians', 'Timothy'].includes(name)
    )
      return Option.none();
    return bookOf(ordinal, name);
  });
};

/** A KJV verse's text by book, chapter and verse, none when there is no such verse or no
 *  Bible to read it from. */
export type VerseText = (book: number, chapter: number, verse: number) => Option.Option<string>;

const noVerseText: VerseText = () => Option.none();

const wordsOf = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]+/g) ?? [];

/** How many of a verse's words in a row a paragraph prints to quote it. */
const QUOTED_WORDS = 8;

/** Whether `text` quotes `verse`: `QUOTED_WORDS` of its words in a row, or the whole of a
 *  shorter verse. */
const quotes = (text: string, verse: string): boolean => {
  const left = wordsOf(text);
  const right = wordsOf(verse);
  const need = Math.min(QUOTED_WORDS, right.length);
  let previous: readonly number[] = Array.from({ length: right.length + 1 }, () => 0);
  for (const word of left) {
    const current = [0];
    for (const [index, other] of right.entries()) {
      let run = 0;
      if (word === other) run = (previous[index] ?? 0) + 1;
      if (run >= need) return true;
      current.push(run);
    }
    previous = current;
  }
  return false;
};

/** Where a relative verse ("v. 9") reads from: the chapter cited last, unless the text
 *  since the citation before it quotes not that chapter's verse but the same verse of
 *  exactly one other chapter of the book ("Enos lived ninety years … v. 9" after Gen. 1 is Gen. 5:9). */
const quotedPlace = (
  match: Match,
  place: Option.Option<CitationPlace>,
  text: string,
  verseText: VerseText,
): Option.Option<CitationPlace> => {
  if (match.kind !== 'verse') return place;
  const verse = Number(match.groups.get('verse'));
  return Option.flatMap(place, (at) => {
    const said = (chapter: number) =>
      Option.exists(verseText(at.book, chapter, verse), (found) => quotes(text, found));
    if (said(at.chapter)) return place;
    const count = Option.match(getBibleBook(at.book), {
      onNone: () => 0,
      onSome: (book) => book.chapters,
    });
    const quoted = Array.from({ length: count }, (_, index) => index + 1).filter(said);
    if (quoted.length !== 1) return place;
    return Option.some({ book: at.book, chapter: quoted[0] ?? at.chapter });
  });
};

/** Where a citation reads from when a book is named in words before it: that book's chapter
 *  cited last when it is the place's book, else that book with no chapter known yet. */
const placeFor = (
  named: Option.Option<number>,
  at: Option.Option<CitationPlace>,
): Option.Option<CitationPlace> =>
  Option.match(named, {
    onNone: () => at,
    onSome: (book) =>
      Option.orElse(
        Option.filter(at, (place) => place.book === book),
        () => Option.some({ book, chapter: 0 }),
      ),
  });

/** A heading that is a book's name alone ("Galatians", "2 CORINTHIANS"): the place the
 *  paragraphs under it read a bare chapter and verse from ("Key-verse, 3:11"). */
const headingBook = (text: string): Option.Option<CitationPlace> => {
  const found = Option.fromNullOr(
    /^(?:([1-3]|III|II|I)\s*)?([A-Za-z][A-Za-z ]*?)\.?$/.exec(text.trim()),
  );
  return Option.flatMap(found, (match) => {
    const name = (match[2] ?? '').toLowerCase();
    if (!BIBLE_BOOKS.some((book) => book.name.replace(/^[1-3]\s*/, '').toLowerCase() === name))
      return Option.none();
    return Option.map(bookOf(Option.fromUndefinedOr(match[1]), name), (book) => ({
      book,
      chapter: 0,
    }));
  });
};

/** A paragraph's text read for citations, starting at `place` (the chapter
 *  the paragraphs before it cited last); a relative citation printed as one
 *  of `placed` reads from that entry's place instead, each entry once. A relative citation links only its
 *  numbers ("Verse " stays text, "31" is the link), so the link's printed
 *  text names the verses relink reads. */
export const readCitations = (
  text: string,
  place: Option.Option<CitationPlace>,
  placed: readonly { readonly printed: string; readonly place: CitationPlace }[] = [],
  verseText: VerseText = noVerseText,
): CitationReading => {
  const heading = headingBook(text);
  if (Option.isSome(heading))
    return { citations: [], unread: [], nodes: [{ _tag: 'Text', text }], place: heading };
  const citations: Citation[] = [];
  const unread: string[] = [];
  const nodes: Node[] = [];
  const open = [...placed];
  let at = place;
  let cursor = 0;
  let previousEnd = 0;
  const matches = matchesIn(text);
  for (const match of matches) {
    const override = Option.fromUndefinedOr(
      open.find((entry) => match.kind !== 'absolute' && entry.printed === match.printed.trim()),
    );
    if (Option.isSome(override)) {
      open.splice(open.indexOf(override.value), 1);
      at = Option.some(override.value.place);
    }
    const gap = text.slice(previousEnd, match.start);
    const named = namedBefore(match, gap);
    previousEnd = match.end;
    const read = readMatch(match, quotedPlace(match, placeFor(named, at), gap, verseText));
    if (Option.isNone(read)) {
      if (match.kind === 'absolute' || match.kind === 'whole' || Option.isSome(at))
        unread.push(match.printed);
      continue;
    }
    const citation = read.value;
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
    at = placeAfter(text, match, citation, at);
  }
  if (cursor < text.length) nodes.push({ _tag: 'Text', text: text.slice(cursor) });
  unread.push(...looksCited(text, matches));
  return { citations, unread, nodes, place: at };
};

/** Where relative citations read from after `citation`: its book and last chapter, unless
 *  it is a relative chapter printed as a look back, which leaves the place as it was. */
const placeAfter = (
  text: string,
  match: Match,
  citation: Citation,
  at: Option.Option<CitationPlace>,
): Option.Option<CitationPlace> => {
  if (
    (match.kind === 'chapter' || match.kind === 'chapterWhole') &&
    ASIDE_BEFORE.test(text.slice(Math.max(0, match.start - 16), match.start))
  )
    return at;
  const lastVerse = citation.verses.at(-1);
  return Option.some({
    book: citation.book,
    chapter: lastVerse?.chapter ?? Number(citation.title.split(' ').at(-1)?.split(':')[0]),
  });
};

/** A relative chapter in Roman numerals with no book ("chap. xii. 5"): left as printed,
 *  and reported, since no book says what it cites. */
const LOOKS_ROMAN = /(?<![A-Za-z])[Cc]h(?:ap(?:ter)?)?\.?\s*[ivxlc]+\.\s*\d{1,3}/g;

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
  return unread;
};

/** A table read as its rows (its lines) and their cells (split by tabs): a cell's relative
 *  citation ("” 3:5", a ditto under "Hosea 1:10") reads from the chapter its column cited
 *  last in the rows above (columns counted from the row's end, so a row whose first cells
 *  are joined keeps its last ones in line), or the table cited last when its column has cited none; nothing carries into or out of the table. Each citation's span
 *  is where it lies in the whole table's text, and the nodes keep its line breaks and tabs. */
export const readTable = (text: string, verseText: VerseText = noVerseText): CitationReading => {
  const columns: Option.Option<CitationPlace>[] = [];
  let last: Option.Option<CitationPlace> = Option.none();
  const citations: Citation[] = [];
  const unread: string[] = [];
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
        verseText,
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
      nodes.push(...reading.nodes);
      offset += cell.length + 1;
    });
  });
  return { citations, unread, nodes, place: Option.none() };
};

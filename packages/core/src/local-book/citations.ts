/**
 * The Scripture citations in a paragraph's printed text, found and read the
 * way the corpus links them: each becomes a `ScriptureRef` node titled with
 * its first verse in full ("Hebrews 11:26") around the text as printed, so
 * `manna egw relink` reads the same verses from a local book as from a
 * platform one.
 *
 * Three printed shapes are read:
 * - a citation with its book: "Heb. 11:26", "1 Cor. 10:2-4", "I Peter 1:9, 10",
 *   "Rom. 6:23; 5:12" (a later chapter of the same book);
 * - a verse of the chapter last cited: "Verse 31", "Verses 3, 4";
 * - a chapter and verse of the book last cited: "chap. 5:3", or of the book
 *   named in words just before it: "Matthew, chap. 10:37".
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
const REST = String.raw`(?:\s*(?:[-–]|,|;)\s*(?:${NUMBER}\s*:\s*)?${LAST})*`;

const ABSOLUTE = new RegExp(
  String.raw`(?<![A-Za-z\d])(?:(?<ordinal>[1-3]|III|II|I)\.?\s+)?(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<chapter>${NUMBER})\s*:\s*(?<verse>${NUMBER})(?<rest>${REST})`,
  'g',
);
/** A verse of a book of one chapter, printed with no chapter ("Jude 14",
 *  "2 John 7"): read as chapter 1, as the platform titles it ("Jude 1:14"). */
const ONE_CHAPTER = new RegExp(
  String.raw`(?<![A-Za-z\d])(?:(?<ordinal>[1-3]|III|II|I)\.?\s+)?(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<verse>${NUMBER})(?![\d:])(?<rest>(?:\s*(?:[-–]|,)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z]))*)`,
  'g',
);
/** A chapter cited whole ("Ps. 23", "Numbers 6"): titled with its first
 *  verse, as the platform titles one ("Numbers 6:1"). */
const WHOLE_CHAPTER = new RegExp(
  String.raw`(?<![A-Za-z\d])(?:(?<ordinal>[1-3]|III|II|I)\.?\s+)?(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s+(?<chapter>${NUMBER})(?![\d:])`,
  'g',
);
/** What looks like a citation (a capitalised word or abbreviation, an
 *  optional ordinal before it, then chapter:verse): one no pattern above
 *  takes is reported unread, so a book's unknown forms are seen. */
const LOOKS_CITED =
  /(?<![A-Za-z\d])(?:(?:[1-3]|III|II|I)\.?\s+)?[A-Z][a-z]+\.?(?:\s+(?:of\s+)?[A-Z][a-z]+\.?)?\s+(?<chapter>\d{1,3})\s*:\s*\d{1,3}/g;
const RELATIVE_VERSE = new RegExp(
  String.raw`(?<![A-Za-z])(?<word>[Vv]erses?|[Vv]s?\.)\s+(?<verse>${NUMBER})(?<rest>(?:\s*(?:[-–]|,)\s*${NUMBER}(?![\d:]|\s+[A-Z][a-z]))*)`,
  'g',
);
const RELATIVE_CHAPTER = new RegExp(
  String.raw`(?<![A-Za-z])(?:(?:(?<ordinal>[1-3])\s+)?(?<name>${NAME_TOKENS.map(capitalised).join('|')})\.?\s*[,(]\s*)?(?<word>[Cc]hap(?:ter)?\.?)\s+(?<chapter>${NUMBER})\s*:\s*(?<verse>${NUMBER})(?<rest>${REST})`,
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
  readonly kind: 'absolute' | 'whole' | 'verse' | 'chapter';
  readonly groups: ReadonlyMap<string, string>;
}

const matchesIn = (text: string): readonly Match[] => {
  const found: Match[] = [];
  const add = (pattern: RegExp, kind: Match['kind'], keep = (_: RegExpMatchArray) => true) => {
    for (const match of text.matchAll(pattern)) {
      if (!keep(match)) continue;
      const start = match.index;
      found.push({
        start,
        end: start + match[0].length,
        printed: match[0],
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
  add(RELATIVE_VERSE, 'verse');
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

const titleOf = (book: number, chapter: number, verse: number): string =>
  `${Option.match(getBibleBook(book), { onNone: () => String(book), onSome: (found) => found.name })} ${String(chapter)}:${String(verse)}`;

/** One match read at `place`: its citation, or none when its book, chapter
 *  or first verse is not the KJV's. */
const readMatch = (match: Match, place: Option.Option<CitationPlace>): Option.Option<Citation> => {
  const groups = match.groups;
  const firstVerse = Number(groups.get('verse'));
  const rest = groups.get('rest') ?? '';
  let book: Option.Option<number> = Option.none();
  let chapter = 0;
  if (match.kind === 'whole') {
    const whole = Number(groups.get('chapter'));
    return Option.flatMap(
      Option.filter(
        bookOf(Option.fromUndefinedOr(groups.get('ordinal')), groups.get('name') ?? ''),
        (number) => inChapter(number, whole, 1),
      ),
      (number) =>
        Option.some({
          start: match.start,
          end: match.end,
          printed: match.printed,
          linked: match.printed,
          title: titleOf(number, whole, 1),
          book: number,
          verses: [],
          chapters: [whole],
          relative: false,
        }),
    );
  }
  if (match.kind === 'absolute') {
    const name = groups.get('name') ?? '';
    book = bookOf(Option.fromUndefinedOr(groups.get('ordinal')), name);
    chapter = Number(groups.get('chapter') ?? '1');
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
    let linked = match.printed;
    if (match.kind !== 'absolute')
      linked = match.printed.slice(match.printed.indexOf(word) + word.length).trimStart();
    return Option.some({
      start: match.start + match.printed.length - linked.length,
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

/** A paragraph's text read for citations, starting at `place` (the chapter
 *  the paragraphs before it cited last); a relative citation printed as one
 *  of `placed` reads from that entry's place instead, each entry once. A relative citation links only its
 *  numbers ("Verse " stays text, "31" is the link), so the link's printed
 *  text names the verses relink reads. */
export const readCitations = (
  text: string,
  place: Option.Option<CitationPlace>,
  placed: readonly { readonly printed: string; readonly place: CitationPlace }[] = [],
): CitationReading => {
  const citations: Citation[] = [];
  const unread: string[] = [];
  const nodes: Node[] = [];
  const open = [...placed];
  let at = place;
  let cursor = 0;
  const matches = matchesIn(text);
  for (const match of matches) {
    const override = Option.fromUndefinedOr(
      open.find((entry) => match.kind !== 'absolute' && entry.printed === match.printed.trim()),
    );
    if (Option.isSome(override)) {
      open.splice(open.indexOf(override.value), 1);
      at = Option.some(override.value.place);
    }
    const read = readMatch(match, at);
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
    const lastVerse = citation.verses.at(-1);
    at = Option.some({
      book: citation.book,
      chapter: lastVerse?.chapter ?? Number(citation.title.split(' ').at(-1)?.split(':')[0]),
    });
  }
  if (cursor < text.length) nodes.push({ _tag: 'Text', text: text.slice(cursor) });
  for (const looks of text.matchAll(LOOKS_CITED)) {
    const number = looks.index + looks[0].lastIndexOf(looks.groups?.['chapter'] ?? '');
    if (!matches.some((match) => match.start <= number && number < match.end))
      unread.push(looks[0]);
  }
  return { citations, unread, nodes, place: at };
};

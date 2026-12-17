/**
 * The book's independent citation check: over every paragraph an add wrote,
 * the citations its visible text prints, read by this file's own small
 * pattern and its own table of the Bible's books, are held against the links
 * the add stored (the ScriptureRef nodes in order, and the paragraph's verse
 * rows). It shares no code with the transcription's settling or with the
 * local-book reader, so a fault in either shows here as a difference.
 *
 * Each relative citation the add linked ("verse 3", "chap. 10:37") is held
 * to the chapter the page's own text gives it, read here apart from the
 * transcription's places: the citation that closes the quotation it stands
 * in, else the nearest explicit citation before it in its paragraph (not one
 * closing a list of sources to several books) or in
 * the paragraphs of its question before it; words quoted before or after it
 * that its linked verses hold confirm the link alone. A link to another
 * book or chapter, and a link nothing on the page anchors, are findings; one
 * the reader anchored on a book named in words ("the empire of the Romans …
 * chap. 3") is a class apart.
 *
 * What it cannot see: a wrong verse in the right chapter ("verse 4" read as
 * "verse 9"), a citation's text changed to another real verse with its link
 * moved alike (the reader and the check read the same text, so they agree),
 * an explicit citation before a relative one that the page itself does not
 * mean, and a relative citation left unlinked (counted apart, not failed).
 * Its two blind spots in holding a relative link, with the paragraphs each
 * can affect in the 1889 book (6977 paragraphs, 542 printing a relative
 * citation): a parallel passage its quoted words confirm (Mark 13:8 for
 * Matt. 24:8) is closed where an anchor's own verses hold the words, and
 * open where the anchor's verses do not hold them or no anchor stands: the
 * 462 paragraphs whose relative links words alone confirm; a look that
 * explains a link into any chapter is closed, an explanation with a place
 * explaining a link into that chapter alone: the 22 paragraphs whose
 * relative links a look places (pp.391-394 Daniel 11, pp.422-424
 * Revelation 9).
 *
 * Numbers stand for absence as the verse rows do: book 0 is a citation that
 * names no book (relative or bare) and -1 a name no book has; chapter 0 is
 * no chapter known; verse 0 is a chapter whole.
 */

import type { Database } from 'bun:sqlite';

import { Option, Schema } from 'effect';

/** A verse, or a chapter whole when `verse` is 0. */
export interface Verse {
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

/** One paragraph as the add stored it. */
export interface StoredParagraph {
  readonly refcode: string;
  readonly page: number;
  readonly heading: boolean;
  /** Stored as a table: a chart retyped. */
  readonly table: boolean;
  readonly text: string;
  readonly nodes: readonly StoredNode[];
  readonly verses: readonly Verse[];
}

/** A node of a stored paragraph: text, or a link around its printed text. */
export interface StoredNode {
  readonly _tag: string;
  readonly text?: string;
  readonly title?: string;
  readonly children?: readonly StoredNode[];
}

const StoredNodeSchema: Schema.Codec<StoredNode> = Schema.Struct({
  _tag: Schema.String,
  text: Schema.optional(Schema.String),
  title: Schema.optional(Schema.String),
  children: Schema.optional(
    Schema.Array(Schema.suspend((): Schema.Codec<StoredNode> => StoredNodeSchema)),
  ),
});

const NodesJson = Schema.fromJsonString(Schema.Array(StoredNodeSchema));

/** What a finding is. */
export type FindingKind =
  | 'unlinked'
  | 'wrong link'
  | 'verses differ'
  | 'link with no citation'
  | 'doubled'
  | 'near-duplicate'
  | 'number after a citation'
  | 'name with no numbers'
  | 'no such verse'
  | 'missing separator'
  | 'garbled numbers'
  | 'relative elsewhere'
  | 'relative with no anchor'
  | 'book named in words'
  | 'relative unlinked'
  | 'garbled tail'
  | 'link wider than the print'
  | 'link narrower than the print'
  | 'unequal verses'
  | 'garbled reference'
  | 'the readings print otherwise'
  | 'numbered book misread'
  | 'citation alone';

/** A place the check finds, with what it saw. */
export interface Finding {
  readonly refcode: string;
  readonly page: number;
  readonly kind: FindingKind;
  readonly token: string;
}

/** Whether the KJV has the verse. */
export type HasVerse = (book: number, chapter: number, verse: number) => boolean;

const BOOKS: readonly (readonly [string, ...string[]])[] = [
  ['Genesis', 'gen'],
  ['Exodus', 'ex', 'exod'],
  ['Leviticus', 'lev'],
  ['Numbers', 'num'],
  ['Deuteronomy', 'deut'],
  ['Joshua', 'josh'],
  ['Judges', 'judg'],
  ['Ruth'],
  ['1 Samuel', '1 sam'],
  ['2 Samuel', '2 sam'],
  ['1 Kings', '1 ki', '1 kgs'],
  ['2 Kings', '2 ki', '2 kgs'],
  ['1 Chronicles', '1 chron', '1 chr'],
  ['2 Chronicles', '2 chron', '2 chr'],
  ['Ezra'],
  ['Nehemiah', 'neh'],
  ['Esther', 'esth'],
  ['Job'],
  ['Psalms', 'ps', 'psa', 'psalm'],
  ['Proverbs', 'prov'],
  ['Ecclesiastes', 'eccl', 'eccles', 'ecc'],
  ['Song of Solomon', 'song of sol', 'song', 'cant'],
  ['Isaiah', 'isa'],
  ['Jeremiah', 'jer'],
  ['Lamentations', 'lam'],
  ['Ezekiel', 'eze', 'ezek'],
  ['Daniel', 'dan'],
  ['Hosea', 'hos'],
  ['Joel'],
  ['Amos'],
  ['Obadiah', 'obad'],
  ['Jonah'],
  ['Micah', 'mic'],
  ['Nahum', 'nah'],
  ['Habakkuk', 'hab'],
  ['Zephaniah', 'zeph'],
  ['Haggai', 'hag'],
  ['Zechariah', 'zech'],
  ['Malachi', 'mal'],
  ['Matthew', 'matt', 'mat'],
  ['Mark'],
  ['Luke'],
  ['John', 'jno'],
  ['Acts'],
  ['Romans', 'rom'],
  ['1 Corinthians', '1 cor'],
  ['2 Corinthians', '2 cor'],
  ['Galatians', 'gal'],
  ['Ephesians', 'eph'],
  ['Philippians', 'phil'],
  ['Colossians', 'col'],
  ['1 Thessalonians', '1 thess', '1 thes'],
  ['2 Thessalonians', '2 thess', '2 thes'],
  ['1 Timothy', '1 tim'],
  ['2 Timothy', '2 tim'],
  ['Titus', 'tit'],
  ['Philemon', 'philem'],
  ['Hebrews', 'heb'],
  ['James', 'jas'],
  ['1 Peter', '1 pet'],
  ['2 Peter', '2 pet'],
  ['1 John', '1 jno'],
  ['2 John', '2 jno'],
  ['3 John', '3 jno'],
  ['Jude'],
  ['Revelation', 'rev', 'apoc'],
];

const NUMBER_OF = new Map<string, number>(
  BOOKS.flatMap((names, index) => names.map((name) => [name.toLowerCase(), index + 1] as const)),
);

/** Books of one chapter, whose single number is a verse. */
const ONE_CHAPTER = new Set([31, 57, 63, 64, 65]);

/** The book a printed name stands for: "1 Cor", "Ps", "Song of Sol". */
export const bookOf = (printed: string): Option.Option<number> =>
  Option.fromUndefinedOr(
    NUMBER_OF.get(
      printed
        .replace(/^(I{1,3})\s+(?=[A-Z])/, (roman: string) => `${String(roman.trim().length)} `)
        .toLowerCase()
        .replace(/\.$/, '')
        .replace(/^([1-3])\s*/, '$1 '),
    ),
  );

/** Words before a chapter and verse that name another work's volume or page. */
const OTHER_WORKS = /^(?:vol|vols|p|pp|page|no|art|sec|church|test|ch\.?\s*of|hist|book)$/i;

const SEP = String.raw`(?:\s?[,;]\s?(?:and\s)?|\s(?:and|&)\s)`;
const ITEM = String.raw`\d{1,3}(?:\s?:\s?\d{1,3})?(?:\s?[-–]\s?\d{1,3})?`;
const HEAD = new RegExp(
  String.raw`(?<![A-Za-z0-9])(?:(?<rel>[Vv]erses?|[Vv]ers?\.|[Vv]s?\.|[Cc]hap(?:ter)?\.?|[Cc]h\.)\s?(?=\d)|(?<name>(?:[1-3]|I{1,3})\s?[A-Z][a-z]+|Song of Sol(?:omon)?|[A-Z][a-z]+)\.?\s?(?=\d)|(?<![\d:])(?=\d{1,3}\s?:\s?\d))(?<first>${ITEM})(?<rest>(?:${SEP}${ITEM}(?![\d:])(?!\s?(?:[1-3]\s?)?[A-Z]))*)`,
  'g',
);
const NAME_ALONE =
  /(?<![A-Za-z])((?:[1-3]\s)?[A-Z][a-z]+)\.?(?=\s+(?:[1-3]\s)?[A-Z][a-z]+\.?\s?\d)/g;

/** A chapter and verse with a letter in its numbers ("Heb. 9g: 28"), or a
 *  verse with a letter for a digit ("Matt. 5: l8"). */
const GARBLED_NUMBERS =
  /(?<![A-Za-z0-9])(?:(?:[1-3]\s)?[A-Z][a-z]{1,6}\.\s?\d{1,3}[a-z]{1,2}\s?:\s?\d{1,3}|\d{1,3}\s?:\s?[a-z]\d{1,3})/g;

/** A citation the visible text prints, as this check reads it. */
export interface Printed {
  readonly start: number;
  readonly end: number;
  readonly printed: string;
  /** The book; 0 for a relative or bare one, -1 for a name no book has. */
  readonly book: number;
  readonly relative: boolean;
  /** Its items in order (chapter 0 for a relative verse, verse 0 for a
   *  chapter whole), ranges spread out. */
  readonly items: readonly Item[];
}

interface Item {
  readonly chapter: number;
  readonly verse: number;
}

const itemsOf = (printed: string, verseOnlyFirst: boolean): Item[] => {
  const out: Item[] = [];
  let chapter = 0;
  let verseOnly = verseOnlyFirst;
  for (const raw of printed.split(/\s?[,;]\s?(?:and\s)?|\s(?:and|&)\s/)) {
    const item = raw.replace(/\s/g, '');
    if (item.length === 0) continue;
    const [left = '', right] = item.split(':');
    const [from = '', to] = (right ?? left).split(/[-–]/);
    if (item.includes(':')) {
      chapter = Number(left);
      verseOnly = true;
    }
    if (!verseOnly) {
      out.push({ chapter: Number(from), verse: 0 });
      continue;
    }
    const last = Math.max(Number(from), Math.min(Number(to ?? from), Number(from) + 200));
    for (let verse = Number(from); verse <= last; verse += 1) out.push({ chapter, verse });
  }
  return out;
};

const FOLLOWED_BY_A_COUNT = /^\s*(?:years?|times?|days?|men|persons?|o'clock)\b/i;

/** One match of the pattern as a citation, or why it is none: `retry` a
 *  word that only looked like a book, read again a letter on; `skip`
 *  another work's volume or page. */
const readNamed = (
  name: string,
  span: { readonly start: number; readonly end: number; readonly printed: string },
  body: string,
  text: string,
): Printed | 'retry' | 'skip' => {
  const colon = /^[^,;]*:/.test(body);
  if (OTHER_WORKS.test(name)) return 'skip';
  const book = Option.getOrElse(bookOf(name), () => -1);
  if (book < 0 && colon) return { ...span, book, relative: false, items: [] };
  if (book < 0 || (!colon && FOLLOWED_BY_A_COUNT.test(text.slice(span.end)))) return 'retry';
  if (ONE_CHAPTER.has(book) && !colon)
    return { ...span, book, relative: false, items: itemsOf(`1:${body}`, true) };
  return { ...span, book, relative: false, items: itemsOf(body, colon || ONE_CHAPTER.has(book)) };
};

const readMatch = (match: RegExpExecArray, text: string): Printed | 'retry' | 'skip' => {
  const groups = match.groups ?? {};
  const name = groups['name'] ?? '';
  const rel = groups['rel'] ?? '';
  const first = groups['first'] ?? '';
  const body = `${first}${groups['rest'] ?? ''}`;
  const span = { start: match.index, end: match.index + match[0].length, printed: match[0] };
  const colon = first.includes(':');
  if (name.length > 0) return readNamed(name, span, body, text);
  if (rel.length > 0)
    return { ...span, book: 0, relative: true, items: itemsOf(body, !/^c/i.test(rel) || colon) };
  return { ...span, book: 0, relative: false, items: itemsOf(body, true) };
};

/** Every citation-like token a text prints, read by this file's pattern. */
export const printedCitations = (text: string): readonly Printed[] => {
  const out: Printed[] = [];
  HEAD.lastIndex = 0;
  for (let match = HEAD.exec(text); match; match = HEAD.exec(text)) {
    const read = readMatch(match, text);
    if (read === 'retry') HEAD.lastIndex = match.index + 1;
    else if (read !== 'skip') out.push(read);
  }
  return out;
};

const textOfNodes = (nodes: readonly StoredNode[]): string =>
  nodes
    .map((node) => {
      if (node._tag === 'Text') return node.text ?? '';
      return textOfNodes(node.children ?? []);
    })
    .join('');

/** No verse: a link whose title names no book this file knows. */
const NO_VERSE: Verse = { book: 0, chapter: 0, verse: 0 };

interface Link {
  readonly start: number;
  readonly end: number;
  readonly title: Verse;
  readonly titleText: string;
}

const titleOf = (title: string): Verse => {
  const titled = /^(.+?) (\d+):(\d+)$/.exec(title);
  if (!titled) return NO_VERSE;
  return Option.match(bookOf(titled[1] ?? ''), {
    onNone: () => NO_VERSE,
    onSome: (book) => ({ book, chapter: Number(titled[2]), verse: Number(titled[3]) }),
  });
};

const linksOf = (nodes: readonly StoredNode[], text: string): readonly Link[] => {
  const out: Link[] = [];
  let at = 0;
  for (const node of nodes) {
    const own = textOfNodes([node]);
    if (own.length === 0) continue;
    const start = Math.max(text.indexOf(own, at), at);
    const title = node.title ?? '';
    if (node._tag === 'ScriptureRef' && title.length > 0)
      out.push({ start, end: start + own.length, titleText: title, title: titleOf(title) });
    at = start + own.length;
  }
  return out;
};

const keyOf = (verse: Verse): string =>
  `${String(verse.book)}:${String(verse.chapter)}:${String(verse.verse || '*')}`;

const chapterKey = (verse: { readonly book: number; readonly chapter: number }): string =>
  `${String(verse.book)}:${String(verse.chapter)}`;

/** `yes` when the condition holds, else `no`. */
const either = (condition: boolean, yes: number, no: number): number => {
  if (condition) return yes;
  return no;
};

/** The first of `numbers` that is set (not 0), else 0. */
const firstSet = (...numbers: readonly number[]): number =>
  numbers.find((value) => value !== 0) ?? 0;

const overlaps = (
  left: { start: number; end: number },
  right: { start: number; end: number },
): boolean => left.start < right.end && right.start < left.end;

/** How many letters added, dropped or changed turn one text into the other. */
const distance = (left: string, right: string): number => {
  let row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= right.length; j += 1)
      next.push(
        Math.min(
          (row[j] ?? 0) + 1,
          (next[j - 1] ?? 0) + 1,
          (row[j - 1] ?? 0) + Number(left[i - 1] !== right[j - 1]),
        ),
      );
    row = next;
  }
  return row[right.length] ?? 0;
};

const squeeze = (text: string): string => text.replace(/[^A-Za-z0-9:]/g, '').toLowerCase();

/** What one paragraph's citations resolve to, read in order. */
interface Resolved {
  readonly findings: readonly [FindingKind, string][];
  readonly mine: readonly Verse[];
  readonly sequence: readonly { readonly key: string; readonly group: number }[];
}

interface Context {
  readonly book: number;
  readonly chapter: number;
}

/** One citation's verses and sequence keys, its book and chapter taken from
 *  itself, else the link around it, else the citation before it. */
const resolveOne = (citation: Printed, title: Verse, firstInLink: boolean, context: Context) => {
  const book = firstSet(
    citation.book,
    either(citation.relative || firstInLink, title.book, context.book),
  );
  const resolved: Verse[] = [];
  const keys: string[] = [];
  let chapter = 0;
  for (const item of citation.items) {
    chapter = firstSet(
      item.chapter,
      either(firstInLink, title.chapter, 0),
      chapter,
      context.chapter,
    );
    keys.push(
      `${String(firstSet(book, context.book) || '?')}:${String(chapter || '?')}:${String(item.verse || '*')}`,
    );
    if (book > 0 && chapter > 0) resolved.push({ book, chapter, verse: item.verse });
  }
  return { resolved, keys };
};

/** An unlinked citation's kind: a relative one is a class apart. */
const unlinkedKind = (relative: boolean): FindingKind => {
  if (relative) return 'relative unlinked';
  return 'unlinked';
};

/** A citation's findings against its link: none there, or another verse. */
const linkFindings = (
  citation: Printed,
  found: Option.Option<Link>,
  first: Verse,
  firstInLink: boolean,
): [FindingKind, string][] => {
  if (Option.isNone(found)) return [[unlinkedKind(citation.relative), citation.printed]];
  const link = found.value;
  const findings: [FindingKind, string][] = [];
  const title = link.title;
  const same =
    first.book === title.book &&
    first.chapter === title.chapter &&
    Math.max(first.verse, 1) === title.verse;
  if (firstInLink && !same)
    findings.push(['wrong link', `${citation.printed} → ${link.titleText}`]);
  return findings;
};

/** Each printed citation resolved to its verses and held against its link. */
const resolveAll = (
  printed: readonly Printed[],
  links: readonly Link[],
  hasVerse: HasVerse,
): Resolved => {
  const findings: [FindingKind, string][] = [];
  const mine: Verse[] = [];
  const sequence: { key: string; group: number }[] = [];
  let context: Context = { book: 0, chapter: 0 };
  for (const [index, citation] of printed.entries()) {
    const link = links.find((entry) => overlaps(entry, citation));
    const firstInLink =
      Boolean(link) &&
      !printed.slice(0, index).some((other) => Boolean(link) && overlaps(other, link ?? other));
    const { resolved, keys } = resolveOne(citation, link?.title ?? NO_VERSE, firstInLink, context);
    for (const key of keys) sequence.push({ key, group: index });
    const book = resolved[0]?.book ?? 0;
    if (book > 0) context = { book, chapter: resolved.at(-1)?.chapter ?? 0 };
    if (link)
      for (const verse of resolved) {
        if (verse.verse > 0 && !hasVerse(verse.book, verse.chapter, verse.verse))
          findings.push(['no such verse', `${citation.printed} (${keyOf(verse)})`]);
        mine.push(verse);
      }
    findings.push(
      ...linkFindings(citation, Option.fromUndefinedOr(link), resolved[0] ?? NO_VERSE, firstInLink),
    );
  }
  return { findings, mine, sequence };
};

/** The verses the text names against the verse rows the add stored. */
const verseFindings = (
  mine: readonly Verse[],
  stored: readonly Verse[],
): [FindingKind, string][] => {
  const findings: [FindingKind, string][] = [];
  const storedKeys = new Set(stored.map(keyOf));
  const storedChapters = new Set(stored.map(chapterKey));
  const minePlain = new Set(mine.filter((verse) => verse.verse > 0).map(keyOf));
  const wholeChapters = new Set(mine.filter((verse) => verse.verse === 0).map(chapterKey));
  for (const verse of mine) {
    const found =
      storedChapters.has(chapterKey(verse)) && (verse.verse === 0 || storedKeys.has(keyOf(verse)));
    if (!found) findings.push(['verses differ', `missing ${keyOf(verse)}`]);
  }
  for (const verse of stored)
    if (!minePlain.has(keyOf(verse)) && !wholeChapters.has(chapterKey(verse)))
      findings.push(['verses differ', `extra ${keyOf(verse)}`]);
  return findings;
};

/** A run of verses printed twice over, side by side. */
const doubledFindings = (
  text: string,
  printed: readonly Printed[],
  sequence: Resolved['sequence'],
): [FindingKind, string][] => {
  const findings: [FindingKind, string][] = [];
  const startOf = (group: number) => printed[group]?.start ?? 0;
  const endOf = (group: number) => printed[group]?.end ?? 0;
  for (let size = 1; size <= 24; size += 1)
    for (let at = 0; at + 2 * size <= sequence.length; at += 1) {
      const left = sequence.slice(at, at + size);
      const right = sequence.slice(at + size, at + 2 * size);
      const lastLeft = left.at(-1)?.group ?? 0;
      const firstRight = right[0]?.group ?? 0;
      const near =
        lastLeft === firstRight ||
        !/[A-Za-z]/.test(text.slice(endOf(lastLeft), startOf(firstRight)));
      const repeated = left.every((entry, index) => entry.key === right[index]?.key);
      if (left.some((entry) => entry.key.includes('?')) || !near || !repeated) continue;
      findings.push([
        'doubled',
        `${left.map((entry) => entry.key).join(', ')} in "${text.slice(startOf(left[0]?.group ?? 0), endOf(firstRight))}"`,
      ]);
      at += 2 * size;
    }
  return findings;
};

/** What stands right after each citation: a stray number, a bare citation
 *  with no separator, a near copy of it. */
const neighbourFindings = (text: string, printed: readonly Printed[]): [FindingKind, string][] => {
  const findings: [FindingKind, string][] = [];
  for (const [index, citation] of printed.entries()) {
    const next = printed[index + 1];
    const after = text.slice(citation.end, citation.end + 12);
    const stray = /^(?:[\s;,.°]{0,3}|\)\s)(\d+)(?![\d:)])/.exec(after);
    const nextCovers = Boolean(next && stray && next.start <= citation.end + stray[0].length);
    if (stray && !nextCovers && !/^\.\s\d/.test(after))
      findings.push(['number after a citation', `${citation.printed}${stray[0]}`]);
    if (!next) continue;
    const between = text.slice(citation.end, next.start);
    if (next.book === 0 && !next.relative && /^\s+$/.test(between))
      findings.push(['missing separator', `${citation.printed}${between}${next.printed}`]);
    const left = squeeze(citation.printed);
    const right = squeeze(next.printed);
    if (
      next.start - citation.end <= 3 &&
      left !== right &&
      left.length >= 5 &&
      distance(left, right) <= 2
    )
      findings.push(['near-duplicate', `${citation.printed} | ${next.printed}`]);
  }
  return findings;
};

/** Numbers with a letter in them, and a book's name with no numbers after it. */
const nameFindings = (text: string): [FindingKind, string][] => {
  const findings: [FindingKind, string][] = [];
  for (const match of text.matchAll(GARBLED_NUMBERS)) findings.push(['garbled numbers', match[0]]);
  for (const match of text.matchAll(NAME_ALONE)) {
    if (Option.isNone(bookOf(match[1] ?? ''))) continue;
    const before = text.slice(Math.max(0, match.index - 3), match.index);
    if (/[;,]\s?$/.test(before) || /\.$/.test(match[0]))
      findings.push(['name with no numbers', text.slice(match.index, match.index + 24)]);
  }
  return findings;
};

/** What the check reads a verse's words from: its KJV text, '' when none. */
export type VerseOf = (book: number, chapter: number, verse: number) => string;

/** The book a citation's chapter is in, and its chapter. */
interface Anchor {
  readonly book: number;
  readonly chapter: number;
}

const BOOK_NAME_IN_WORDS = new RegExp(
  String.raw`\b(?:${BOOKS.map((names) => names[0].replace(/^[1-3] /, '').replace(/s$/, '')).join('|')})s?\b`,
  'g',
);

const longWords = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]{4,}/g) ?? [];

/** Whether a verse holds most of the last words quoted. */
const quotedFrom = (quote: string, verse: string): boolean => {
  const words = longWords(quote).slice(-16);
  if (words.length < 3 || verse.length === 0) return false;
  const held = new Set(longWords(verse));
  return words.filter((word) => held.has(word)).length / words.length >= 0.6;
};

/** The explicit citations a paragraph prints, each with the book and
 *  chapter it names: a book named, or a chapter and verse after one. */
const anchorsOf = (
  printed: readonly Printed[],
): readonly (Anchor & { readonly end: number; readonly start: number })[] => {
  const out: (Anchor & { end: number; start: number })[] = [];
  let book = 0;
  for (const citation of printed) {
    if (citation.relative) continue;
    if (citation.book > 0) book = citation.book;
    const chapter = citation.items.at(-1)?.chapter ?? 0;
    const named = firstSet(citation.book, either(chapter > 0, book, 0));
    if (named > 0 && chapter > 0)
      out.push({ book: named, chapter, start: citation.start, end: citation.end });
  }
  return out;
};

/** The chapter the page's own text gives a relative citation, apart from
 *  the transcription and the reader: the citation that closes the quotation
 *  it stands in; else the nearest explicit citation before it in its
 *  paragraph, unless it closes a list of sources to several books ("Num. 9;
 *  2 Chron. 30; John 18:28"); else the nearest in the paragraphs of its
 *  question before it. */
const expectedPlace = (
  text: string,
  citation: Printed,
  anchors: ReturnType<typeof anchorsOf>,
  earlier: readonly Anchor[],
): Option.Option<Anchor> => {
  const from = anchors.filter((anchor) => anchor.end <= citation.start).at(-1)?.end ?? 0;
  const between = text.slice(from, citation.start);
  const open = between.lastIndexOf('“');
  if (open >= 0 && !/[”"]|’(?![A-Za-z])/.test(between.slice(open + 1))) {
    const close = /[”"]|’(?![A-Za-z])/.exec(text.slice(citation.end));
    const at = citation.end + (close?.index ?? text.length);
    const closing = anchors.find((anchor) => anchor.start >= at && anchor.start - at <= 8);
    if (closing) return Option.some(closing);
  }
  const before = anchors.filter((anchor) => anchor.end <= citation.start);
  const listed = Option.match(
    Option.all([Option.fromUndefinedOr(before.at(-2)), Option.fromUndefinedOr(before.at(-1))]),
    {
      onNone: () => false,
      onSome: ([prior, last]) =>
        prior.book !== last.book && /^[\s,]*;[\s,]*$/.test(text.slice(prior.end, last.start)),
    },
  );
  return Option.orElse(
    Option.filter(Option.fromUndefinedOr(before.at(-1)), () => !listed),
    () => Option.fromUndefinedOr(earlier.at(-1)),
  );
};

/** Each linked relative citation held against the chapter the page's text
 *  gives it: a link elsewhere, or one nothing on the page anchors. A book
 *  named in words before it ("the empire of the Romans … chap. 3") is told
 *  apart, as the reader's own anchor. Words quoted before or after it that
 *  its linked verses hold confirm the link where nothing anchors it, or
 *  where the anchor's own verses do not hold them (a parallel passage, Mark
 *  13:8 for Matt. 24:8, is not confirmed by the words both print). A
 *  question's relative verse with no anchor in its question reads from the
 *  one chapter the question and answer before it cite when three or more of
 *  the question's words are that verse's. Each relative citation held right
 *  is pushed to `accepted`, an anchor for the citations after it. */
const placeFindings = (
  text: string,
  printed: readonly Printed[],
  links: readonly Link[],
  earlier: readonly Anchor[],
  verseOf: VerseOf,
  previous: readonly Anchor[] = [],
  accepted: (Anchor & { readonly start: number; readonly end: number })[] = [],
): [FindingKind, string][] => {
  const explicit = anchorsOf(printed);
  return printed.flatMap((citation): [FindingKind, string][] => {
    const link = links.find((entry) => overlaps(entry, citation));
    if (!citation.relative || !link || link.title.book <= 0) return [];
    const anchors = [...explicit, ...accepted].toSorted((left, right) => left.end - right.end);
    const title = link.title;
    const versesIn = (book: number, chapter: number) =>
      citation.items
        .slice(0, 12)
        .map((item) => verseOf(book, chapter, item.verse))
        .join(' ');
    const words = versesIn(title.book, title.chapter);
    const from = anchors.filter((anchor) => anchor.end <= citation.start).at(-1)?.end ?? 0;
    const quoteAfter = /^\s*[,:;.)]?\s*[“"]([^”"]+)/.exec(text.slice(citation.end));
    const holds = (verses: string) =>
      quotedFrom(text.slice(from, citation.start), verses) ||
      quotedFrom(quoteAfter?.[1] ?? '', verses);
    const expected = expectedPlace(text, citation, anchors, earlier);
    const chapterOnly = /^c/i.test(citation.printed);
    const right = {
      book: title.book,
      chapter: title.chapter,
      start: citation.start,
      end: citation.end,
    };
    const same = Option.match(expected, {
      onNone: () => false,
      onSome: (want) => want.book === title.book && (chapterOnly || want.chapter === title.chapter),
    });
    const confirmed =
      holds(words) &&
      Option.match(expected, {
        onNone: () => true,
        onSome: (want) => !holds(versesIn(want.book, want.chapter)),
      });
    const bare = earlier.length === 0 && !anchors.some((anchor) => anchor.end <= citation.start);
    if (same || confirmed || (bare && carried(text, previous, title, words))) {
      accepted.push(right);
      return [];
    }
    const namedBefore = [...text.slice(0, citation.start).matchAll(BOOK_NAME_IN_WORDS)].some(
      (named) =>
        Option.getOrElse(bookOf(named[0]), () =>
          Option.getOrElse(bookOf(named[0].replace(/s$/, '')), () => 0),
        ) === title.book,
    );
    const kind = (fallback: FindingKind): FindingKind => {
      if (namedBefore) return 'book named in words';
      return fallback;
    };
    const token = `${citation.printed} → ${link.titleText}`;
    if (Option.isNone(expected)) return [[kind('relative with no anchor'), token]];
    const want = expected.value;
    return [
      [
        kind('relative elsewhere'),
        `${token} (the page: ${String(want.book)}:${String(want.chapter)})`,
      ],
    ];
  });
};

/** Whether a relative verse in a question and answer that cite nothing
 *  before it reads from the one chapter the question and answer before them
 *  cite: three or more of its paragraph's words are the linked verse's. */
const carried = (
  text: string,
  previous: readonly Anchor[],
  title: { readonly book: number; readonly chapter: number },
  verses: string,
): boolean => {
  const chapters = new Set(
    previous.map((anchor) => `${String(anchor.book)}:${String(anchor.chapter)}`),
  );
  if (chapters.size !== 1) return false;
  if (!chapters.has(`${String(title.book)}:${String(title.chapter)}`)) return false;
  const held = new Set(longWords(verses));
  return new Set(longWords(text).filter((word) => held.has(word))).size >= 3;
};

/** Letters OCR reads for a digit, alone where a number stands ("ro" for 10,
 *  "I" for 1, "S" for 5). */
const DIGIT_LETTERS = String.raw`(?:ro|to|io|II|ll|lI|Il|\d[oOIlz]|[oOIlz]\d|[lIOSBoiz§])`;
const TAIL_COLON = new RegExp(String.raw`^\s?:\s*(?:$|[.,;]|${DIGIT_LETTERS}(?=\s*[,.;:\d]|\s*$))`);
const TAIL_LETTERS = new RegExp(
  String.raw`^\s?[,;–-]\s?(?:\d{1,3}\s?:\s?)?${DIGIT_LETTERS}(?=\s*[,.;)]|\s*$)`,
);
const TAIL_OPEN = /^(?:\s?[,:;°]\s*|(?:\s?[.,:;°]){2,}\s*|\.\s+\d{1,3}|)$/;
const TAIL_INTO_WORD = /^ ?[A-Z][a-z]/;

/** What stands right after each citation when OCR left part of it
 *  unsettled: a chapter's colon with no verse after it ("Eze. 18:"), a
 *  letter where a verse's digits stand ("Luke 2: to, 11.", "Jonah 3:8, 10,
 *  ro.", "John 1:10, 11: ro, 11."), the paragraph ending on a comma or a colon or specks,
 *  with no stop, or a stray number after its stop ("Verse 17. 28"), a number run
 *  into the next word as a chart's cells are ("Rev. 6: 1 White"), or a
 *  colon spaced from its verse, which no settled citation keeps. */
const tailFindings = (text: string, printed: readonly Printed[]): [FindingKind, string][] =>
  printed.flatMap((citation): [FindingKind, string][] => {
    const after = text.slice(citation.end, citation.end + 16);
    const shown = `${citation.printed}${after.slice(0, 10)}`;
    const ends = /\d$/.test(citation.printed);
    if (
      TAIL_COLON.test(after) ||
      TAIL_LETTERS.test(after) ||
      TAIL_OPEN.test(text.slice(citation.end)) ||
      (ends && !citation.relative && TAIL_INTO_WORD.test(after)) ||
      /\d:\s\d/.test(citation.printed)
    )
      return [['garbled tail', shown]];
    return [];
  });

/** A link whose text holds numbers beyond the citation the text prints
 *  ("Dan. 2:39, 538" over "Dan. 2:39"), or a printed citation whose numbers
 *  run past every link over it ("Rev. 8 and 9" linked as "Rev. 8"). */
const spanFindings = (
  text: string,
  printed: readonly Printed[],
  links: readonly Link[],
): [FindingKind, string][] =>
  links.flatMap((link): [FindingKind, string][] => {
    const over = printed.filter((citation) => overlaps(citation, link));
    if (over.length === 0) return [];
    const findings: [FindingKind, string][] = [];
    const last = Math.max(...over.map((citation) => citation.end));
    if (link.end > last && /\d/.test(text.slice(last, link.end)))
      findings.push([
        'link wider than the print',
        `${text.slice(link.start, link.end)} → ${link.titleText}`,
      ]);
    for (const citation of over) {
      const rest = text.slice(link.end, citation.end);
      const covered = links.some(
        (other) => other !== link && overlaps(other, { start: link.end, end: citation.end }),
      );
      if (citation.end > link.end && /\d/.test(rest) && !covered)
        findings.push([
          'link narrower than the print',
          `${citation.printed} → ${link.titleText} over "${text.slice(link.start, link.end)}"`,
        ]);
    }
    return findings;
  });

/** One citation's verse set against the verse rows stored for it: the
 *  verses it prints that no row holds, and the rows in its chapters (or, for
 *  rows in no printed chapter, the paragraph's first linked citation's) that
 *  it does not print. A chapter whole is its own row (verse 0), so "Dan. 7"
 *  stored as Daniel 7:7 and "Rev. 14:9" stored as 14:8-10 both differ. */
export interface Compared {
  readonly printed: string;
  readonly missing: readonly string[];
  readonly extra: readonly string[];
}

/** Every citation of a paragraph that names its verses (explicit, or
 *  relative and linked), each compared exactly with the stored rows. */
export const compareParagraph = (paragraph: StoredParagraph): readonly Compared[] => {
  const text = paragraph.text;
  const printed = printedCitations(text);
  const links = linksOf(paragraph.nodes, text);
  const stored = new Set(paragraph.verses.map(keyOf));
  let context: Context = { book: 0, chapter: 0 };
  const own: { citation: Printed; keys: string[]; linked: boolean }[] = [];
  for (const [index, citation] of printed.entries()) {
    const link = links.find((entry) => overlaps(entry, citation));
    const firstInLink =
      Boolean(link) &&
      !printed.slice(0, index).some((other) => Boolean(link) && overlaps(other, link ?? other));
    const { resolved } = resolveOne(citation, link?.title ?? NO_VERSE, firstInLink, context);
    const book = resolved[0]?.book ?? 0;
    if (book > 0) context = { book, chapter: resolved.at(-1)?.chapter ?? 0 };
    if (resolved.length === 0 || (citation.relative && !link)) continue;
    own.push({ citation, keys: resolved.map(keyOf), linked: Boolean(link) });
  }
  const printedKeys = new Set(own.flatMap((entry) => entry.keys));
  const homeless = [...stored].filter((key) => !printedKeys.has(key));
  const chapterOfKey = (key: string) => key.split(':').slice(0, 2).join(':');
  const firstLinked = own.findIndex((entry) => entry.linked);
  return own.map((entry, index) => {
    const chapters = new Set(entry.keys.map(chapterOfKey));
    const mine = homeless.filter(
      (key) =>
        chapters.has(chapterOfKey(key)) ||
        (index === firstLinked &&
          !own.some((other) => other.keys.map(chapterOfKey).includes(chapterOfKey(key)))),
    );
    return {
      printed: entry.citation.printed,
      missing: entry.keys.filter((key) => !stored.has(key)),
      extra: mine,
    };
  });
};

const unequalFindings = (paragraph: StoredParagraph): [FindingKind, string][] =>
  compareParagraph(paragraph)
    .filter((entry) => entry.missing.length > 0 || entry.extra.length > 0)
    .map((entry) => [
      'unequal verses',
      `${entry.printed} (printed, not stored: ${entry.missing.join(' ') || '-'}; stored, not printed: ${entry.extra.join(' ') || '-'})`,
    ]);

/** A Bible reference whose chapter or verse has a letter for a digit or a
 *  Roman numeral ("Heb. II:6.", "Matt. 5: l8"), which no settled citation
 *  keeps and the reader cannot link. */
const GARBLED_REFERENCE =
  /(?<![A-Za-z])((?:[1-3]|I{1,3})\s?[A-Z][a-z]+|[A-Z][a-z]+)\.?\s?([\dIVXlOoSB]{1,4})\s?[:°]\s?([\dIlOoSBz]{1,3})(?![A-Za-z])/g;

const garbledReferenceFindings = (text: string): [FindingKind, string][] =>
  [...text.matchAll(GARBLED_REFERENCE)]
    .filter(
      (match) =>
        Option.isSome(bookOf(match[1] ?? '')) && /[^\d]/.test(`${match[2] ?? ''}${match[3] ?? ''}`),
    )
    .map((match): [FindingKind, string] => ['garbled reference', match[0]]);

/** One OCR reading of the page a paragraph starts on and of the next,
 *  raw. */
export interface Reading {
  readonly name: string;
  readonly text: string;
  readonly next: string;
}

/** The readings of a page, by the book's page number. */
export type ReadingsOf = (page: number) => readonly Reading[];

interface Letters {
  readonly letters: string;
  readonly at: readonly number[];
}

/** A reading with the letters of its page and of the next. */
interface ReadPage extends Reading {
  readonly page: Letters;
  readonly after: Letters;
}

export const lettersOf = (text: string): Letters => {
  let letters = '';
  const at: number[] = [];
  for (const [index, char] of [...text].entries())
    if (/[A-Za-z]/.test(char)) {
      letters += char.toLowerCase();
      at.push(index);
    }
  return { letters, at };
};

/** Where a citation's numbers start in a reading: right after the letters
 *  before them in the paragraph (its book's name, the words before it),
 *  found once in the reading of its page, else once in the next page's when
 *  its page has none; none when the key is found twice. */
export const windowIn = (
  before: string,
  pages: readonly { readonly letters: Letters; readonly raw: string }[],
): Option.Option<string> => {
  for (const size of [28, 20, 14, 10]) {
    if (before.length < size) continue;
    const key = before.slice(-size);
    for (const page of pages) {
      const first = page.letters.letters.indexOf(key);
      if (first < 0) continue;
      if (page.letters.letters.indexOf(key, first + 1) >= 0) return Option.none();
      const end = (page.letters.at[first + size - 1] ?? -1) + 1;
      return Option.some(page.raw.slice(end, end + 48));
    }
  }
  return Option.none();
};

const AS_DIGITS = new Map([
  ['ro', '10'],
  ['to', '10'],
  ['io', '10'],
  ['II', '11'],
  ['ll', '11'],
  ['lI', '11'],
  ['Il', '11'],
  ['To', '10'],
  ['Io', '10'],
  ['Ro', '10'],
  ['I', '1'],
  ['l', '1'],
  ['i', '1'],
  ['|', '1'],
  ['O', '0'],
  ['o', '0'],
  ['S', '5'],
  ['B', '8'],
  ['z', '2'],
  ['§', '5'],
]);

const SEPARATOR = /^[,:;°–~-]$/;
const BLANK = /^\s+$/;

/** What one token of a window does to its numbers: adds a group, is passed
 *  over, or ends them. */
type Step =
  | { readonly _tag: 'add'; readonly digits: string }
  | { readonly _tag: 'pass' }
  | { readonly _tag: 'end' };

const ADD = (digits: string): Step => ({ _tag: 'add', digits });
const PASS: Step = { _tag: 'pass' };
const END: Step = { _tag: 'end' };

/** A run of blanks ends the numbers before the next question's number. */
const blankStep = (token: string, previous: string, after: string): Step => {
  if (
    /^(?:\d{1,3}|[IlO]{1,3}\d?)\.\s+[A-Z]/.test(after) &&
    (/\n\s*\n/.test(token) || !SEPARATOR.test(previous))
  )
    return END;
  return PASS;
};

/** Digits: a group, less a last 3 that is a semicolon OCR misread before the
 *  next citation; a lone 1 to 3 naming the next book ends the numbers. */
const digitStep = (token: string, after: string): Step => {
  const named = /^\s+([A-Z][a-z]+)/.exec(after)?.[1] ?? '';
  if (/^[1-3]$/.test(token) && Option.isSome(bookOf(`${token} ${named}`))) return END;
  const semicolon =
    /^\d+3$/.test(token) && /^\s+(?:(?:[1-3]\s)?[A-Z][a-z]+\.?\s?\d|\d{1,3}\s?:)/.test(after);
  if (semicolon) return ADD(token.slice(0, -1));
  return ADD(token);
};

const stepOf = (tokens: readonly string[], index: number, found: number): Step => {
  const token = tokens[index] ?? '';
  const previous = tokens.slice(0, index).findLast((entry) => !BLANK.test(entry)) ?? '';
  const next = tokens.slice(index + 1).find((entry) => !BLANK.test(entry)) ?? '';
  const after = tokens.slice(index + 1).join('');
  if (/^\d+$/.test(token)) return digitStep(token, after);
  if (BLANK.test(token)) return blankStep(token, previous, after);
  if (SEPARATOR.test(token) || (token === 'and' && found > 0)) return PASS;
  if (AS_DIGITS.has(token) && SEPARATOR.test(previous) && !/^[A-Za-z]/.test(next))
    return ADD(AS_DIGITS.get(token) ?? '');
  return END;
};

/** The digit groups of the numbers a window opens with: up to a word, a
 *  quotation mark, a stop before a space or any other mark; a letter OCR
 *  reads for a digit counts as the digit where it stands among numbers. */
export const numbersOf = (window: string): string => {
  const out: string[] = [];
  const merged = window
    .replace(/^\.?\s*/, '')
    .replace(/(?<=\d)[IlOoSBz|]|[IlOoSBz|](?=\d)/g, (letter) => AS_DIGITS.get(letter) ?? letter);
  const tokens = [...merged.matchAll(/\d+|[A-Za-z§|]+|\s+|./g)].map((match) => match[0]);
  for (const index of tokens.keys()) {
    const step = stepOf(tokens, index, out.length);
    if (step._tag === 'end') break;
    if (step._tag === 'add') out.push(step.digits);
  }
  return out.join(' ');
};

const NAME_PART = /^(?:(?:[1-3]|I{1,3})\s?)?[A-Za-z][A-Za-z. ]*?(?=\s?\d)/;

/** A citation whose numbers the page readings print otherwise: most of the
 *  readings that show numbers at its place show one same sequence, and none
 *  shows the book's. The settled text and its link agree with each other
 *  there, so only the readings can tell ("Dan. 7:7" set as "Dan. 7", "Rev.
 *  14:9" as "Rev. 14:8-10"). */
const readingFindings = (
  text: string,
  printed: readonly Printed[],
  readings: readonly ReadPage[],
): [FindingKind, string][] =>
  printed.flatMap((citation): [FindingKind, string][] => {
    const name = NAME_PART.exec(citation.printed)?.[0] ?? '';
    const mine = (citation.printed.slice(name.length).match(/\d+/g) ?? []).join(' ');
    const before = lettersOf(
      `${text.slice(Math.max(0, citation.start - 60), citation.start)}${name}`,
    ).letters;
    const seen = readings
      .map((reading) =>
        Option.getOrElse(
          Option.map(
            windowIn(before, [
              { letters: reading.page, raw: reading.text },
              { letters: reading.after, raw: reading.next },
            ]),
            numbersOf,
          ),
          () => '',
        ),
      )
      .filter((numbers) => numbers.length > 0);
    if (seen.length < 2 || seen.includes(mine)) return [];
    const counts = [...new Set(seen)].map((numbers) => ({
      numbers,
      count: seen.filter((other) => other === numbers).length,
    }));
    const best = counts.toSorted((left, right) => right.count - left.count);
    const top = best[0];
    if (!top || top.count < 2 || (best[1]?.count ?? 0) === top.count) return [];
    return [
      [
        'the readings print otherwise',
        `${citation.printed} (readings: ${top.numbers}; ${String(top.count)} of ${String(seen.length)})`,
      ],
    ];
  });

/** The books printed with a number before their name ("1 John"), by the
 *  forms the book prints. */
const NUMBERED = String.raw`(?:Samuel|Sam\.|Kings|Chronicles|Chron\.|Corinthians|Cor\.|Thessalonians|Thess\.|Timothy|Tim\.|Peter|Pet\.|John)`;

/** A letter or mark standing alone where a numbered book's number stands
 *  ("T John 3:12."), or before the number ("J 1 Peter 3:18"). */
const STRAY_NUMBER = new RegExp(
  String.raw`(?<![A-Za-z\d])[A-Za-z|\]\[{}\\!](?: [1-3])? ?(?=${NUMBERED} ?\d{1,3} ?:)`,
  'g',
);

/** The number a reading prints before a numbered book's name in `window`
 *  (the reading right after the words before the citation): "1" to "3", or
 *  "I" to "III" read for it; none when it prints none or a mark glued to a
 *  word; none at all when the name is not there. */
const numberBefore = (window: string, stem: string): Option.Option<string> => {
  const at = window.toLowerCase().indexOf(stem);
  if (at < 0 || at > 24) return Option.none();
  const last = window.slice(0, at).trim().split(/\s+/).at(-1) ?? '';
  const numeral = /^[“"'‘’”(]*([1-3]|I{1,3})$/.exec(last)?.[1] ?? '';
  return Option.some(numeral.replace(/^I+$/, (letters) => String(letters.length)));
};

/** A numbered book's number misread: a stray letter or mark where it
 *  stands, a number the page's readings do not print there (at least two
 *  of them reading the name), or none where a reading prints one ("John"
 *  for "1 John" is a real book and verse, so no other rule sees it). */
const numberedFindings = (
  text: string,
  printed: readonly Printed[],
  readings: readonly ReadPage[],
): [FindingKind, string][] => [
  ...[...text.matchAll(STRAY_NUMBER)].map((match): [FindingKind, string] => [
    'numbered book misread',
    `${text.slice(match.index, match.index + 16).trim()} (a stray "${match[0].trim().slice(0, 1)}" where the number stands)`,
  ]),
  ...printed.flatMap((citation): [FindingKind, string][] => {
    const named = new RegExp(String.raw`^(?:([1-3]) ?)?(${NUMBERED})`).exec(citation.printed);
    if (!named) return [];
    const mine = named[1] ?? '';
    const stem = (named[2] ?? '').slice(0, 3).toLowerCase();
    const before = lettersOf(text.slice(Math.max(0, citation.start - 60), citation.start)).letters;
    const seen = readings.flatMap((reading) =>
      Option.match(
        windowIn(before, [
          { letters: reading.page, raw: reading.text },
          { letters: reading.after, raw: reading.next },
        ]),
        {
          onNone: () => [],
          onSome: (window) => Option.toArray(numberBefore(window, stem)),
        },
      ),
    );
    const numbers = seen.filter((number) => number.length > 0);
    const unsupported = mine.length > 0 && seen.length >= 2 && !seen.includes(mine);
    const dropped = mine.length === 0 && numbers.length > 0;
    if (!unsupported && !dropped) return [];
    return [
      [
        'numbered book misread',
        `${citation.printed} (readings: ${seen.map((number) => number || '-').join(' ')})`,
      ],
    ];
  }),
];

/** A paragraph that is a citation and nothing else: OCR set a quotation's
 *  citation line apart, and the book printed it twice. */
const aloneFindings = (text: string, printed: readonly Printed[]): [FindingKind, string][] =>
  [text.trim()]
    .filter(
      (alone) =>
        printed.length > 0 &&
        alone.replace(/[^A-Za-z]/g, '').length <= 14 &&
        /^\W*[A-Za-z|\]]?\s?(?:[1-3]\s)?[A-Z][a-z]+\.?\s?\d{1,3}\s?:\s?\d[\d\s,;:–-]*\.?$/.test(
          alone,
        ),
    )
    .map((alone): [FindingKind, string] => ['citation alone', alone]);

/** The findings of one paragraph; `earlier` is the explicit citations of
 *  the paragraphs before it in its question. */
const checkParagraph = (
  paragraph: StoredParagraph,
  hasVerse: HasVerse,
  earlier: readonly Anchor[],
  verseOf: VerseOf,
  readings: readonly ReadPage[],
  previous: readonly Anchor[] = [],
  accepted: (Anchor & { readonly start: number; readonly end: number })[] = [],
): Finding[] => {
  const text = paragraph.text;
  const printed = printedCitations(text);
  const links = linksOf(paragraph.nodes, text);
  const resolved = resolveAll(printed, links, hasVerse);
  const unmatched = links
    .filter((link) => !printed.some((citation) => overlaps(citation, link)))
    .map((link): [FindingKind, string] => [
      'link with no citation',
      `${text.slice(link.start, link.end)} → ${link.titleText}`,
    ]);
  const all = [
    ...resolved.findings,
    ...unmatched,
    ...verseFindings(resolved.mine, paragraph.verses),
    ...doubledFindings(text, printed, resolved.sequence),
    ...neighbourFindings(text, printed),
    ...nameFindings(text),
    ...placeFindings(text, printed, links, earlier, verseOf, previous, accepted),
    ...tailFindings(text, printed),
    ...spanFindings(text, printed, links),
    ...unequalFindings(paragraph),
    ...garbledReferenceFindings(text),
    ...readingFindings(text, printed, readings),
    ...numberedFindings(text, printed, readings),
    ...aloneFindings(text, printed),
  ];
  const seen = new Set<string>();
  return all.flatMap(([kind, token]) => {
    const key = `${kind}|${token}`;
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ refcode: paragraph.refcode, page: paragraph.page, kind, token }];
  });
};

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

const explains = (entry: Explained, finding: Finding): boolean =>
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
interface Narrowed {
  readonly refcode: string;
  readonly printed: string;
  readonly stored: string;
}

/** The links the reader narrows, by printed shape: "X and Y" of verses, and
 *  a range in a book of one chapter. */
export const NARROWED: readonly Narrowed[] = [
  {
    refcode: 'BRHC89 392.6',
    printed: 'verses 36 and 37',
    stored: 'Daniel 11:36 over "36"; verses 27:11:36',
  },
  {
    refcode: 'BRHC89 424.3',
    printed: 'verses 12 and 13',
    stored: 'Revelation 9:12 over "12"; verses 66:9:12',
  },
  {
    refcode: 'BRHC89 522.4',
    printed: 'Jude 11-13',
    stored: 'Jude 1:11 over "Jude 11-13"; verses 65:1:11',
  },
];

/** The links stored over the first place a paragraph prints `printed`, and
 *  the verses it holds in their books, as one line. */
export const storedOver = (paragraph: StoredParagraph, printed: string): string => {
  const at = paragraph.text.indexOf(printed);
  if (at < 0) return '';
  const over = linksOf(paragraph.nodes, paragraph.text).filter((link) =>
    overlaps(link, { start: at, end: at + printed.length }),
  );
  const books = new Set(over.map((link) => link.title.book));
  const verses = paragraph.verses
    .filter((verse) => books.has(verse.book))
    .map((verse) => `${String(verse.book)}:${String(verse.chapter)}:${String(verse.verse)}`);
  return `${over.map((link) => `${link.titleText} over "${paragraph.text.slice(link.start, link.end)}"`).join('; ')}; verses ${verses.join(', ')}`;
};

/** A citation the page misprints so that it names no verse ("2 Peter 4:7",
 *  2 Peter having three chapters): the book keeps the print and links
 *  nothing. Each is keyed by its paragraph and printed form, and holds only
 *  while nothing is stored over it (orchestrator, round 2). */
interface Misprint {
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

const NARROWING: readonly FindingKind[] = [
  'verses differ',
  'link narrower than the print',
  'unequal verses',
];

/** The explanation of a finding, if the page gives one. */
export const explanationOf = (finding: Finding): Option.Option<string> =>
  Option.map(
    Option.fromUndefinedOr(EXPLAINED.find((entry) => explains(entry, finding))),
    (entry) => entry.why,
  );

const ORDINAL =
  /\b(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|\d{1,3}(?:st|nd|rd|th))\s(?:chapter|verse)\b(?:\sof\s(?:the\s)?(?:[1-3]\s)?[A-Z][a-z]+)?/g;

/** The ordinal citations the book prints ("fifth chapter of Daniel"): a
 *  known class the format does not link, counted apart. */
export const ordinalsOf = (
  paragraphs: readonly StoredParagraph[],
): readonly { readonly refcode: string; readonly printed: string }[] =>
  paragraphs.flatMap((paragraph) =>
    [...paragraph.text.matchAll(ORDINAL)].map((match) => ({
      refcode: paragraph.refcode,
      printed: match[0],
    })),
  );

/** A book's paragraphs as an add stored them in `db`, in reading order. */
export const readStored = (db: Database, code: string): readonly StoredParagraph[] => {
  const id =
    db
      .query<{ book_id: number }, [string]>('SELECT book_id FROM books WHERE book_code = ?')
      .get(code)?.book_id ?? -1;
  const verses = new Map<string, Verse[]>();
  for (const row of db
    .query<{ ref: string; book: number; chapter: number; verse: number }, [number]>(
      'SELECT para_ref_code AS ref, bible_book AS book, bible_chapter AS chapter, IFNULL(bible_verse, 0) AS verse FROM paragraph_bible_refs WHERE para_book_id = ?',
    )
    .all(id))
    verses.set(row.ref, [
      ...(verses.get(row.ref) ?? []),
      { book: row.book, chapter: row.chapter, verse: row.verse },
    ]);
  const decode = Schema.decodeUnknownSync(NodesJson);
  return db
    .query<
      { ref: string; short: string; page: number; element: string; text: string; nodes: string },
      [number]
    >(
      "SELECT ref_code AS ref, refcode_short AS short, IFNULL(page_number, 0) AS page, IFNULL(element_type, '') AS element, content_text AS text, nodes_json AS nodes FROM paragraphs WHERE book_id = ? ORDER BY puborder",
    )
    .all(id)
    .map((row) => ({
      refcode: row.short,
      page: row.page,
      heading: row.element.startsWith('h'),
      table: row.element === 'table',
      text: row.text,
      nodes: decode(row.nodes),
      verses: verses.get(row.ref) ?? [],
    }));
};

/** Point 6, the citation check: every finding with its paragraph, each the
 *  page explains with why, the ordinals counted apart; it holds when no
 *  finding is unexplained and every explanation still explains one. */
export const citationPoint = (
  db: Database,
  hasVerse: HasVerse,
  verseOf: VerseOf,
  readingsOf: ReadingsOf,
  code = 'BRHC89',
) => {
  const paragraphs = readStored(db, code);
  const findings = checkCitations(paragraphs, hasVerse, verseOf, readingsOf);
  const compared = paragraphs.filter((paragraph) => !paragraph.heading).flatMap(compareParagraph);
  const unequal = findings.filter((finding) => finding.kind === 'unequal verses');
  const why = (finding: Finding) =>
    Option.getOrElse(
      Option.filter(explanationOf(finding), () => finding.kind !== 'unequal verses'),
      () => '',
    );
  const owed = (finding: Finding) =>
    EXPLAINED.some((entry) => entry.owed === true && explains(entry, finding));
  const byRef = new Map(paragraphs.map((paragraph) => [paragraph.refcode, paragraph]));
  const narrows = (entry: Narrowed, finding: Finding) =>
    entry.refcode === finding.refcode &&
    NARROWING.includes(finding.kind) &&
    Option.match(Option.fromNullishOr(byRef.get(finding.refcode)), {
      onNone: () => false,
      onSome: (paragraph) => storedOver(paragraph, entry.printed) === entry.stored,
    });
  const isNarrowed = (finding: Finding) => NARROWED.some((entry) => narrows(entry, finding));
  const misprints = (entry: Misprint, finding: Finding) =>
    entry.refcode === finding.refcode &&
    finding.kind === 'unequal verses' &&
    finding.token.startsWith(entry.printed) &&
    Option.match(Option.fromNullishOr(byRef.get(finding.refcode)), {
      onNone: () => false,
      onSome: (paragraph) => storedOver(paragraph, entry.printed) === '; verses ',
    });
  const isMisprint = (finding: Finding) => MISPRINTS.some((entry) => misprints(entry, finding));
  const left = findings.filter(
    (finding) => finding.kind === 'relative unlinked' && why(finding).length === 0,
  );
  const leftVerses = left.filter((finding) => /^[Vv]erses?\s/.test(finding.token));
  const open = findings.filter(
    (finding) =>
      finding.kind !== 'relative unlinked' &&
      why(finding).length === 0 &&
      !isNarrowed(finding) &&
      !isMisprint(finding) &&
      !owed(finding),
  );
  const narrowed = findings.filter(isNarrowed);
  const wrong = findings.filter(owed);
  const explained = findings.filter((finding) => why(finding).length > 0 && !owed(finding));
  const misprinted = MISPRINTS.filter((entry) =>
    findings.some((finding) => misprints(entry, finding)),
  );
  const kinds = [...new Set(open.map((finding) => finding.kind))].map(
    (kind) => `${kind} ${String(open.filter((finding) => finding.kind === kind).length)}`,
  );
  const ordinals = ordinalsOf(paragraphs);
  const unused = EXPLAINED.filter((entry) => !findings.some((finding) => explains(entry, finding)));
  const unusedNarrowed = NARROWED.filter(
    (entry) => !narrowed.some((finding) => narrows(entry, finding)),
  );
  return {
    title: 'citations, read apart from the reader and held against the stored links',
    ok:
      open.length === 0 &&
      leftVerses.length === 0 &&
      unused.length === 0 &&
      unusedNarrowed.length === 0 &&
      misprinted.length === MISPRINTS.length,
    lines: [
      `${String(paragraphs.length)} paragraphs; findings ${String(open.length)} unexplained (${kinds.join(', ') || 'none'}), ${String(explained.length)} explained by the page, ${String(wrong.length)} known wrong links owed to the reader, ${String(NARROWED.length - unusedNarrowed.length)} links narrowed by the reader, ${String(left.length)} relative citations left unlinked`,
      ...open.map((finding) => `  ${finding.refcode} ${finding.kind}: ${finding.token}`),
      ...explained.map(
        (finding) =>
          `  explained ${finding.refcode} ${finding.kind}: ${finding.token}: ${why(finding)}`,
      ),
      ...unused.map(
        (entry) =>
          `  unused explanation p.${String(entry.page)} ${entry.token ?? ''}: ${entry.why}`,
      ),
      `every citation's printed verses against its stored verses, exactly: ${String(compared.length)} compared, ${String(unequal.length)} unequal (each one listed: unexplained above, or below as owed to the reader, narrowed by it or a misprint naming no verse)`,
      ...unequal.map((finding) => `  ${finding.refcode}: ${finding.token}`),
      `misprint on the page naming no verse: nothing linked (each one keyed by its paragraph and printed form): ${String(misprinted.length)}`,
      ...MISPRINTS.map(
        (entry) =>
          `  ${'unused misprint '.repeat(Number(!misprinted.includes(entry)))}${entry.refcode}: ${entry.printed}: ${entry.why}`,
      ),
      `known wrong links owed to the reader (each one listed; a second one fails the point unless listed): ${String(wrong.length)}`,
      ...wrong.map(
        (finding) => `  ${finding.refcode} ${finding.kind}: ${finding.token}: ${why(finding)}`,
      ),
      `narrowed by the reader: first verse right, span short (each one keyed by its paragraph, its printed form and its stored links): ${String(NARROWED.length - unusedNarrowed.length)}`,
      ...NARROWED.filter((entry) => !unusedNarrowed.includes(entry)).map(
        (entry) => `  ${entry.refcode}: ${entry.printed} → ${entry.stored}`,
      ),
      ...unusedNarrowed.map(
        (entry) => `  unused narrowing ${entry.refcode}: ${entry.printed} → ${entry.stored}`,
      ),
      `relative citations left unlinked, no evidence on the page placing them: ${String(left.length)}`,
      ...left.map((finding) => `  ${finding.refcode}: ${finding.token}`),
      `relative verses among them, which the page's text places (the citation closing their quotation, the one before them, the words they quote, the question before): ${String(leftVerses.length)}`,
      `ordinal citations, a known class the format does not link: ${String(ordinals.length)}`,
      ...ordinals.map((ordinal) => `  ${ordinal.refcode}: ${ordinal.printed}`),
    ],
  };
};

/** A paragraph that opens a question ("14. What …"). */
const QUESTION = /^\d{1,3}\.[;,]?\s/;

/** Every finding over the whole book, in reading order. */
export const checkCitations = (
  paragraphs: readonly StoredParagraph[],
  hasVerse: HasVerse,
  verseOf: VerseOf = () => '',
  readingsOf: ReadingsOf = () => [],
): readonly Finding[] => {
  const findings: Finding[] = [];
  const pages = new Map<number, readonly ReadPage[]>();
  const readingsAt = (page: number) => {
    const known = pages.get(page);
    if (known) return known;
    const read = readingsOf(page).map((reading) => ({
      ...reading,
      page: lettersOf(reading.text),
      after: lettersOf(reading.next),
    }));
    pages.set(page, read);
    return read;
  };
  let earlier: Anchor[] = [];
  let previous: Anchor[] = [];
  for (const paragraph of paragraphs) {
    if (paragraph.heading) {
      earlier = [];
      previous = [];
      continue;
    }
    if (QUESTION.test(paragraph.text)) {
      previous = earlier;
      earlier = [];
    }
    const accepted: (Anchor & { readonly start: number; readonly end: number })[] = [];
    findings.push(
      ...checkParagraph(
        paragraph,
        hasVerse,
        earlier,
        verseOf,
        readingsAt(paragraph.page),
        previous,
        accepted,
      ),
    );
    earlier = [
      ...earlier,
      ...[...anchorsOf(printedCitations(paragraph.text)), ...accepted].toSorted(
        (left, right) => left.end - right.end,
      ),
    ];
  }
  return findings;
};

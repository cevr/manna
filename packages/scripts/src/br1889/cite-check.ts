/**
 * The book's independent citation check: over every paragraph an add wrote,
 * the citations its visible text prints, read by this file's own small
 * pattern and its own table of the Bible's books, are held against the links
 * the add stored (the ScriptureRef nodes in order, and the paragraph's verse
 * rows). It shares no code with the transcription's settling or with the
 * local-book reader, so a fault in either shows here as a difference.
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
  | 'relative from afar';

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

/** A citation's findings against its link: none there, another verse, a
 *  relative one far from any chapter cited near it. */
const linkFindings = (
  citation: Printed,
  found: Option.Option<Link>,
  first: Verse,
  firstInLink: boolean,
  near: ReadonlySet<string>,
): [FindingKind, string][] => {
  if (Option.isNone(found)) return [['unlinked', citation.printed]];
  const link = found.value;
  const findings: [FindingKind, string][] = [];
  const title = link.title;
  const same =
    first.book === title.book &&
    first.chapter === title.chapter &&
    Math.max(first.verse, 1) === title.verse;
  if (firstInLink && !same)
    findings.push(['wrong link', `${citation.printed} → ${link.titleText}`]);
  if (citation.relative && first.book > 0 && !near.has(chapterKey(first)))
    findings.push(['relative from afar', `${citation.printed} → ${link.titleText}`]);
  return findings;
};

/** Each printed citation resolved to its verses and held against its link. */
const resolveAll = (
  printed: readonly Printed[],
  links: readonly Link[],
  hasVerse: HasVerse,
  near: ReadonlySet<string>,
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
      ...linkFindings(
        citation,
        Option.fromUndefinedOr(link),
        resolved[0] ?? NO_VERSE,
        firstInLink,
        near,
      ),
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

/** The findings of one paragraph; `near` is the chapters cited in it and
 *  the paragraphs before it in its reading. */
const checkParagraph = (
  paragraph: StoredParagraph,
  hasVerse: HasVerse,
  near: ReadonlySet<string>,
): Finding[] => {
  const text = paragraph.text;
  const printed = printedCitations(text);
  const links = linksOf(paragraph.nodes, text);
  const resolved = resolveAll(printed, links, hasVerse, near);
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
  readonly kind?: FindingKind;
  readonly token?: string;
  readonly why: string;
}

const OTHER_WORK = 'a chapter of another work, which the reader takes for a relative chapter';

/** The findings the page explains: none of them is a fault of the transcription. */
export const EXPLAINED: readonly Explained[] = [
  {
    page: 428,
    why: 'the chart of the trumpets prints dates beside its citations ("Dan. 2:39, 538" is 538 B.C.); the reader reads each cell alone',
  },
  { page: 320, token: '5:20', why: 'a clock time: "There is one at 5:20"' },
  {
    page: 513,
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
    page: 392,
    kind: 'verses differ',
    token: 'missing 27:11:37',
    why: 'the page prints "verses 36 and 37"; the reader links a relative "verses 36 and 37" as verse 36 alone',
  },
  {
    page: 424,
    kind: 'verses differ',
    token: 'missing 66:9:13',
    why: 'the page prints "verses 12 and 13"; the reader links a relative "verses 12 and 13" as verse 12 alone',
  },
  {
    page: 522,
    kind: 'verses differ',
    token: 'missing 65:1:1',
    why: 'the page prints "Jude 11-13"; the reader links a range in a book of one chapter as its first verse alone',
  },
];

const explains = (entry: Explained, finding: Finding): boolean =>
  entry.page === finding.page &&
  (entry.kind ?? finding.kind) === finding.kind &&
  finding.token.startsWith(entry.token ?? '');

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
      text: row.text,
      nodes: decode(row.nodes),
      verses: verses.get(row.ref) ?? [],
    }));
};

/** Point 6, the citation check: every finding with its paragraph, each the
 *  page explains with why, the ordinals counted apart; it holds when no
 *  finding is unexplained and every explanation still explains one. */
export const citationPoint = (db: Database, hasVerse: HasVerse, code = 'BRHC89') => {
  const paragraphs = readStored(db, code);
  const findings = checkCitations(paragraphs, hasVerse);
  const why = (finding: Finding) => Option.getOrElse(explanationOf(finding), () => '');
  const open = findings.filter((finding) => why(finding).length === 0);
  const explained = findings.filter((finding) => why(finding).length > 0);
  const kinds = [...new Set(findings.map((finding) => finding.kind))].map(
    (kind) =>
      `${kind} ${String(open.filter((finding) => finding.kind === kind).length)} (+${String(explained.filter((finding) => finding.kind === kind).length)} explained)`,
  );
  const ordinals = ordinalsOf(paragraphs);
  const unused = EXPLAINED.filter((entry) => !findings.some((finding) => explains(entry, finding)));
  return {
    title: 'citations, read apart from the reader and held against the stored links',
    ok: open.length === 0 && unused.length === 0,
    lines: [
      `${String(paragraphs.length)} paragraphs; findings ${String(open.length)} unexplained, ${String(explained.length)} explained by the page: ${kinds.join(', ') || 'none'}`,
      ...open.map((finding) => `  ${finding.refcode} ${finding.kind}: ${finding.token}`),
      ...explained.map(
        (finding) =>
          `  explained ${finding.refcode} ${finding.kind}: ${finding.token}: ${why(finding)}`,
      ),
      ...unused.map(
        (entry) =>
          `  unused explanation p.${String(entry.page)} ${entry.token ?? ''}: ${entry.why}`,
      ),
      `ordinal citations, a known class the format does not link: ${String(ordinals.length)}`,
      ...ordinals.map((ordinal) => `  ${ordinal.refcode}: ${ordinal.printed}`),
    ],
  };
};

/** The chapters a paragraph cites by name, and those its links to a named
 *  citation stand for. */
const chaptersOf = (paragraph: StoredParagraph): readonly string[] => [
  ...printedCitations(paragraph.text).flatMap((citation) =>
    citation.items
      .filter((item) => citation.book > 0 && item.chapter > 0)
      .map((item) => chapterKey({ book: citation.book, chapter: item.chapter })),
  ),
  ...linksOf(paragraph.nodes, paragraph.text)
    .filter(
      (link) =>
        link.title.book > 0 &&
        !printedCitations(paragraph.text.slice(link.start, link.end)).some(
          (citation) => citation.relative,
        ),
    )
    .map((link) => chapterKey(link.title)),
];

/** Every finding over the whole book, in reading order. */
export const checkCitations = (
  paragraphs: readonly StoredParagraph[],
  hasVerse: HasVerse,
): readonly Finding[] => {
  const findings: Finding[] = [];
  let near = new Set<string>();
  for (const paragraph of paragraphs) {
    if (paragraph.heading) {
      near = new Set();
      continue;
    }
    for (const chapter of chaptersOf(paragraph)) near.add(chapter);
    findings.push(...checkParagraph(paragraph, hasVerse, near));
  }
  return findings;
};

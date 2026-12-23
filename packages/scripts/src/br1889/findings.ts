import { Option } from 'effect';
import { BOOKS, bookOf, type Printed, printedCitations } from './printed.ts';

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

const NAME_ALONE =
  /(?<![A-Za-z])((?:[1-3]\s)?[A-Z][a-z]+)\.?(?=\s+(?:[1-3]\s)?[A-Z][a-z]+\.?\s?\d)/g;

/** A chapter and verse with a letter in its numbers ("Heb. 9g: 28"), or a
 *  verse with a letter for a digit ("Matt. 5: l8"). */
const GARBLED_NUMBERS =
  /(?<![A-Za-z0-9])(?:(?:[1-3]\s)?[A-Z][a-z]{1,6}\.\s?\d{1,3}[a-z]{1,2}\s?:\s?\d{1,3}|\d{1,3}\s?:\s?[a-z]\d{1,3})/g;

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

export const linksOf = (nodes: readonly StoredNode[], text: string): readonly Link[] => {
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

export const overlaps = (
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
interface Compared {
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
interface Reading {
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

const lettersOf = (text: string): Letters => {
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
const windowIn = (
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
const numbersOf = (window: string): string => {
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

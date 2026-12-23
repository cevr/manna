import { Option } from 'effect';
import { type Bible } from '../bible/quoted.js';
import type { Node } from '../egw/ast.js';
import { nodesToText } from '../egw/ast.js';
import { placeOf, readCitations, readTable } from './citations.js';
import { type LocalBook, type LocalParagraph } from './format.js';

/** The first id of the local range: the library's ids run below 20,000. */
const LOCAL_BOOK_ID_BASE = 900_000_000;

const LOCAL_BOOK_ID_SPAN = 90_000_000;

/** A local book's id, from its code alone (upper-cased), so the same book has
 *  the same id and ref codes in every database it is added to. */
const localBookId = (code: string): number => {
  let hash = 0x811c9dc5;
  for (const char of code.toUpperCase()) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return LOCAL_BOOK_ID_BASE + (hash % LOCAL_BOOK_ID_SPAN);
};

/** One paragraph row as the installer writes it. */
interface LocalParagraphRow {
  readonly ref_code: string;
  readonly refcode_short: string;
  readonly nodes: readonly Node[];
  readonly content_text: string;
  readonly puborder: number;
  readonly element_type: string;
  readonly element_subtype: Option.Option<string>;
  readonly page_number: number;
  readonly paragraph_number: Option.Option<number>;
  readonly is_chapter_heading: number;
  readonly kind: LocalParagraph['kind'];
}

/** What a book becomes in the database: its rows, and what the citation
 *  reader found in them. `ownLinks` counts each paragraph's verses once, as
 *  the citations name them; relink's count of the written rows is held to
 *  it. */
export interface LocalBookPlan {
  readonly bookId: number;
  readonly code: string;
  readonly rows: readonly LocalParagraphRow[];
  readonly citations: number;
  /** The citations whose Roman chapter the link prints in Arabic ("Dan. viii. 14" as
   *  "Daniel 8:14"). */
  readonly converted: number;
  readonly ownLinks: number;
  readonly unread: readonly { readonly refCode: string; readonly printed: string }[];
  /** The relative citations left unlinked because nothing anchors them, each with its
   *  paragraph and the verse an explicit citation before it suggests: not guessed, and not
   *  unread. */
  readonly unlinked: readonly {
    readonly refCode: string;
    readonly printed: string;
    readonly candidate: Option.Option<string>;
  }[];
}

interface Element {
  readonly type: string;
  readonly subtype: Option.Option<string>;
}

const elementOf = (paragraph: LocalParagraph): Element => {
  if (paragraph.kind === 'heading')
    return { type: `h${String(paragraph.level ?? 2)}`, subtype: Option.none() };
  if (paragraph.kind === 'table') return { type: 'table', subtype: Option.some('table1') };
  return { type: 'p', subtype: Option.some('standard-indented') };
};

/** The rows `book` becomes, pure: the same book plans the same rows. */
export const planLocalBook = (book: LocalBook, bible: Bible): LocalBookPlan => {
  const code = book.meta.code;
  const bookId = localBookId(code);
  const perPage = new Map<number, number>();
  const unread: { refCode: string; printed: string }[] = [];
  const unlinked: LocalBookPlan['unlinked'][number][] = [];
  let citations = 0;
  let converted = 0;
  let ownLinks = 0;
  const rows = book.paragraphs.map((paragraph, index): LocalParagraphRow => {
    const puborder = index + 1;
    const refCode = `${String(bookId)}.${String(puborder)}`;
    const element = elementOf(paragraph);
    const heading = paragraph.kind === 'heading';
    let number: Option.Option<number> = Option.none();
    let short = `${code} ${String(paragraph.page)}`;
    if (!heading) {
      const next = (perPage.get(paragraph.page) ?? 0) + 1;
      perPage.set(paragraph.page, next);
      number = Option.some(next);
      short = `${short}.${String(next)}`;
    }
    let reading = readTable(paragraph.text, bible);
    if (paragraph.kind !== 'table') {
      const start = Option.flatMap(Option.fromUndefinedOr(paragraph.place), placeOf);
      const placed = (paragraph.placed ?? []).flatMap((entry) =>
        Option.toArray(
          Option.map(placeOf(entry.place), (at) => ({ printed: entry.printed, place: at })),
        ),
      );
      reading = readCitations(paragraph.text, start, placed, bible);
    }
    const nodes = reading.nodes;
    const read = reading.citations;
    citations += read.length;
    converted += read.filter((citation) => citation.converted).length;
    ownLinks += new Set(
      read.flatMap((citation) => [
        ...citation.verses.map(
          (at) => `${String(citation.book)}.${String(at.chapter)}.${String(at.verse)}`,
        ),
        ...citation.chapters.map((chapter) => `${String(citation.book)}.${String(chapter)}.`),
      ]),
    ).size;
    for (const printed of reading.unread) unread.push({ refCode: short, printed });
    for (const entry of reading.unlinked)
      unlinked.push({ refCode: short, printed: entry.printed, candidate: entry.candidate });
    return {
      ref_code: refCode,
      refcode_short: short,
      nodes,
      content_text: nodesToText(nodes),
      puborder,
      element_type: element.type,
      element_subtype: element.subtype,
      page_number: paragraph.page,
      paragraph_number: number,
      is_chapter_heading: Number(heading),
      kind: paragraph.kind,
    };
  });
  return { bookId, code, rows, citations, converted, ownLinks, unread, unlinked };
};

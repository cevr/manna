/* oxlint-disable effect/noNullish -- a reader of text: a lookup answers undefined where nothing matches, and each is turned to a default on the spot. */
/**
 * The nine books in the corpus, and their chapters cut out of the rows: which edition each is, where
 * a chapter begins and ends, and what stands in for the headings the corpus lost.
 */
import { Option } from 'effect';

import type { IndexedBook, IndexedChapter, RecordBlock } from '../src/content/record.ts';
import { blockOf, type Cite, headingOf, type Paragraph, titled, wordsIn } from './book-text.ts';

/** A chapter whose own heading the corpus lost, known by the heading its text opens under. */
interface Lost {
  readonly printed: number;
  /** The book's own name for the chapter, from its questions; none where the heading is its title. */
  readonly title?: string;
}

export interface CorpusBook extends Omit<IndexedBook, 'chapters'> {
  /** The headings that open a chapter whose own is lost. */
  readonly lost?: Readonly<Record<string, Lost>>;
  /** The parts of the book by the heading each opens under, where it does not number them. */
  readonly parts?: Readonly<Record<string, string>>;
  /** The heading of what stands before the first chapter and belongs to it. */
  readonly opening?: string;
  /** The reference its back matter begins at, where no heading says so. */
  readonly until?: string;
}

const HELD = 'The text is the one the EGW Writings library holds.';

/** The nine books, in the order the course takes them. */
export const CORPUS_BOOKS: ReadonlyArray<CorpusBook> = [
  {
    id: 'sdp',
    corpus: 1236,
    edition: HELD,
    until: 'SDP 267',
    lost: {
      'DANIEL AND HIS FOLLOWERS TESTED': { printed: 1 },
      'THE JUDGMENT SCENE': {
        printed: 8,
        title: 'The Seventh Chapter of Daniel: The Judgment Scene',
      },
      '“The Greeks Seek after Wisdom.” 1 Corinthians 1:22': {
        printed: 14,
        title: 'History of Greece',
      },
    },
  },
  {
    id: 'ssp',
    corpus: 1237,
    edition: HELD,
    lost: {
      ephesus: { printed: 3, title: 'The Message to the Churches' },
      sardis: { printed: 4, title: 'The Message to the Churches, Continued' },
    },
  },
  { id: 'cis', corpus: 1127, edition: HELD, opening: 'The Heavenly Sanctuary' },
  { id: 'pp', corpus: 84, edition: HELD },
  { id: 'pk', corpus: 88, edition: HELD },
  { id: 'da', corpus: 130, edition: HELD },
  { id: 'aa', corpus: 127, edition: HELD },
  { id: 'gc', corpus: 132, edition: 'The text is the edition of 1911.' },
  {
    id: 'dar',
    corpus: 12861,
    edition: 'The text is the edition of 1897.',
    parts: {
      'Response of History to the Prophecy of Daniel': 'Daniel',
      'Response of History to the Revelation': 'The Revelation',
    },
  },
];

const CHAPTER = /^chapter (\d+|[ivxl]+)[\s.—-]+(.+)$/i;
const SECTION = /^Section (\d+)\s*[—-]\s*(.+)$/;
/** What stands in a book beside its chapters: a chapter ends where one of these begins. */
const BESIDE = /^(?:Appendix|General Notes|Introduction|Questions for Study)$/i;

const ROMAN = new Map(Object.entries({ i: 1, v: 5, x: 10, l: 50 }));

/** A chapter's number, printed in figures or in Roman numerals. */
const numberOf = (text: string) => {
  if (/^\d+$/.test(text)) return Number(text);
  const values = [...text.toLowerCase()].map((letter) => ROMAN.get(letter) ?? 0);
  return values.reduce(
    (sum, value, at) => sum + value * ([1, -1][Number(value < (values[at + 1] ?? 0))] ?? 0),
    0,
  );
};

export interface BookChapter {
  readonly head: Omit<IndexedChapter, 'n' | 'first' | 'last'>;
  readonly blocks: ReadonlyArray<RecordBlock>;
}

/** What a heading does: opens a chapter or a part, begins what stands beside the chapters, or stands within one. */
type Opening =
  | { readonly _tag: 'Chapter'; readonly head: BookChapter['head']; readonly keeps: boolean }
  | { readonly _tag: 'Part'; readonly section: string }
  | { readonly _tag: 'Beside' }
  | { readonly _tag: 'Within' };

const openingOf = (book: CorpusBook, level: string, text: string): Opening => {
  const lost = book.lost?.[text];
  if (lost !== undefined) {
    const { printed, title } = lost;
    if (title === undefined)
      return { _tag: 'Chapter', head: { printed, title: titled(text) }, keeps: false };
    return { _tag: 'Chapter', head: { printed, title, supplied: true }, keeps: true };
  }
  const [, chapter, title = ''] = CHAPTER.exec(text) ?? [];
  if (chapter !== undefined && level === 'h3')
    return {
      _tag: 'Chapter',
      head: { printed: numberOf(chapter), title: titled(title) },
      keeps: false,
    };
  const [, number, name = ''] = SECTION.exec(text) ?? [];
  if (number !== undefined) return { _tag: 'Part', section: `Section ${number}, ${name}` };
  const section = book.parts?.[text];
  if (section !== undefined) return { _tag: 'Part', section };
  if (BESIDE.test(text)) return { _tag: 'Beside' };
  return { _tag: 'Within' };
};

/** The chapters of a book out of its rows; what stands before, between and after them is left out. */
export const chaptersOf = (
  book: CorpusBook,
  rows: ReadonlyArray<Paragraph>,
  citeIn: (paragraph: Paragraph) => Cite,
): ReadonlyArray<BookChapter> => {
  const chapters: Array<{ head: BookChapter['head']; blocks: Array<RecordBlock> }> = [];
  let page = 0;
  let section: string | undefined;
  /** What the rows now go to: a chapter, what opens a part before its first chapter, or nothing. */
  let into: { readonly blocks: Array<RecordBlock>; readonly isChapter: boolean } | undefined;
  const open = ({ head, keeps }: Extract<Opening, { _tag: 'Chapter' }>, heading: RecordBlock) => {
    const before = [into].flatMap((each) => {
      if (each === undefined || each.isChapter) return [];
      return each.blocks;
    });
    const blocks = [...before, ...[heading].filter(() => keeps)];
    into = { blocks, isChapter: true };
    chapters.push({ head: { ...head, ...[{ section }].find(isNamed) }, blocks });
  };
  for (const row of rows) {
    if (book.until !== undefined && Option.contains(row.refcode_short, book.until)) break;
    const level = headingOf(row);
    if (level === undefined) {
      if (into === undefined) continue;
      const read = blockOf(row, { cite: citeIn(row), page });
      page = read.page;
      into.blocks.push(read.block);
      continue;
    }
    const text = wordsIn(row.nodes);
    const heading: RecordBlock = { _tag: 'Heading', text: titled(text) };
    const opening = openingOf(book, level, text);
    if (opening._tag === 'Chapter') open(opening, heading);
    else if (opening._tag === 'Beside') into = undefined;
    else if (opening._tag === 'Part') {
      ({ section } = opening);
      into = { blocks: [], isChapter: false };
    } else if (text === book.opening && into === undefined)
      into = { blocks: [heading], isChapter: false };
    else into?.blocks.push(heading);
  }
  return chapters;
};

const isNamed = (part: { readonly section: string | undefined }): part is { section: string } =>
  part.section !== undefined;

/** Every printed place in some blocks, as the index holds one: `15.1`. */
export const placesIn = (blocks: ReadonlyArray<RecordBlock>) =>
  blocks.flatMap((block) => {
    if (block._tag === 'Heading' || block.ref === '') return [];
    return [block.ref.slice(block.ref.indexOf(' ') + 1)];
  });

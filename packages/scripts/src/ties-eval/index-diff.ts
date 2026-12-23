import { keyVerse } from '@manna/core/find';
import { pioneerLine } from '@manna/core/pioneer-line';
import type { Database } from 'bun:sqlite';

interface IndexedPara {
  readonly id: number;
  readonly book: number;
  readonly ref: string;
  readonly text: string;
}

interface Indexed {
  readonly codes: ReadonlyMap<number, string>;
  readonly paras: ReadonlyMap<string, IndexedPara>;
  readonly pairs: ReadonlyMap<string, IndexedPara>;
}

/** One book's differences between two pioneer indexes; a pair is a paragraph and a verse it cites. */
interface BookDiff {
  readonly book: number;
  readonly code: string;
  readonly paragraphsAdded: number;
  readonly paragraphsRemoved: number;
  readonly textsChanged: number;
  readonly pairsAdded: number;
  readonly pairsRemoved: number;
}

const localIds = (): ReadonlySet<number> =>
  new Set(
    pioneerLine()
      .books.filter((book) => book.local)
      .map((book) => book.id),
  );

/** An index's paragraphs and pairs, each under a name that means the same paragraph in both
 *  indexes: its corpus row id, or, in a local book (whose rows get new ids when it is added again),
 *  its ref code and its place among the paragraphs of that ref. */
const indexed = (db: Database, local: ReadonlySet<number>): Indexed => {
  const books = db
    .query<{ readonly id: number; readonly code: string }, []>('SELECT id, code FROM books')
    .all();
  const rows = db.query<IndexedPara, []>('SELECT id, book, ref, text FROM paras ORDER BY id').all();
  const seen = new Map<string, number>();
  const nameOf = new Map<number, string>();
  for (const row of rows) {
    const ref = `${row.book} ${row.ref}`;
    const nth = seen.get(ref) ?? 0;
    seen.set(ref, nth + 1);
    nameOf.set(row.id, [`${row.id}`, `${ref} #${nth}`][Number(local.has(row.book))] ?? '');
  }
  const paras = new Map(rows.map((row) => [nameOf.get(row.id) ?? '', row]));
  const cited = db
    .query<{ readonly para: number; readonly verse: number }, []>('SELECT para, verse FROM refs')
    .all();
  const pairs = new Map(
    cited.flatMap(({ para, verse }) => {
      const name = nameOf.get(para) ?? '';
      const row = paras.get(name);
      if (!row) return [];
      return [[`${name} ${keyVerse(verse).join('.')}`, row] as const];
    }),
  );
  return { codes: new Map(books.map((book) => [book.id, book.code])), paras, pairs };
};

const missingFrom = (
  other: ReadonlyMap<string, IndexedPara>,
  from: ReadonlyMap<string, IndexedPara>,
): readonly IndexedPara[] => [...from].filter(([name]) => !other.has(name)).map(([, para]) => para);

/** What differs between two pioneer indexes, by book, only the books that differ, by id. */
export const indexDiff = (
  old: Database,
  next: Database,
  local: ReadonlySet<number> = localIds(),
): readonly BookDiff[] => {
  const was = indexed(old, local);
  const is = indexed(next, local);
  const changed = [...is.paras].flatMap(([name, para]) => {
    const before = was.paras.get(name);
    if (!before || before.text === para.text) return [];
    return [para];
  });
  const kinds = {
    paragraphsAdded: missingFrom(was.paras, is.paras),
    paragraphsRemoved: missingFrom(is.paras, was.paras),
    textsChanged: changed,
    pairsAdded: missingFrom(was.pairs, is.pairs),
    pairsRemoved: missingFrom(is.pairs, was.pairs),
  };
  const books = new Set(Object.values(kinds).flatMap((paras) => paras.map((para) => para.book)));
  const countOf = (kind: keyof typeof kinds, book: number) =>
    kinds[kind].filter((para) => para.book === book).length;
  return [...books]
    .toSorted((a, b) => a - b)
    .map((book) => ({
      book,
      code: is.codes.get(book) ?? was.codes.get(book) ?? '',
      paragraphsAdded: countOf('paragraphsAdded', book),
      paragraphsRemoved: countOf('paragraphsRemoved', book),
      textsChanged: countOf('textsChanged', book),
      pairsAdded: countOf('pairsAdded', book),
      pairsRemoved: countOf('pairsRemoved', book),
    }));
};

const diffLine = (name: string, diff: Omit<BookDiff, 'book' | 'code'>): string =>
  `  ${name}: paragraphs +${diff.paragraphsAdded} -${diff.paragraphsRemoved}, texts changed ${diff.textsChanged}, pairs +${diff.pairsAdded} -${diff.pairsRemoved}`;

/** The differences as lines: the total, then each book that differs. */
export const diffLines = (diffs: readonly BookDiff[]): readonly string[] => {
  if (diffs.length === 0) return ['no difference: the same paragraphs, texts and pairs'];
  const sum = (kind: Exclude<keyof BookDiff, 'book' | 'code'>) =>
    diffs.reduce((total, diff) => total + diff[kind], 0);
  return [
    `${diffs.length} books differ:`,
    diffLine('all', {
      paragraphsAdded: sum('paragraphsAdded'),
      paragraphsRemoved: sum('paragraphsRemoved'),
      textsChanged: sum('textsChanged'),
      pairsAdded: sum('pairsAdded'),
      pairsRemoved: sum('pairsRemoved'),
    }),
    ...diffs.map((diff) => diffLine(`${diff.book} ${diff.code}`, diff)),
  ];
};

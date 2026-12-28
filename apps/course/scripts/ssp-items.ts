/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
/** A row of the corpus's paragraphs table, as the extraction reads it. */
export interface CorpusRow {
  readonly ref: string;
  readonly kind: string;
  readonly text: string;
  readonly page: number;
}

/** One numbered item of the Questions for Study, as the committed file holds it. */
export interface SspItem {
  readonly chapter: string;
  readonly title: string;
  readonly section?: string;
  readonly n: number;
  readonly text: string;
  readonly refcode: string;
  readonly page: number;
}

const CHAPTER = /^CHAPTER ([IVXL]+)\. (.+)$/;
const SECTION = /^([a-z]+)\.$/;

interface Reading {
  readonly items: ReadonlyArray<SspItem>;
  readonly chapter: string;
  readonly title: string;
  readonly section: string;
}

/** The row's text with the page numbers the corpus runs into it taken out: only the next page's can stand there. */
const withoutPage = (row: CorpusRow) =>
  row.text.replace(new RegExp(` ${String(row.page + 1)} (?=(?:\\d+\\.? )?[A-Z])`, 'g'), ' ');

const lastOf = (reading: Reading) =>
  reading.items.findLast((item) => item.chapter === reading.chapter);

/** `text` cut where the next expected item number opens a sentence, or laid after the last item where none does. */
const take = (reading: Reading, row: CorpusRow, text: string): Reading => {
  const last = lastOf(reading);
  const n = (last?.n ?? 0) + 1;
  const mark = new RegExp(`(?:^|(?<=[.?!”"] ))${String(n)}\\.? (?=[A-Z“])`).exec(text);
  const before = text.slice(0, mark?.index ?? text.length).trim();
  const kept = reading.items.map((item) => {
    if (item !== last || before === '') return item;
    return { ...item, text: `${item.text} ${before}` };
  });
  if (mark === null) return { ...reading, items: kept };
  const opened: SspItem = {
    chapter: reading.chapter,
    title: reading.title,
    ...(reading.section !== '' && { section: reading.section }),
    n,
    text: '',
    refcode: row.ref,
    page: row.page,
  };
  const rest = text.slice(mark.index + mark[0].length);
  const next = new RegExp(`(?<=[.?!”"] )${String(n + 1)}\\.? (?=[A-Z“])`).exec(rest);
  const own = rest.slice(0, next?.index ?? rest.length).trim();
  const taken = { ...reading, items: [...kept, { ...opened, text: own }] };
  if (next === null) return taken;
  return take(taken, row, rest.slice(next.index));
};

/** The reading with one more row of the corpus taken in. */
const readRow = (reading: Reading, row: CorpusRow): Reading => {
  const text = row.text.trim();
  const chapter = CHAPTER.exec(text);
  if (row.kind === 'h4' && chapter !== null)
    return { ...reading, chapter: chapter[1] ?? '', title: chapter[2] ?? '', section: '' };
  if (reading.chapter === '') return reading;
  const section = SECTION.exec(text);
  if (section !== null) return { ...reading, section: section[1] ?? '' };
  return take(reading, row, withoutPage(row).trim());
};

/** The numbered items of the Questions for Study, in the book's order, from the corpus's rows of its pages. */
export const questionsOf = (rows: ReadonlyArray<CorpusRow>): ReadonlyArray<SspItem> => {
  let reading: Reading = { items: [], chapter: '', title: '', section: '' };
  for (const row of rows) reading = readRow(reading, row);
  return reading.items;
};

import { Option } from 'effect';

export const BOOKS: readonly (readonly [string, ...string[]])[] = [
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

import { Option } from 'effect';

/** The Roman stratum's oracle reads "Dan. viii. 13" apart from the local-book reader, with
 *  its own book list and Roman parser. Each book's printed names, lower case without the full stop: the full name and the
 *  abbreviations the Present Truth prints. */
const NAMES: readonly (readonly [number, readonly string[]])[] = [
  [1, ['genesis', 'gen']],
  [2, ['exodus', 'ex', 'exod']],
  [3, ['leviticus', 'lev']],
  [4, ['numbers', 'num']],
  [5, ['deuteronomy', 'deut']],
  [6, ['joshua', 'josh']],
  [7, ['judges', 'judg']],
  [8, ['ruth']],
  [9, ['1 samuel', '1 sam']],
  [10, ['2 samuel', '2 sam']],
  [11, ['1 kings', '1 kgs']],
  [12, ['2 kings', '2 kgs']],
  [13, ['1 chronicles', '1 chron', '1 chr']],
  [14, ['2 chronicles', '2 chron', '2 chr']],
  [15, ['ezra']],
  [16, ['nehemiah', 'neh']],
  [17, ['esther', 'esth']],
  [18, ['job']],
  [19, ['psalms', 'psalm', 'ps', 'psa']],
  [20, ['proverbs', 'prov']],
  [21, ['ecclesiastes', 'eccl', 'eccles']],
  [22, ['song of solomon', 'cant', 'canticles']],
  [23, ['isaiah', 'isa']],
  [24, ['jeremiah', 'jer']],
  [25, ['lamentations', 'lam']],
  [26, ['ezekiel', 'ezek', 'eze']],
  [27, ['daniel', 'dan']],
  [28, ['hosea', 'hos']],
  [29, ['joel']],
  [30, ['amos']],
  [31, ['obadiah', 'obad']],
  [32, ['jonah']],
  [33, ['micah', 'mic']],
  [34, ['nahum', 'nah']],
  [35, ['habakkuk', 'hab']],
  [36, ['zephaniah', 'zeph']],
  [37, ['haggai', 'hag']],
  [38, ['zechariah', 'zech']],
  [39, ['malachi', 'mal']],
  [40, ['matthew', 'matt']],
  [41, ['mark']],
  [42, ['luke']],
  [43, ['john']],
  [44, ['acts']],
  [45, ['romans', 'rom']],
  [46, ['1 corinthians', '1 cor']],
  [47, ['2 corinthians', '2 cor']],
  [48, ['galatians', 'gal']],
  [49, ['ephesians', 'eph']],
  [50, ['philippians', 'phil']],
  [51, ['colossians', 'col']],
  [52, ['1 thessalonians', '1 thess', '1 thes']],
  [53, ['2 thessalonians', '2 thess', '2 thes']],
  [54, ['1 timothy', '1 tim']],
  [55, ['2 timothy', '2 tim']],
  [56, ['titus', 'tit']],
  [57, ['philemon', 'philem']],
  [58, ['hebrews', 'heb']],
  [59, ['james', 'jas']],
  [60, ['1 peter', '1 pet']],
  [61, ['2 peter', '2 pet']],
  [62, ['1 john']],
  [63, ['2 john']],
  [64, ['3 john']],
  [65, ['jude']],
  [66, ['revelation', 'rev']],
];

const BOOKS: ReadonlyMap<string, number> = new Map(
  NAMES.flatMap(([book, names]) => names.map((name) => [name, book] as const)),
);

const ROMAN_DIGITS: ReadonlyMap<string, number> = new Map([
  ['i', 1],
  ['v', 5],
  ['x', 10],
  ['l', 50],
  ['c', 100],
]);

/** A lower-case Roman numeral's value, 0 when it is not one written the usual way. */
export const romanValue = (printed: string): number => {
  const digits = [...printed].map((char) => ROMAN_DIGITS.get(char) ?? 0);
  if (digits.includes(0)) return 0;
  let total = 0;
  digits.forEach((digit, index) => {
    if (digit < (digits[index + 1] ?? 0)) total -= digit;
    else total += digit;
  });
  return total;
};

/** One verse the oracle reads: the span from the book's name to the verse number. */
export interface OracleLink {
  readonly start: number;
  readonly end: number;
  readonly printed: string;
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

const ORACLE =
  /(?<![A-Za-z\d])(?:([123]|III|II|I)\.?\s+)?([A-Z][a-z]+(?: of [A-Z][a-z]+)?)\.?\s+([ivxlc]+)\.\s*(\d{1,3})(?!\d)/gu;

const ORDINALS: ReadonlyMap<string, string> = new Map([
  ['I', '1'],
  ['II', '2'],
  ['III', '3'],
  ['1', '1'],
  ['2', '2'],
  ['3', '3'],
]);

/** Every "Book roman. verse" the oracle sees, its verse unchecked against the KJV. */
export const oracleLinks = (text: string): readonly OracleLink[] =>
  [...text.matchAll(ORACLE)].flatMap((match) => {
    const ordinal = ORDINALS.get(match[1] ?? '') ?? '';
    const chapter = romanValue(match[3] ?? '');
    return Option.toArray(
      Option.fromUndefinedOr(BOOKS.get(`${ordinal} ${(match[2] ?? '').toLowerCase()}`.trim())),
    )
      .filter(() => chapter > 0)
      .map((book) => ({
        start: match.index,
        end: match.index + match[0].length,
        printed: match[0],
        book,
        chapter,
        verse: Number(match[4]),
      }));
  });

/** Why a Roman-looking chapter and verse lies outside every oracle link. */
export type TokenClass = 'list' | 'chapter-word' | 'not-a-book' | 'other';

/** A Roman chapter and Arabic verse ("ix. 24") no oracle link covers, and its class: after
 *  a comma or semicolon, after "chap.", after a word that is no book of the Bible, or else. */
export const blindTokens = (
  text: string,
): readonly { readonly start: number; readonly printed: string; readonly class: TokenClass }[] => {
  const links = oracleLinks(text);
  return [...text.matchAll(/(?<![A-Za-z])[ivxlc]+\.\s*\d{1,3}(?!\d)/gu)].flatMap((match) => {
    const start = match.index;
    if (links.some((link) => link.start <= start && start < link.end)) return [];
    const before = text.slice(Math.max(0, start - 16), start);
    let tokenClass: TokenClass = 'other';
    if (/[;,]\s*(?:and\s+)?$/u.test(before)) tokenClass = 'list';
    else if (/chap(?:ter)?\.?\s*$/iu.test(before)) tokenClass = 'chapter-word';
    else if (/[A-Z][a-z]+\.?\s+$/u.test(before)) tokenClass = 'not-a-book';
    return [{ start, printed: match[0], class: tokenClass }];
  });
};

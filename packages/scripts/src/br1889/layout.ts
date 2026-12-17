/**
 * The printed page each scanned page is, read from the OCR's running heads
 * and plate numbers, and the book's pages in order with each page's text
 * taken from the copy that has it.
 *
 * A running head prints the page number first or last ("12 BIBLE READINGS.",
 * "THE SURE WORD OF PROPHECY. 15"); a plate or a reading's first page prints
 * it in brackets at the foot ("[14]"). OCR misreads some, so the numbers kept
 * are the longest run that rises with the scan's pages (`anchors`), and a
 * page between two kept ones whose gap matches is numbered by counting. A
 * page no rule places, or places wrongly, is named in `PAGE_FIXES`.
 */

import { Option } from 'effect';
import type { At } from './indent.ts';
import type { Turn } from './turns.ts';

/** One scanned page: which copy, its place in that copy's PDF, its OCR. */
export interface ScanPage {
  readonly copy: 'A' | 'B';
  readonly pdfPage: number;
  readonly text: string;
}

/** A printed page and the scanned page whose text stands for it. */
export interface BookPage {
  readonly page: number;
  readonly copy: 'A' | 'B';
  readonly pdfPage: number;
  readonly lines: readonly string[];
  /** How the page meets its turn, read from its TSV lines. */
  readonly turn?: Turn;
  /** Where each line sits on the page, by its index, as its TSV places it. */
  readonly at?: ReadonlyMap<number, At>;
  /** The page's continuation indent, where its TSV lines tell. */
  readonly continuation?: number;
}

const LAST_PAGE = 600;

const nonEmpty = (text: string): readonly string[] =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

/** The page numbers a scanned page prints, as OCR reads them. */
export const printedNumbers = (text: string): readonly number[] => {
  const lines = nonEmpty(text);
  const head = lines[0] ?? '';
  const found = new Set<number>();
  for (const pattern of [/^(\d{1,3})\b/, /\b(\d{1,3})\s*$/]) {
    const match = head.match(pattern);
    if (match) found.add(Number(match[1]));
  }
  for (const line of [...lines.slice(0, 1), ...lines.slice(-3)]) {
    for (const match of line.matchAll(/\[(\d{1,3})/g)) found.add(Number(match[1]));
  }
  return [...found].filter((page) => page >= 1 && page <= LAST_PAGE);
};

/** Each scanned page's printed number where the run of rising numbers
 *  places it: the longest chain of (scan page, printed number) both rising,
 *  a step's printed gap at most six past its scan gap (a lost leaf or two)
 *  and at most forty short of it (inserted plates and charts). */
export const anchors = (scans: readonly ScanPage[]): ReadonlyMap<number, number> => {
  const nodes = scans.flatMap((scan) =>
    printedNumbers(scan.text).map((page) => ({ pdfPage: scan.pdfPage, page })),
  );
  const best = nodes.map(() => 1);
  const previous = nodes.map(() => -1);
  nodes.forEach((node, at) => {
    for (let before = Math.max(0, at - 400); before < at; before += 1) {
      const earlier = nodes[before];
      if (!earlier) continue;
      const scanGap = node.pdfPage - earlier.pdfPage;
      const pageGap = node.page - earlier.page;
      const fits = scanGap > 0 && pageGap > 0 && pageGap - scanGap <= 6 && scanGap - pageGap <= 40;
      if (fits && (best[before] ?? 0) + 1 > (best[at] ?? 0)) {
        best[at] = (best[before] ?? 0) + 1;
        previous[at] = before;
      }
    }
  });
  const placed = new Map<number, number>();
  let at = best.indexOf(Math.max(...best));
  while (at >= 0) {
    const node = nodes[at];
    if (node) placed.set(node.pdfPage, node.page);
    at = previous[at] ?? -1;
  }
  return placed;
};

/** Every scanned page numbered: its anchor, else counted from the anchors
 *  around it when their gaps agree, else none. */
export const numberPages = (
  scans: readonly ScanPage[],
  fixes: ReadonlyMap<number, number>,
): ReadonlyMap<number, number> => {
  const placed = new Map(anchors(scans));
  for (const [pdfPage, page] of fixes) placed.set(pdfPage, page);
  const known = [...placed.keys()].toSorted((left, right) => left - right);
  const numbered = new Map(placed);
  known.forEach((pdfPage, index) => {
    const next = known[index + 1];
    if (!next) return;
    const from = placed.get(pdfPage) ?? 0;
    const to = placed.get(next) ?? 0;
    if (to - from !== next - pdfPage) return;
    for (let between = pdfPage + 1; between < next; between += 1)
      numbered.set(between, from + between - pdfPage);
  });
  return numbered;
};

const letters = (lines: readonly string[]): number =>
  lines.join(' ').replace(/[^A-Za-z]/g, '').length;

/** The page's number in brackets at the end of one of its last lines, OCR
 *  having run it into the text, misread its opening bracket ("(75]",
 *  "£117]", "{138}", "- 343]") or read a speck after it, and the printer's
 *  signature number some pages print beside it ("free. [165]", "Rev. 17:6.:
 *  [107] o", "cent. 20 [305]"). */
const FOLIO_AT_END =
  /(?:\s+\d{1,2})?\s*:?\s*(?:\[\s*\d{1,3}\s*[\]}|1l]|(?:[({£]|-\s)\s*\d{1,3}\s*[\]}])\s*(?:[A-Za-z]{1,2})?[^A-Za-z0-9]{0,3}$/;

/** The even page's running head, the book's title, with its number or
 *  without it where OCR read the number as a line of its own ("30" /
 *  "BIBLE READINGS.") or lost it. */
const BOOK_HEAD = /^(?:\d{1,3}°?\s+)?B[IA]BLE\s+READINGS\.?(?:\s+\d{1,3}°?)?$/;

/** A running head or a foot number: the lines a page's text drops. */
const isFurniture = (line: string, index: number, count: number): boolean => {
  if (/^\[?\s*\d{1,3}\s*[\]}|1l]?\s*$/.test(line)) return true;
  if (index === 0 && BOOK_HEAD.test(line)) return true;
  if (index === 0 && /^\d{1,3}\s+\S/.test(line) && line === line.toUpperCase()) return true;
  if (
    index === 0 &&
    /\S\s+\d{1,3}[^A-Za-z0-9]{0,4}$/.test(line) &&
    line.replace(/[^A-Za-z]/g, '') === line.replace(/[^A-Za-z]/g, '').toUpperCase()
  )
    return true;
  if (
    index === count - 1 &&
    /\[\s*\d{1,3}\s*[\]}|1l]?\s*$/.test(line) &&
    line.replace(/\[\s*\d{1,3}\s*[\]}|1l]?\s*$/, '').replace(/[^A-Za-z]/g, '').length <= 2
  )
    return true;
  return index === count - 1 && /^\[\s*\d{1,3}/.test(line);
};

/** A page's text lines with its running head and foot number dropped, blank
 *  lines kept as paragraph breaks; question numbers OCR read apart from their
 *  questions in a column of their own right under the head ("14.", "16.")
 *  go with it, the questions printing their own. */
export const bodyLines = (text: string): readonly string[] => {
  const lines = text.split('\n').map((line) => line.trim());
  const content = lines
    .map((line, index) => ({ line, index }))
    .filter((entry) => entry.line.length > 0)
    .map((entry) => entry.index);
  const first = content[0] ?? -1;
  const second = content[1] ?? -1;
  const last = content.at(-1) ?? -1;
  const numberFirst = /^\d{1,3}$/.test(lines[first] ?? '');
  const headAt = [first, second].findLastIndex(
    (index, at) =>
      index >= 0 &&
      ((at === 0 && isFurniture(lines[index] ?? '', 0, 2)) ||
        (at === 1 && numberFirst && BOOK_HEAD.test(lines[index] ?? ''))),
  );
  const headLine = [first, second][headAt] ?? -1;
  const strays = new Set<number>();
  for (const index of content.filter((at) => headAt >= 0 && at > headLine)) {
    if (!/^\d{1,3}\.$/.test(lines[index] ?? '')) break;
    strays.add(index);
  }
  const kept = lines.filter((line, index) => {
    if (strays.has(index)) return false;
    if (index === first) return !isFurniture(line, 0, 2);
    if (index === second && numberFirst && BOOK_HEAD.test(line)) return false;
    if (index === last) return !isFurniture(line, 1, 2);
    return true;
  });
  const foot = kept
    .map((line, index) => ({ line, index }))
    .filter((entry) => entry.line.length > 0)
    .slice(-3)
    .map((entry) => entry.index);
  const folio = foot.findIndex((index) => FOLIO_AT_END.test(kept[index] ?? ''));
  if (folio < 0) return kept;
  const at = foot[folio] ?? kept.length;
  return kept.flatMap((line, index) => {
    if (index < at || line.length === 0) return [line];
    const text = line.replace(FOLIO_AT_END, '').trimEnd();
    if (text.replace(/[^A-Za-z]/g, '').length <= 2) return [];
    if (index === at) return [text];
    return [line];
  });
};

/** Where a printed page's text comes from: a copy and its scanned page, or
 *  none when neither copy places it. `art` marks a page with too few
 *  letters to be text: a plate, a chart, a blank. */
export interface PageSource {
  readonly page: number;
  readonly copy: 'A' | 'B' | 'none';
  readonly pdfPage: number;
  readonly art: boolean;
}

/** The book's pages in order, each from copy A when A has it with text,
 *  else from B; a page with under `minLetters` letters (a plate, a blank) is
 *  left out of `pages`. `sources` names every page in the range. */
export const bookPages = (
  copies: { readonly A: readonly ScanPage[]; readonly B: readonly ScanPage[] },
  fixes: { readonly A: ReadonlyMap<number, number>; readonly B: ReadonlyMap<number, number> },
  range: { readonly first: number; readonly last: number; readonly minLetters: number },
) => {
  const byPage = (scans: readonly ScanPage[], numbers: ReadonlyMap<number, number>) => {
    const text = new Map<number, ScanPage>();
    const art = new Map<number, ScanPage>();
    for (const scan of scans) {
      const page = numbers.get(scan.pdfPage);
      if (!page || text.has(page)) continue;
      if (letters(bodyLines(scan.text)) < range.minLetters) {
        if (!art.has(page)) art.set(page, scan);
        continue;
      }
      text.set(page, scan);
    }
    return { text, art };
  };
  const fromA = byPage(copies.A, numberPages(copies.A, fixes.A));
  const fromB = byPage(copies.B, numberPages(copies.B, fixes.B));
  const pages: BookPage[] = [];
  const sources: PageSource[] = [];
  for (let page = range.first; page <= range.last; page += 1) {
    const scan = Option.firstSomeOf([
      Option.fromUndefinedOr(fromA.text.get(page)),
      Option.fromUndefinedOr(fromB.text.get(page)),
    ]);
    if (Option.isSome(scan)) {
      pages.push({
        page,
        copy: scan.value.copy,
        pdfPage: scan.value.pdfPage,
        lines: bodyLines(scan.value.text),
      });
      sources.push({ page, copy: scan.value.copy, pdfPage: scan.value.pdfPage, art: false });
      continue;
    }
    const art = Option.firstSomeOf([
      Option.fromUndefinedOr(fromA.art.get(page)),
      Option.fromUndefinedOr(fromB.art.get(page)),
    ]);
    sources.push(
      Option.match(art, {
        onNone: () => ({ page, copy: 'none' as const, pdfPage: 0, art: false }),
        onSome: (found) => ({ page, copy: found.copy, pdfPage: found.pdfPage, art: true }),
      }),
    );
  }
  return { pages, sources };
};

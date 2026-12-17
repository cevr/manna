/** A line of a page as tesseract's TSV places it: its text, left edge,
 *  lead and top. */
export interface PlacedLine {
  readonly text: string;
  readonly left: number;
  readonly top: number;
  /** The left edge of its first word that is not a speck. */
  readonly lead?: number;
  /** Its right edge and its bottom. */
  readonly right?: number;
  readonly bottom?: number;
}

/** How far, in the scan's pixels, a page's first line stands from its
 *  second before the page sets it off as a paragraph's first line. */
const SET_OFF = 8;

/** A text's letters, lower-cased. */
export const lettersLow = (text: string): string => text.replace(/[^A-Za-z]/g, '').toLowerCase();

/** A page's body lines from the top: no running head, page number or line
 *  of capitals, none under eight letters. */
export const bodyOf = (lines: readonly PlacedLine[]): readonly PlacedLine[] =>
  lines
    .toSorted((left, right) => left.top - right.top)
    .filter((line) => {
      const letters = line.text.replace(/[^A-Za-z]/g, '');
      return (
        letters.length >= 8 &&
        !/B[IA]BLE\s+READINGS/.test(line.text) &&
        line.text.replace(/[^A-Z]/g, '').length <= 0.7 * letters.length
      );
    });

/** How a page meets its turn: its first line set off (a new paragraph),
 *  flush (the paragraph before runs on), or unread (its lines do not
 *  tell). */
export type Turn = 'set off' | 'flush' | 'unread';

/** How a page sets its first body line against its second: set off
 *  (hanging out or indented: a paragraph's first line) or flush; unread
 *  when the page has under two body lines or its first is not `text`, the
 *  line the transcription opens the page with, matched by its first ten
 *  letters. */
export const turnOf = (lines: readonly PlacedLine[], text: string): Turn => {
  const [first, second] = bodyOf(lines);
  const key = lettersLow(text).slice(0, 10);
  if (!first || !second || key.length < 10 || !lettersLow(first.text).startsWith(key))
    return 'unread';
  if (standsOff(first, second)) return 'set off';
  return 'flush';
};

/** Whether a page's first body line stands off its second. */
export const standsOff = (first: PlacedLine, second: PlacedLine): boolean =>
  Math.abs(first.left - second.left) > SET_OFF;

/** A reading's first page's lines with a numbered question in the place
 *  the page prints it: tesseract's text reads the column beside a drop
 *  capital apart from the rest, so the question set under it can come
 *  after the answer below it. A line opening with a question number moves
 *  up, with the lines after it the page prints above the first line it
 *  passes, past the lines just before it (blank lines aside) whose TSV
 *  tops lie below its own
 *  (each line matched by its letters past the first, the capital's); every
 *  other line keeps tesseract's order. */
export const inPrintOrder = (
  lines: readonly string[],
  placed: readonly PlacedLine[],
): readonly string[] => {
  const out = lines.map((text) => ({ text, top: topIn(placed, text) }));
  for (let index = 1; index < out.length; index += 1) {
    const to = movedTo(out, index);
    const passed = out[to]?.top ?? Number.NaN;
    let end = index + 1;
    while (end < out.length && (out[end]?.top ?? Number.NaN) < passed) end += 1;
    if (to < index) out.splice(to, 0, ...out.splice(index, end - index));
  }
  if (out.every((line, index) => line.text === lines[index])) return lines;
  return out.map((line) => line.text);
};

/** A line's TSV top, matched by its letters past the first; none when the
 *  page holds them in no line or in more than one. */
const topIn = (placed: readonly PlacedLine[], line: string): number => {
  const key = lettersLow(line).slice(1, 13);
  const hits = placed.filter((entry) => key.length === 12 && lettersLow(entry.text).includes(key));
  if (hits.length !== 1) return Number.NaN;
  return hits[0]?.top ?? Number.NaN;
};

/** Where a question line moves to: before the lines just above it (blank
 *  lines aside) the page prints below it; its own place for any other. */
const movedTo = (out: readonly { text: string; top: number }[], index: number): number => {
  const top = out[index]?.top ?? Number.NaN;
  if (Number.isNaN(top) || !/^\s*\d{1,3}\s*[.,:]\s/.test(out[index]?.text ?? '')) return index;
  const blank = (at: number) => (out[at]?.text.trim() ?? '') === '';
  let to = index;
  while (to > 0 && (blank(to - 1) || (out[to - 1]?.top ?? Number.NaN) > top + 10)) to -= 1;
  while (to < index && blank(to)) to += 1;
  return to;
};

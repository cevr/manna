/** A line of a page as tesseract's TSV places it: its text, left edge and
 *  top. */
export interface PlacedLine {
  readonly text: string;
  readonly left: number;
  readonly top: number;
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

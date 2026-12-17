/**
 * A crop of a page image around a citation, for a person to look at: the
 * page's words and their boxes from tesseract's TSV output, the line whose
 * letters hold the citation's, and the band of four lines around it (the line before, the one after it, for a citation that breaks) cut out
 * with `sips` (macOS).
 */

import { Effect, FileSystem, Option } from 'effect';

import type { PageSource } from './layout.ts';
import { SPECK } from './indent.ts';
import { pageFile, run } from './sources.ts';

interface Word {
  readonly line: string;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  readonly text: string;
}

const lettersOf = (text: string): string => text.toLowerCase().replace(/[^a-z0-9]/g, '');

/** The lines of a TSV page: each line's words joined, its left edge, the
 *  left edge of its first word of text (its lead), top and bottom. */
export const linesOfTsv = (tsv: string) => {
  const words: Word[] = tsv
    .split('\n')
    .slice(1)
    .map((row) => row.split('\t'))
    .filter((cells) => cells[0] === '5' && (cells[11] ?? '').trim().length > 0)
    .map((cells) => ({
      line: `${cells[2] ?? ''}.${cells[3] ?? ''}.${cells[4] ?? ''}`,
      left: Number(cells[6]),
      top: Number(cells[7]),
      width: Number(cells[8]),
      height: Number(cells[9]),
      text: cells[11] ?? '',
    }));
  const groups = new Map<string, Word[]>();
  for (const word of words) groups.set(word.line, [...(groups.get(word.line) ?? []), word]);
  return [...groups.values()].map((group) => {
    const left = Math.min(...group.map((word) => word.left));
    const top = Math.min(...group.map((word) => word.top));
    return {
      text: group.map((word) => ` ${word.text}`).join(''),
      left,
      lead: leadOf(group.toSorted((one, other) => one.left - other.left)),
      top,
      bottom: Math.max(...group.map((word) => word.top + word.height)),
      right: Math.max(...group.map((word) => word.left + word.width)),
    };
  });
};

/** Where a line's ink of words starts: its first word that is no speck,
 *  no ornament (a token of one or two characters standing apart from the next word by a
 *  gap no justified line holds) and no mark in the margin (a token holding no letter, a
 *  dot's width, or a quote's width standing twice a word space apart; an
 *  ellipsis's dots stay, which open the line). */
const leadOf = (sorted: readonly Word[]): number => {
  const opening = sorted.findIndex((word, index) => {
    const next = sorted[index + 1];
    if (SPECK.test(word.text) && !(/^\*+$/u.test(word.text) && word.width >= QUOTE_WIDTH))
      return false;
    if (!next) return true;
    const gap = next.left - (word.left + word.width);
    if (
      !/\p{L}/u.test(word.text) &&
      !/^\.+$/u.test(word.text) &&
      (word.width <= MARK_WIDTH || (word.width <= 13 && gap > 40))
    )
      return false;
    return !(word.text.length <= 2 && gap > ORNAMENT_GAP);
  });
  return (sorted[opening] ?? sorted[0])?.left ?? 0;
};

/** The narrowest a quotation mark OCR read as specks stands ("**" for
 *  “), in the scan's pixels; a speck is narrower. */
const QUOTE_WIDTH = 15;

/** The widest a mark in the margin stands, in the scan's pixels: a dot or
 *  a speck, narrower than any letter or figure. */
const MARK_WIDTH = 6;

/** The widest gap, in the scan's pixels, between two words of one line;
 *  a wider one sets an ornament apart from the text. */
const ORNAMENT_GAP = 60;

/** The PNG of the band around the first of `needles` found on printed page `page` (or the page
 *  after), written under `out`; its path. */
export const cropOf = Effect.fn('br1889.crop')(function* (
  cache: string,
  sources: readonly PageSource[],
  page: number,
  needles: readonly string[],
  out: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const keys = needles.map(lettersOf).filter((key) => key.length >= 3);
  const key = keys[0] ?? '';
  yield* fs.makeDirectory(out, { recursive: true }).pipe(Effect.orDie);
  for (const at of [page, page + 1]) {
    const source = sources.find((entry) => entry.page === at && entry.copy !== 'none');
    if (!source || source.copy === 'none') continue;
    const png = pageFile(cache, source.copy, 'png', source.pdfPage);
    const tsv = pageFile(cache, source.copy, 'tsv', source.pdfPage);
    yield* fs
      .makeDirectory(tsv.slice(0, tsv.lastIndexOf('/')), { recursive: true })
      .pipe(Effect.orDie);
    if (!(yield* fs.exists(tsv).pipe(Effect.orElseSucceed(() => false))))
      yield* run('tesseract', [png, tsv.slice(0, -4), 'tsv'], { OMP_THREAD_LIMIT: '1' });
    const lines = linesOfTsv(yield* fs.readFileString(tsv).pipe(Effect.orDie));
    const pairs = lines.map((line, index) =>
      lettersOf(`${line.text}${lines[index + 1]?.text ?? ''}`),
    );
    const found = Option.firstSomeOf(
      keys.map((wanted) =>
        Option.liftPredicate(
          pairs.findIndex((pair) => pair.includes(wanted)),
          (index) => index >= 0,
        ),
      ),
    );
    if (Option.isNone(found)) continue;
    const from = lines[Math.max(0, found.value - 1)];
    const to = lines[Math.min(lines.length - 1, found.value + 2)];
    if (!from || !to) continue;
    const top = Math.max(0, from.top - 12);
    const height = to.bottom - top + 12;
    const name = `${out}/p${String(at)}-${key.slice(0, 24) || 'none'}.png`;
    yield* run('sips', [
      '-c',
      String(height),
      '2600',
      '--cropOffset',
      String(top),
      '0',
      png,
      '--out',
      name,
    ]);
    return name;
  }
  return '';
});

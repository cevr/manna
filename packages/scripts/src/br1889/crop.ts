/**
 * A crop of a page image around a citation, for a person to look at: the
 * page's words and their boxes from tesseract's TSV output, the line whose
 * letters hold the citation's, and the band of four lines around it (the line before, the one after it, for a citation that breaks) cut out
 * with `sips` (macOS).
 */

import { Effect, FileSystem, Option } from 'effect';

import type { PageSource } from './layout.ts';
import { pageFile, run } from './sources.ts';

interface Word {
  readonly line: string;
  readonly left: number;
  readonly top: number;
  readonly height: number;
  readonly text: string;
}

const lettersOf = (text: string): string => text.toLowerCase().replace(/[^a-z0-9]/g, '');

/** The lines of a TSV page: each line's words joined, its left edge, top
 *  and bottom. */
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
      height: Number(cells[9]),
      text: cells[11] ?? '',
    }));
  const lines = new Map<string, { text: string; left: number; top: number; bottom: number }>();
  for (const word of words) {
    const line = lines.get(word.line) ?? {
      text: '',
      left: word.left,
      top: word.top,
      bottom: word.top + word.height,
    };
    lines.set(word.line, {
      text: `${line.text} ${word.text}`,
      left: Math.min(line.left, word.left),
      top: Math.min(line.top, word.top),
      bottom: Math.max(line.bottom, word.top + word.height),
    });
  }
  return [...lines.values()];
};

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

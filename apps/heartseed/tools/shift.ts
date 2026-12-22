/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish -- a repo tool at a host boundary: it reads the sources a ledger cites, synchronously, and a match or a map that may hold nothing. */

/**
 * A ledger's citations carried over an edit of v2's sources. Each cited range
 * of a row that was in step with the sources before the edit (its digest is
 * that of the lines it cited there) is mapped through the longest common run
 * of lines from before to now. A range whose every line still stands, one
 * after the other, only moved: it is cited where it stands now, and its digest
 * is as it was. A range with a line changed, put in or taken out is `left`: it
 * is cited where the edit stands, or as it was when nothing of it is there,
 * and its digest stays, so the check calls its row `changed` until someone has
 * read it. An entry that is no row moves with the rows of its file. Run twice,
 * it does nothing the second time, as the rows are then in step with now.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { digest, ROW, statedIn } from './held.ts';

type Lines = ReadonlyArray<string>;

/** The line, from 1, each line of `before` stands on in `now`; 0 for one that does not. */
const standing = (before: Lines, now: Lines): ReadonlyArray<number> => {
  const most = Math.min(before.length, now.length);
  let head = 0;
  while (head < most && before[head] === now[head]) head += 1;
  let tail = 0;
  while (tail < most - head && before.at(-1 - tail) === now.at(-1 - tail)) tail += 1;
  const rows = before.length - head - tail;
  const columns = now.length - head - tail;
  const runs = Array.from({ length: rows + 1 }, () => new Array<number>(columns + 1).fill(0));
  const run = (row: number, column: number) => runs[row]?.[column] ?? 0;
  const same = (row: number, column: number) => before[head + row] === now[head + column];
  for (let row = rows - 1; row >= 0; row -= 1)
    for (let column = columns - 1; column >= 0; column -= 1) {
      const into = runs[row];
      if (into === undefined) continue;
      if (same(row, column)) into[column] = run(row + 1, column + 1) + 1;
      else into[column] = Math.max(run(row + 1, column), run(row, column + 1));
    }
  const at = before.map((_, index) => {
    if (index < head) return index + 1;
    if (index >= head + rows) return index + 1 + columns - rows;
    return 0;
  });
  let row = 0;
  let column = 0;
  while (row < rows && column < columns) {
    if (same(row, column)) {
      at[head + row] = head + column + 1;
      row += 1;
      column += 1;
    } else if (run(row + 1, column) >= run(row, column + 1)) row += 1;
    else column += 1;
  }
  return at;
};

interface Range {
  readonly from: number;
  readonly to: number;
}

interface Carried {
  readonly range: Range;
  readonly kind: 'whole' | 'edited' | 'gone';
}

const carry = (at: ReadonlyArray<number>, end: number, { from, to }: Range): Carried => {
  const held = at.slice(from - 1, to);
  const first = held[0] ?? 0;
  if (held.length > 0 && first > 0 && held.every((line, index) => line === first + index))
    return { range: { from: first, to: first + held.length - 1 }, kind: 'whole' };
  const above = at.slice(0, from - 1).findLast((line) => line > 0) ?? 0;
  const below = at.slice(to).find((line) => line > 0) ?? end + 1;
  const start = first || above + 1;
  const last = held.at(-1) || below - 1;
  if (last < start) return { range: { from, to }, kind: 'gone' };
  return { range: { from: start, to: last }, kind: 'edited' };
};

const written = ({ from, to }: Range): string => {
  if (from === to) return String(from);
  return `${from}-${to}`;
};

/** A ledger shifted: its text, a line for each row's file whose ranges moved, and a line for each range that reads otherwise or is gone. */
export interface Shifted {
  readonly ledger: string;
  readonly moved: ReadonlyArray<string>;
  readonly left: ReadonlyArray<string>;
}

const CITED = /`([^`\s:]+):(\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)`/g;

/** The ledger with each citation carried from the lines `given` answers for a file to those that stand under `root`. */
export const shift = (ledger: string, given: (file: string) => Lines, root: string): Shifted => {
  const linesNow = (file: string): Lines => {
    const path = join(root, file);
    if (!existsSync(path)) return [];
    return readFileSync(path, 'utf8').replace(/\n$/, '').split('\n');
  };
  const linesBefore = (file: string): Lines => {
    const lines = given(file);
    if (lines.at(-1) === '') return lines.slice(0, -1);
    return lines;
  };
  const files = new Map<string, { readonly at: ReadonlyArray<number>; readonly end: number }>();
  const standingIn = (file: string) => {
    const known = files.get(file);
    if (known !== undefined) return known;
    const now = linesNow(file);
    const made = { at: standing(linesBefore(file), now), end: now.length };
    files.set(file, made);
    return made;
  };
  const moved: string[] = [];
  const left: string[] = [];
  const touched = new Set<string>();
  const carried = (text: string, id: string) =>
    text.replace(CITED, (whole, file: string, list: string) => {
      const { at, end } = standingIn(file);
      const ranges = list.split(',').map((each) => {
        const [from = 0, to = from] = each.split('-').map(Number);
        return { was: { from, to }, ...carry(at, end, { from, to }) };
      });
      const went = ranges.filter(
        (each) => each.kind === 'whole' && written(each.was) !== written(each.range),
      );
      const others = ranges.filter((each) => each.kind !== 'whole');
      if (went.length > 0 || others.length > 0) touched.add(file);
      if (id !== '' && went.length > 0) {
        const old = went.map((each) => written(each.was)).join(',');
        const fresh = went.map((each) => written(each.range)).join(',');
        moved.push(`moved ${id} ${file}:${old} to ${fresh}`);
      }
      for (const each of others) {
        const spot = `left ${id || 'an entry'} ${file}:${written(each.was)}`;
        if (each.kind === 'gone') left.push(`${spot} is gone`);
        else left.push(`${spot} reads otherwise at ${written(each.range)}`);
      }
      return whole.replace(list, ranges.map((each) => written(each.range)).join(','));
    });
  const stated = statedIn(ledger);
  const rows = ledger.split('\n').map((line) => {
    const id = ROW.exec(line)?.[1];
    if (id === undefined) return line;
    const cells = line.split('|');
    const cell = cells[3] ?? '';
    if (digest(cell, linesBefore) !== stated.get(id)) return line;
    return cells.with(3, carried(cell, id)).join('|');
  });
  const lines = rows.map((line) => {
    if (ROW.test(line) || !line.startsWith('- ')) return line;
    const cited = [...line.matchAll(CITED)].some((match) => touched.has(match[1] ?? ''));
    if (!cited) return line;
    return carried(line, '');
  });
  return { ledger: lines.join('\n'), moved, left };
};

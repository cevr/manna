/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish -- a repo tool at a host boundary: it reads the lines a ledger row cites, synchronously, and a match or a map that may hold nothing. */

/**
 * What Heartseed's ledger says of its own rows, compared with the rows it
 * has. Its section `## Rows held` names each row by id with a digest of the
 * v2 lines the row cites: `- A: A1 1f0c22d4, A2 …`. So a row taken out is
 * `missing`, whatever else cites its lines; a row with no entry is
 * `unlisted`; an id on two rows is `twice`; and a row whose cited lines read
 * other than when it was last read is `changed`: a value in a style, a
 * keyframe's number, a word, a flag, anything on those lines. The digest
 * takes each line without its indent, so a line that only moved, cited where
 * it stands now, reads the same.
 *
 * `stamped` writes the section anew over the rows as they are; it is for the
 * one who has just read each row `changed` names against its lines.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cites } from '@manna/sim/ledger';

const HEADING = '## Rows held';
const ROW = /^\| *([A-Z]\d+[a-z]?) *\|/;
const ENTRY = /\b([A-Z]\d+[a-z]?) ([0-9a-f]{8})\b/g;

interface Row {
  readonly id: string;
  readonly digest: string;
}

const linesOf = (root: string) => {
  const read = new Map<string, ReadonlyArray<string>>();
  return (file: string): ReadonlyArray<string> => {
    const known = read.get(file);
    if (known !== undefined) return known;
    const path = join(root, file);
    const lines = (existsSync(path) && readFileSync(path, 'utf8').split('\n')) || [];
    read.set(file, lines);
    return lines;
  };
};

const digest = (cell: string, lines: (file: string) => ReadonlyArray<string>): string => {
  const text = cites(cell)
    .flatMap((cite) => lines(cite.path).slice(cite.from - 1, cite.to))
    .map((line) => line.trim())
    .join('\n');
  return Bun.hash.crc32(text).toString(16).padStart(8, '0');
};

const rowsOf = (root: string, ledger: string): ReadonlyArray<Row> => {
  const lines = linesOf(root);
  return ledger.split('\n').flatMap((line) => {
    const id = ROW.exec(line)?.[1];
    if (id === undefined) return [];
    return [{ id, digest: digest(line.split('|')[3] ?? '', lines) }];
  });
};

const sectionOf = (ledger: string) => {
  const from = ledger.indexOf(HEADING + '\n');
  if (from < 0) return { from: ledger.length, to: ledger.length };
  const next = ledger.indexOf('\n## ', from);
  return { from, to: (next < 0 && ledger.length) || next + 1 };
};

/** A line for each row the ledger's own list and its rows disagree on. */
export const unheld = (root: string, ledger: string): ReadonlyArray<string> => {
  const { from, to } = sectionOf(ledger);
  const stated = new Map(
    Array.from(ledger.slice(from, to).matchAll(ENTRY), (match) => [match[1] ?? '', match[2] ?? '']),
  );
  const rows = rowsOf(root, ledger);
  const count = Map.groupBy(rows, (row) => row.id);
  return [
    ...[...stated.keys()]
      .filter((id) => !count.has(id))
      .map((id) => `missing ${id} is named under Rows held and has no row`),
    ...[...count].filter(([, each]) => each.length > 1).map(([id]) => `twice ${id} names two rows`),
    ...rows.flatMap((row) => {
      const was = stated.get(row.id);
      if (was === undefined) return [`unlisted ${row.id} is a row Rows held does not name`];
      if (was === row.digest) return [];
      return [`changed ${row.id} cites lines that read other than when it was last read`];
    }),
  ];
};

/** The ledger with its `Rows held` section written anew over its rows. */
export const stamped = (root: string, ledger: string): string => {
  const { from, to } = sectionOf(ledger);
  const list = [...Map.groupBy(rowsOf(root, ledger), (row) => row.id.slice(0, 1))].map(
    ([letter, rows]) => `- ${letter}: ` + rows.map((row) => `${row.id} ${row.digest}`).join(', '),
  );
  const rest = ledger.slice(to);
  return (
    ledger.slice(0, from) + [HEADING, '', ...list, ''].join('\n') + ((rest && '\n') || '') + rest
  );
};

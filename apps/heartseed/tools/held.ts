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
 * it stands now, reads the same. A row that cites no line, or a line that is
 * not there, is `absent`, whatever its digest: with nothing to read, a digest
 * would hold nothing.
 *
 * `stamp` writes the section anew over the rows as they are; it is for the
 * one who has just read each row `changed` names against its lines. It says
 * each row whose digest it wrote other than it was, and writes nothing while a
 * row is `absent`, or `unread`: its lines read other than when it was last
 * read, its words are those the ledger held before (`was`), and nobody named it
 * as `read`. So no stamp blesses a citation that slid onto other lines.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { type Cite, cites } from '@manna/sim/ledger';

const HEADING = '## Rows held';
/** A row's line, its id first. */
export const ROW = /^\| *([A-Z]\d+[a-z]?) *\|/;
const ENTRY = /\b([A-Z]\d+[a-z]?) ([0-9a-f]{8})\b/g;

interface Row {
  readonly id: string;
  readonly digest: string;
  readonly absent: ReadonlyArray<string>;
}

const linesOf = (root: string) => {
  const read = new Map<string, ReadonlyArray<string>>();
  return (file: string): ReadonlyArray<string> => {
    const known = read.get(file);
    if (known !== undefined) return known;
    const path = join(root, file);
    const lines =
      (existsSync(path) && readFileSync(path, 'utf8').replace(/\n$/, '').split('\n')) || [];
    read.set(file, lines);
    return lines;
  };
};

/** The digest of the lines a cell cites. */
export const digest = (cell: string, lines: (file: string) => ReadonlyArray<string>): string => {
  const text = cites(cell)
    .flatMap((cite) => lines(cite.path).slice(cite.from - 1, cite.to))
    .map((line) => line.trim())
    .join('\n');
  return Bun.hash.crc32(text).toString(16).padStart(8, '0');
};

const spanOf = (cite: Cite): string => {
  if (cite.to === cite.from) return `${cite.path}:${cite.from}`;
  return `${cite.path}:${cite.from}-${cite.to}`;
};

const absentIn = (
  cell: string,
  lines: (file: string) => ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const all = cites(cell);
  if (all.length === 0) return ['cites no line'];
  return all
    .filter((cite) => cite.from < 1 || cite.to < cite.from || cite.to > lines(cite.path).length)
    .map((cite) => `cites ${spanOf(cite)}, which is not there`);
};

const rowsOf = (root: string, ledger: string): ReadonlyArray<Row> => {
  const lines = linesOf(root);
  return ledger.split('\n').flatMap((line) => {
    const id = ROW.exec(line)?.[1];
    if (id === undefined) return [];
    const cell = line.split('|')[3] ?? '';
    return [{ id, digest: digest(cell, lines), absent: absentIn(cell, lines) }];
  });
};

const sectionOf = (ledger: string) => {
  const from = ledger.indexOf(HEADING + '\n');
  if (from < 0) return { from: ledger.length, to: ledger.length };
  const next = ledger.indexOf('\n## ', from);
  return { from, to: (next < 0 && ledger.length) || next + 1 };
};

/** Each id Rows held names, with the digest it holds. */
export const statedIn = (ledger: string): ReadonlyMap<string, string> => {
  const { from, to } = sectionOf(ledger);
  return new Map(
    Array.from(ledger.slice(from, to).matchAll(ENTRY), (match) => [match[1] ?? '', match[2] ?? '']),
  );
};

const absentOf = (rows: ReadonlyArray<Row>): ReadonlyArray<string> =>
  rows.flatMap((row) => row.absent.map((what) => `absent ${row.id} ${what}`));

/** A line for each row the ledger's own list and its rows disagree on. */
export const unheld = (root: string, ledger: string): ReadonlyArray<string> => {
  const stated = statedIn(ledger);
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
      if (was === row.digest || row.absent.length > 0) return [];
      return [`changed ${row.id} cites lines that read other than when it was last read`];
    }),
    ...absentOf(rows),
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

/** What a stamp makes of a ledger: its text after, a line for each row whose digest it wrote, wrote anew or dropped, and a line for each row it refuses to bless. */
export interface Stamp {
  readonly ledger: string;
  readonly stamped: ReadonlyArray<string>;
  readonly refused: ReadonlyArray<string>;
}

/** What a stamp knows beside the rows: the ledger as it stood before this change, and the ids of rows read against their lines and found right as worded. */
export interface Known {
  readonly was: string;
  readonly read: ReadonlyArray<string>;
}

const wordsIn = (ledger: string): ReadonlyMap<string, string> =>
  new Map(
    ledger.split('\n').flatMap((line) => {
      const id = ROW.exec(line)?.[1];
      if (id === undefined) return [];
      return [[id, (line.split('|')[2] ?? '').trim()]];
    }),
  );

const unreadOf = (ledger: string, rows: ReadonlyArray<Row>, known: Known) => {
  const stated = statedIn(ledger);
  const words = wordsIn(ledger);
  const before = wordsIn(known.was);
  return rows
    .filter((row) => stated.has(row.id) && stated.get(row.id) !== row.digest)
    .filter((row) => row.absent.length === 0 && !known.read.includes(row.id))
    .filter((row) => words.get(row.id) === before.get(row.id))
    .map(
      (row) =>
        `unread ${row.id} cites lines that read other than when it was last read, under the same words: correct the row, or name it once read`,
    );
};

/** The ledger stamped, and what that changed; the ledger as it was while a row is `absent` or `unread`. */
export const stamp = (
  root: string,
  ledger: string,
  known: Known = { was: ledger, read: [] },
): Stamp => {
  const rows = rowsOf(root, ledger);
  const refused = [...absentOf(rows), ...unreadOf(ledger, rows, known)];
  if (refused.length > 0) return { ledger, stamped: [], refused };
  const after = stamped(root, ledger);
  const was = statedIn(ledger);
  const now = statedIn(after);
  return {
    ledger: after,
    stamped: [
      ...[...now].flatMap(([id, digest]) => {
        const before = was.get(id);
        if (before === undefined) return [`stamped ${id} to ${digest}`];
        if (before === digest) return [];
        return [`stamped ${id} from ${before} to ${digest}`];
      }),
      ...[...was]
        .filter(([id]) => !now.has(id))
        .map(([id, digest]) => `stamped ${id} off the list, which was ${digest}`),
    ],
    refused,
  };
};

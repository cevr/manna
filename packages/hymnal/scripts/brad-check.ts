/**
 * Holds the compiled hymnal's chords against Brad Warden's hymn chord charts
 * (bradwarden.com/music/hymnchords), by hand; no check runs it.
 *
 *   bun run brad-check [--cho <dir>] [--json <file>] [--hymn <n>]
 *
 * His ChordPro zip (`cho/sda-hymnal-cho.zip`) is fetched once into the user
 * cache (`~/Library/Caches/manna/brad-check/cho` on macOS, else
 * `~/.cache/manna/brad-check/cho`) and read from there after; his charts
 * carry no licence, so they never enter the repository. `--cho` reads a
 * folder of his `.cho` files instead, with no network.
 *
 * It prints how often our guitar level and our full level give the chord he
 * writes where he writes it (same root and kind, `agrees` in
 * `brad-check/compare.ts`), each chart held against the stanza whose words
 * match his best (stanza 1 unless another matches more; those named), over
 * the hymns in the same key whose charted stanza is sung, then that split by
 * that stanza's level (`syllable` or `line`), the
 * hymns under 50% at their best transposition, the hymns whose stanza 1 opens
 * with syllables that carry no guitar chord, and our words cut with "-ed" as
 * a syllable of its own, each named. `--json` writes one row per hymn; `--hymn` prints
 * one hymn's positions, his chord beside ours.
 */

import { Effect, Option, Schema } from 'effect';
import { mkdir, readdir, rename, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { inflateRawSync } from 'node:zlib';

import { Hymn } from '../src/hymn.js';
import {
  type Compared,
  type Tally,
  chordlessOpening,
  compare,
  edSplits,
  parseChart,
} from './brad-check/compare.js';

const usage = 'usage: bun run brad-check [--cho <dir>] [--json <file>] [--hymn <n>]';

const ZIP = 'https://bradwarden.com/music/hymnchords/cho/sda-hymnal-cho.zip';
const DATA = path.resolve(import.meta.dir, '../data/sdah-1985');

const args = process.argv.slice(2);
const flag = (name: string) => {
  const at = args.indexOf(name);
  if (at < 0) return undefined;
  const value = args[at + 1];
  args.splice(at, 2);
  return value;
};
const choFlag = flag('--cho');
const jsonFlag = flag('--json');
const hymnFlag = flag('--hymn');
if (args.length > 0 || (hymnFlag !== undefined && !/^\d+$/.test(hymnFlag))) {
  console.error(usage);
  process.exit(2);
}

/** The folder his charts are cached in, under the user's cache folder. */
const cacheDir = path.join(
  os.homedir(),
  os.platform() === 'darwin' ? 'Library/Caches' : '.cache',
  'manna/brad-check/cho',
);

/** Each file of a zip archive by name; stored and deflated entries only. */
const unzip = (
  zip: Uint8Array,
): ReadonlyArray<{ readonly name: string; readonly bytes: Uint8Array }> => {
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  let end = zip.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error('not a zip archive');
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const files: { name: string; bytes: Uint8Array }[] = [];
  for (let n = 0; n < count; n++) {
    if (view.getUint32(at, true) !== 0x02014b50) throw new Error('bad zip directory');
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(zip.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const data = zip.subarray(start, start + size);
    if (method !== 0 && method !== 8) throw new Error(`${name}: zip method ${method}`);
    files.push({ name, bytes: method === 0 ? data : new Uint8Array(inflateRawSync(data)) });
  }
  return files;
};

const chartNames = (dir: string) =>
  Effect.promise(() => readdir(dir).catch(() => [] as string[])).pipe(
    Effect.map((names) => names.filter((name) => name.endsWith('.cho')).toSorted()),
  );

/** His charts' folder: `--cho`, else the cache, filled from his zip when empty. */
const chartsDir = Effect.gen(function* () {
  if (choFlag !== undefined) return path.resolve(choFlag);
  if ((yield* chartNames(cacheDir)).length > 0) return cacheDir;
  console.error(`brad-check: fetching ${ZIP} into ${cacheDir}`);
  const zip = yield* Effect.tryPromise({
    try: async () => {
      const res = await fetch(ZIP);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return new Uint8Array(await res.arrayBuffer());
    },
    catch: (cause) => `fetch ${ZIP}: ${cause instanceof Error ? cause.message : String(cause)}`,
  });
  const scratch = `${cacheDir}.${process.pid}`;
  yield* Effect.promise(async () => {
    await mkdir(scratch, { recursive: true });
    for (const file of unzip(zip)) {
      const name = path.basename(file.name);
      if (name.endsWith('.cho') && !file.name.includes('__MACOSX'))
        await writeFile(path.join(scratch, name), file.bytes);
    }
    await rm(cacheDir, { recursive: true, force: true });
    await rename(scratch, cacheDir);
  });
  return cacheDir;
});

const decodeHymn = Schema.decodeUnknownEffect(Schema.fromJsonString(Hymn));

/** Every compiled hymn, by number. */
const compiled = Effect.gen(function* () {
  const names = (yield* Effect.promise(() => readdir(DATA)))
    .filter((name) => /^\d{3}\.json$/.test(name))
    .toSorted();
  const hymns = yield* Effect.forEach(
    names,
    (name) =>
      Effect.promise(() => Bun.file(path.join(DATA, name)).text()).pipe(
        Effect.flatMap(decodeHymn),
        Effect.mapError((e) => `${name}: ${e.message}`),
      ),
    { concurrency: 16 },
  );
  return new Map(hymns.map((h) => [h.number, h]));
});

const pct = (t: Tally) =>
  `${t.agree}/${t.of} (${((100 * t.agree) / Math.max(1, t.of)).toFixed(1)}%)`;
const sum = (rows: ReadonlyArray<Compared>, level: 'guitar' | 'full'): Tally => ({
  agree: rows.reduce((n, r) => n + r[level].agree, 0),
  of: rows.reduce((n, r) => n + r[level].of, 0),
});

const side = (r: Compared) => {
  console.log(
    `${r.number}. ${r.title}: stanza ${r.stanza} ${r.level}, transpose ${r.transpose}, guitar ${pct(r.guitar)}, full ${pct(r.full)}`,
  );
  for (const p of r.positions) {
    const mark =
      p.outcome !== 'compared'
        ? p.outcome
        : `${p.guitarAgrees ? '=' : 'x'}${p.fullAgrees ? '=' : 'x'}`;
    const his = `[${p.raw}]${p.hold ? '~' : ''}${p.lyric}`;
    console.log(
      `  ${String(p.line + 1).padStart(2)} ${his.padEnd(24)} ${(p.syllable ?? '-').padEnd(10)} guitar ${(p.guitar.join(',') || '-').padEnd(10)} full ${(p.full.join(',') || '-').padEnd(10)} ${mark}`,
    );
  }
};

const program = Effect.gen(function* () {
  const dir = yield* chartsDir;
  const names = yield* chartNames(dir);
  if (names.length === 0) return yield* Effect.fail(`no .cho files in ${dir}`);
  const hymns = yield* compiled;
  const charts = yield* Effect.forEach(names, (name) =>
    Effect.promise(() => Bun.file(path.join(dir, name)).text()).pipe(
      Effect.map((text) => ({ name, chart: parseChart(text) })),
    ),
  );
  const untitled = charts.filter((c) => Option.isNone(c.chart)).map((c) => c.name);
  const rows = charts.flatMap(({ chart }) =>
    Option.match(chart, {
      onNone: () => [],
      onSome: (c) => {
        const hymn = hymns.get(c.number);
        return hymn === undefined ? [] : [compare(c, hymn)];
      },
    }),
  );
  if (hymnFlag !== undefined) {
    const row = rows.find((r) => r.number === Number(hymnFlag));
    if (row === undefined) return yield* Effect.fail(`no chart of his for hymn ${hymnFlag}`);
    side(row);
    return;
  }
  const sameKey = rows.filter((r) => r.transpose === 0 && r.level !== 'text');
  const moved = rows.filter((r) => r.transpose !== 0);
  console.log(
    `brad-check: charts=${names.length} compared=${rows.length} untitled=${untitled.length} from ${dir}`,
  );
  console.log(
    `in another key (semitones up): ${moved.length} ${moved.map((r) => `${r.number}:+${r.transpose}`).join(' ')}`,
  );
  const later = rows.filter((r) => r.stanza !== 1);
  console.log(
    `charted on a later stanza: ${later.length} ${later.map((r) => `${r.number}:${r.stanza}`).join(' ')}`,
  );
  console.log(`same key, charted stanza sung: ${sameKey.length} hymns`);
  console.log(`  guitar agreement ${pct(sum(sameKey, 'guitar'))}`);
  console.log(`  full agreement   ${pct(sum(sameKey, 'full'))}`);
  for (const level of ['syllable', 'line'] as const) {
    const at = sameKey.filter((r) => r.level === level);
    console.log(
      `  charted stanza at ${level}: ${at.length} hymns, guitar ${pct(sum(at, 'guitar'))}, full ${pct(sum(at, 'full'))}`,
    );
  }
  const under = rows.filter((r) => r.guitar.of > 0 && r.guitar.agree / r.guitar.of < 0.5);
  console.log(
    `hymns under 50% (guitar, best transposition): ${under.length} ${under.map((r) => `${r.number}(${r.level})`).join(' ')}`,
  );
  const all = [...hymns.values()];
  const openings = all.flatMap((h) => {
    const n = chordlessOpening(h);
    return n > 0 ? [`${h.number}:${n}`] : [];
  });
  console.log(
    `hymns whose stanza 1 opens with chordless syllables: ${openings.length} ${openings.join(' ')}`,
  );
  const splits = all.flatMap((h) => edSplits(h).map((w) => ({ number: h.number, w })));
  console.log(
    `"-ed" cut as its own syllable: ${splits.length} in ${new Set(splits.map((s) => s.number)).size} hymns ${splits.map((s) => `${s.number}:${s.w}`).join(' ')}`,
  );
  if (jsonFlag !== undefined) {
    const out = rows.map(({ positions, ...row }) => ({ ...row, chords: positions.length }));
    yield* Effect.promise(() => Bun.write(jsonFlag, `${JSON.stringify(out, null, 1)}\n`));
    console.log(`wrote ${out.length} rows to ${jsonFlag}`);
  }
});

await Effect.runPromise(
  program.pipe(
    Effect.catch((error: string) =>
      Effect.sync(() => {
        console.error(`brad-check: ${error}`);
        process.exitCode = 1;
      }),
    ),
  ),
);

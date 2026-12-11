/* oxlint-disable effect/noNodeBuiltinImport -- the law is held on a real scratch folder on disk: hard links, files already there and a rival writer. */
import { describe, expect, it } from 'bun:test';
import { DateTime, Effect, Option } from 'effect';
import {
  existsSync,
  linkSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  abort,
  type Folder,
  finish,
  isPartial,
  isTake,
  type Leftovers,
  partialName,
  startedAt,
  sweep,
  takeName,
} from './takes';

/** A small seeded generator (mulberry32), so a failing run names its seed. */
const seeded = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const zone = DateTime.zoneMakeOffset(-5 * 60 * 60 * 1000);

/** The instant `millis` after the epoch, on a clock five hours behind UTC. */
const at = (millis: number) => DateTime.makeZonedUnsafe(millis, { timeZone: zone });

const december10 = 1_796_907_600_000;

/** The folder on disk: a place is a hard link then an unlink, which never overwrites. */
const disk = (rival: (to: string) => void): Folder => ({
  list: (dir) => Effect.sync(() => readdirSync(dir)),
  place: (from, to) =>
    Effect.sync(() => {
      rival(to);
      if (existsSync(to)) return false;
      linkSync(from, to);
      unlinkSync(from);
      return true;
    }),
  remove: (path) => Effect.sync(() => rmSync(path, { force: true })),
});

const quiet = () => {};

/**
 * Recovery on disk: a file reads as a movie unless it holds 'broken'; the
 * Trash is a folder beside the inbox; a partial in `live` has a writer alive,
 * so its owner lock (`<partial>.lock`) cannot be taken.
 */
const leftoversIn = (trash: string, live: ReadonlySet<string> = new Set()): Leftovers => ({
  claim: (path) =>
    Effect.sync(() => {
      if (live.has(path)) return false;
      writeFileSync(`${path}.lock`, '');
      return true;
    }),
  release: (path) => Effect.sync(() => rmSync(`${path}.lock`, { force: true })),
  readable: (path) => Effect.sync(() => readFileSync(path, 'utf8') !== 'broken'),
  trash: (path) =>
    Effect.sync(() => {
      const to = join(
        trash,
        `${readdirSync(trash).length}-${path.slice(path.lastIndexOf('/') + 1)}`,
      );
      linkSync(path, to);
      unlinkSync(path);
    }),
});

/** A recovered take's time: its start's, else a fixed now. */
const timeOf = (millis: Option.Option<number>) => at(Option.getOrElse(millis, () => december10));

/** Runs `body` in a fresh scratch folder and removes the folder after. */
const inScratch = (body: (dir: string) => void) => {
  const dir = mkdtempSync(join(tmpdir(), 'slate-takes-'));
  Effect.runSync(
    Effect.sync(() => body(dir)).pipe(
      Effect.ensuring(Effect.sync(() => rmSync(dir, { recursive: true, force: true }))),
    ),
  );
};

describe('the inbox', () => {
  it('holds one file per finished take, no partial, and no name twice, over seeded runs', () => {
    for (let seed = 1; seed <= 40; seed += 1) {
      inScratch((dir) => {
        const random = seeded(seed);
        const foreign = ['notes.txt', '.DS_Store', 'take.mov'];
        for (const name of foreign) writeFileSync(join(dir, name), 'x');
        const earlier = Math.floor(random() * 4);
        for (let i = 0; i < earlier; i += 1) {
          writeFileSync(
            join(
              dir,
              takeName(at(december10 - 86_400_000 + i * 1000), 1 + Math.floor(random() * 30)),
            ),
            'old',
          );
        }
        const trash = mkdtempSync(join(tmpdir(), 'slate-trash-'));
        const live = new Set<string>();
        const leftovers = leftoversIn(trash, live);
        const writers = Math.floor(random() * 3);
        for (let i = 0; i < writers; i += 1) {
          const path = join(dir, partialName(String(december10 + 3_600_000 * (i + 1))));
          writeFileSync(path, `live-${i}`);
          writeFileSync(`${path}.lock`, '');
          live.add(path);
        }
        const livePaths = [...live].toSorted();
        writeFileSync(join(dir, `${partialName('gone')}.lock`), '');
        const partialsNow = () =>
          readdirSync(dir)
            .filter(isPartial)
            .map((name) => join(dir, name))
            .toSorted();
        const cut = Math.floor(random() * 4);
        const left: string[] = [];
        for (let i = 0; i < cut; i += 1) {
          const content = ['broken', `cut-${i}`][Math.floor(random() * 2)] ?? 'broken';
          writeFileSync(join(dir, partialName(String(december10 - 60_000 * (i + 1)))), content);
          left.push(content);
        }
        writeFileSync(join(dir, partialName('not-a-time')), 'cut-unnamed');
        left.push('cut-unnamed');
        const already = readdirSync(dir).filter(isTake).length;
        const recoveredAll: string[] = [];
        const placedAll: string[] = [];
        let rivals = 0;
        let clock = december10;
        const runs = 1 + Math.floor(random() * 3);
        for (let run = 0; run < runs; run += 1) {
          const rivalWrites = random() < 0.3;
          const folder = disk((to) => {
            if (rivalWrites && random() < 0.5 && !existsSync(to)) {
              writeFileSync(to, 'rival');
              rivals += 1;
            }
          });
          const swept = Effect.runSync(sweep(folder, leftovers, dir, timeOf));
          recoveredAll.push(...swept.recovered);
          expect(partialsNow()).toEqual(livePaths);
          for (const [i, path] of livePaths.entries()) {
            expect(readFileSync(path, 'utf8')).toBe(`live-${i}`);
            expect(existsSync(`${path}.lock`)).toBe(true);
          }
          expect(swept.trashed.filter((path) => live.has(path))).toEqual([]);
          const count = Math.floor(random() * 6);
          for (let take = 0; take < count; take += 1) {
            const partial = join(dir, partialName(`${seed}-${run}-${take}`));
            writeFileSync(partial, 'frames');
            if (random() < 0.7) {
              clock += Math.floor(random() * 3000);
              const placed = Effect.runSync(finish(folder, dir, partial, at(clock)));
              placedAll.push(placed);
              expect(isTake(placed.slice(dir.length + 1))).toBe(true);
            } else {
              Effect.runSync(abort(folder, partial));
            }
            expect(partialsNow()).toEqual(livePaths);
          }
        }
        live.clear();
        const afterWriters = Effect.runSync(sweep(disk(quiet), leftovers, dir, timeOf));
        recoveredAll.push(...afterWriters.recovered);
        for (const [i] of livePaths.entries()) left.push(`live-${i}`);
        const names = readdirSync(dir);
        expect(names.filter((name) => name.startsWith('.'))).toEqual(['.DS_Store']);
        expect(new Set(placedAll).size).toBe(placedAll.length);
        for (const placed of placedAll) expect(readFileSync(placed, 'utf8')).toBe('frames');
        expect(names.filter(isTake).length).toBe(
          already + recoveredAll.length + placedAll.length + rivals,
        );
        const kept = left.filter((content) => content !== 'broken');
        expect(recoveredAll.map((path) => readFileSync(path, 'utf8')).toSorted()).toEqual(
          kept.toSorted(),
        );
        const binned = readdirSync(trash).map((name) => readFileSync(join(trash, name), 'utf8'));
        expect(binned).toEqual(left.filter((content) => content === 'broken'));
        rmSync(trash, { recursive: true, force: true });
        expect(names.filter(isPartial)).toEqual([]);
        for (const name of foreign) expect(names).toContain(name);
      });
    }
  });

  it('keeps each finished take under its own name: none lost to a rival writer', () => {
    inScratch((dir) => {
      const when = at(december10);
      writeFileSync(join(dir, takeName(when, 1)), 'there');
      let taken = 0;
      const folder = disk((to) => {
        if (taken < 2) {
          taken += 1;
          writeFileSync(to, 'rival');
        }
      });
      const placed = ['a', 'b', 'c'].map((content, i) => {
        const partial = join(dir, partialName(String(i)));
        writeFileSync(partial, content);
        return Effect.runSync(finish(folder, dir, partial, when));
      });
      expect(new Set(placed).size).toBe(3);
      expect(placed.map((path) => readFileSync(path, 'utf8'))).toEqual(['a', 'b', 'c']);
      expect(readdirSync(dir).filter(isTake).length).toBe(6);
      expect(readdirSync(dir).filter(isPartial)).toEqual([]);
    });
  });

  it('numbers a take past every take the folder holds, after a relaunch', () => {
    inScratch((dir) => {
      writeFileSync(join(dir, takeName(at(december10 - 300 * 86_400_000), 41)), 'old');
      const partial = join(dir, partialName('x'));
      writeFileSync(partial, 'new');
      const placed = Effect.runSync(finish(disk(quiet), dir, partial, at(december10)));
      expect(placed).toBe(join(dir, '2026-12-10-080000-take-042.mov'));
    });
  });
});

describe('a cut take', () => {
  it('is recovered as a take named for when it began, beside the takes there', () => {
    inScratch((dir) => {
      const trash = mkdtempSync(join(tmpdir(), 'slate-trash-'));
      writeFileSync(join(dir, takeName(at(december10), 4)), 'there');
      writeFileSync(join(dir, partialName(String(december10 + 60_000))), 'cut');
      writeFileSync(join(dir, partialName(String(december10 + 120_000))), 'broken');
      const swept = Effect.runSync(sweep(disk(quiet), leftoversIn(trash), dir, timeOf));
      expect(swept.recovered).toEqual([join(dir, '2026-12-10-080100-take-005.mov')]);
      expect(swept.trashed.length).toBe(1);
      expect(readdirSync(dir).toSorted()).toEqual([
        '2026-12-10-080000-take-004.mov',
        '2026-12-10-080100-take-005.mov',
      ]);
      expect(readdirSync(trash).length).toBe(1);
      rmSync(trash, { recursive: true, force: true });
    });
  });

  it('reads when it began from its name, and nothing from another name', () => {
    expect(startedAt(partialName('1796907600000'))).toEqual(Option.some(1_796_907_600_000));
    expect(startedAt(partialName('x-1'))).toEqual(Option.none());
    expect(startedAt('2026-12-10-080000-take-004.mov')).toEqual(Option.none());
  });
});

describe('a take name', () => {
  it('sorts by time and is a plain base name', () => {
    const random = seeded(7);
    const named = Array.from({ length: 200 }, () => {
      const time = december10 + Math.floor((random() - 0.5) * 400 * 86_400_000);
      return { time, name: takeName(at(time), 1 + Math.floor(random() * 999)) };
    });
    const byName = named.toSorted((a, b) => a.name.localeCompare(b.name, 'en'));
    for (const [i, { time }] of byName.entries()) {
      expect(time).toBeGreaterThanOrEqual(byName[Math.max(0, i - 1)]?.time ?? time);
    }
    for (const { name } of named) {
      expect(name).toMatch(/^\d{4}-\d{2}-\d{2}-\d{6}-take-\d{3,}\.mov$/);
      expect(isTake(name)).toBe(true);
      expect(isPartial(name)).toBe(false);
    }
  });

  it('reads the date and time as the clock of its zone shows them', () => {
    expect(takeName(at(december10 + 13 * 3_600_000 + 7 * 60_000 + 5000), 3)).toBe(
      '2026-12-10-210705-take-003.mov',
    );
  });

  it('marks a partial file as hidden and never a take', () => {
    const name = partialName('abc');
    expect(name.startsWith('.')).toBe(true);
    expect(isPartial(name)).toBe(true);
    expect(isTake(name)).toBe(false);
  });
});

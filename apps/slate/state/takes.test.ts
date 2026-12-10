/* oxlint-disable effect/noNodeBuiltinImport -- the law is held on a real scratch folder on disk: hard links, files already there and a rival writer. */
import { describe, expect, it } from 'bun:test';
import { DateTime, Effect } from 'effect';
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

import { abort, type Folder, finish, isPartial, isTake, partialName, takeName } from './takes';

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
        const already = readdirSync(dir).filter(isTake).length;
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
            expect(readdirSync(dir).filter(isPartial)).toEqual([]);
          }
        }
        const names = readdirSync(dir);
        expect(new Set(placedAll).size).toBe(placedAll.length);
        for (const placed of placedAll) expect(readFileSync(placed, 'utf8')).toBe('frames');
        expect(names.filter(isTake).length).toBe(already + placedAll.length + rivals);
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

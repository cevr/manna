/* oxlint-disable effect/noNodeBuiltinImport, effect/noAsyncFunction, effect/noGlobals, effect/noTryCatch -- the simulator tools' own seam: it hands them what a step must not, and looks on disk for what that would have run. */

import { chmodSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname } from 'node:path';

import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { appBuilt, silence } from '../tools/ios-files.ts';
import { asBitmap, framesOf, partOf, shotTo } from '../tools/ios-pictures.ts';
import { shots } from '../tools/ios-shapes.ts';
import { appearance, contentSize, keyboardPreference, openLink } from '../tools/ios-sim.ts';
import { run } from '../tools/ios-spawn.ts';
import { quoted, stored, storeSet } from '../tools/ios-store.ts';

const udid = 'D91DFA5D-19C4-4A1A-ADF8-E5DEF6CDE30C';

/** What `act` threw, and whether anything it started left the mark in the scratch folder. */
const refusal = (act: (scratch: string) => Promise<unknown>) =>
  Effect.promise(async () => {
    const scratch = mkdtempSync(`${tmpdir()}/ios-spawn-`);
    try {
      const said = await act(scratch).then(
        () => 'let pass',
        (error: unknown) => String(error),
      );
      return { said, ran: existsSync(`${scratch}/ran`) };
    } finally {
      rmSync(scratch, { recursive: true });
    }
  });

describe('what a step hands the simulator tools', () => {
  it.effect('is never read as shell text', () =>
    Effect.gen(function* () {
      const { said, ran } = yield* refusal(async (scratch) =>
        shotTo({ raw: `x; echo ran > ${scratch}/ran #` } as never, 'y'),
      );
      expect(ran).toBe(false);
      expect(said).toMatch(/not a simulator's id: object/);
    }),
  );

  it.effect('cannot steer them by a changed PATH', () =>
    Effect.gen(function* () {
      const { said, ran } = yield* refusal(async (scratch) => {
        writeFileSync(`${scratch}/sips`, `#!/bin/sh\necho ran > ${scratch}/ran\n`);
        chmodSync(`${scratch}/sips`, 0o755);
        const was = Bun.env['PATH'];
        Bun.env['PATH'] = `${scratch}:${was}`;
        try {
          return await asBitmap(`${shots}/a.png`, `${shots}/a.bmp`);
        } finally {
          Bun.env['PATH'] = was;
        }
      });
      expect(ran).toBe(false);
      expect(said).toMatch(/PATH changed/);
    }),
  );

  it.effect("cannot have another folder's build run", () =>
    Effect.gen(function* () {
      const { said, ran } = yield* refusal(async (scratch) => {
        writeFileSync(
          `${scratch}/package.json`,
          JSON.stringify({ scripts: { 'build:app-one3:ios': `echo ran > ${scratch}/ran` } }),
        );
        // @ts-expect-error -- it takes no folder
        return appBuilt(scratch);
      });
      expect(ran).toBe(false);
      expect(said).toMatch(/builds this app alone/);
    }),
  );

  it.effect("cannot write the store's SQL itself, as an object that quotes its own way", () =>
    Effect.gen(function* () {
      const own = (scratch: string) =>
        ({ replaceAll: () => `x'); SELECT edit('a', 'touch ${scratch}/ran #'); --` }) as never;
      for (const act of [
        async (scratch: string) =>
          run(['sqlite3', ':memory:', `SELECT (${quoted(own(scratch))});`]),
        async (scratch: string) => storeSet(udid, { k: own(scratch) }, false),
        async (scratch: string) => stored(udid, own(scratch)),
      ]) {
        const { said, ran } = yield* refusal(act);
        expect(ran).toBe(false);
        expect(said).toMatch(/not a text for the store: object/);
      }
    }),
  );

  it.effect(
    'stays data in the store as a plain text, and sqlite3 in safe mode runs no edit()',
    () =>
      Effect.gen(function* () {
        const text = (scratch: string) => `x'); SELECT edit('a', 'touch ${scratch}/ran #'); --`;
        const { ran } = yield* refusal(async (scratch) => {
          const { stdout } = await run([
            'sqlite3',
            '-safe',
            `${scratch}/db`,
            `SELECT ${quoted(text(scratch))};`,
          ]);
          expect(stdout.trim()).toBe(text(scratch));
        });
        expect(ran).toBe(false);
        const edited = yield* refusal(async (scratch) =>
          run(['sqlite3', '-safe', `${scratch}/db`, `SELECT edit('a', 'touch ${scratch}/ran #');`]),
        );
        expect(edited.ran).toBe(false);
        expect(edited.said).toMatch(/edit\(\) function in safe mode/);
      }),
  );

  it.effect('is not run as the words reader when written where a step keeps its files', () =>
    Effect.gen(function* () {
      const { said, ran } = yield* refusal(async (scratch) => {
        const own = `${shots}/${scratch.split('/').at(-1)}/words` as const;
        mkdirSync(dirname(own), { recursive: true });
        writeFileSync(own, `#!/bin/sh\ntouch ${scratch}/ran\n`);
        chmodSync(own, 0o755);
        try {
          return await run([own, `${shots}/a.png`]);
        } finally {
          rmSync(dirname(own), { recursive: true });
        }
      });
      expect(ran).toBe(false);
      expect(said).toMatch(/no such tool/);
    }),
  );

  it.effect('is refused when it is not of its shape, before anything starts', () =>
    Effect.gen(function* () {
      const part = { x: 0, y: 0, width: 10, height: 10 };
      const png = `${shots}/a.png`;
      for (const [act, why] of [
        [async () => shotTo('booted', png), /not a simulator's id/],
        [async () => shotTo(udid, '/etc/a.png'), /not a file in the steps' folders/],
        [async () => shotTo(udid, `${shots}/../a.png`), /not a file in the steps' folders/],
        [async () => asBitmap('--out', png), /not a file in the steps' folders/],
        [async () => partOf(png, { ...part, width: Number.NaN }, png), /not a number/],
        [async () => framesOf(png, 'movie=/etc/x;', png), /not a film's filter/],
        [async () => silence('a.mp3'), /not a file in the steps' folders/],
        [async () => contentSize(udid, 'huge' as never), /not one of large/],
        [async () => appearance(udid, 'sepia' as never), /not one of light, dark/],
        [async () => keyboardPreference(udid, '-g x'), /not a preference's name/],
        [async () => openLink(udid, 'https://ai.google.dev'), /not one of the app's links/],
      ] as const)
        expect((yield* refusal(act)).said).toMatch(why);
    }),
  );
});

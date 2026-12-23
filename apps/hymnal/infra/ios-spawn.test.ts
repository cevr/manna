/* oxlint-disable effect/noNodeBuiltinImport, effect/noAsyncFunction, effect/noGlobals, effect/noTryCatch -- the simulator tools' own seam: it hands them what a step must not, and looks on disk for what that would have run. */

import { chmodSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { appBuilt, silence } from '../tools/ios-files.ts';
import { asBitmap, framesOf, partOf, shotTo } from '../tools/ios-pictures.ts';
import { shots } from '../tools/ios-shapes.ts';
import { appearance, contentSize, keyboardPreference, openLink } from '../tools/ios-sim.ts';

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

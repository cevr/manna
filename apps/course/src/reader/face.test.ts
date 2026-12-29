import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { Effect, FileSystem, Schema } from 'effect';

import { DEFAULT_FACE, FACES, KeptFace } from './face.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const { css, licence, files } = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    return {
      css: yield* fs.readFileString(`${import.meta.dir}/styles.css`),
      licence: yield* fs.readFileString(`${import.meta.dir}/fonts/OFL.txt`),
      files: yield* fs.readDirectory(`${import.meta.dir}/fonts`),
    };
  }).pipe(Effect.provide(BunServices.layer)),
);

describe('the reader’s typeface', () => {
  const read = Schema.decodeUnknownSync(KeptFace);

  test('is the one kept, and Atkinson Hyperlegible where what is kept is no face', () => {
    expect(['atkinson', 'literata', 'open-sans'].map((kept) => read(kept))).toEqual([
      'atkinson',
      'literata',
      'open-sans',
    ]);
    expect(DEFAULT_FACE).toBe('atkinson');
    expect(
      ['comic-sans', '', 3, false, { face: 'literata' }, []].map((kept) => read(kept)),
    ).toEqual(Array.from({ length: 6 }, () => 'atkinson'));
    expect(Schema.encodeSync(KeptFace)('literata')).toBe('literata');
  });

  test('has its roman and its italic here, declared by its name and named in the licence note', () => {
    const declared = [
      ...css.matchAll(/@font-face \{\s*font-family: '?([^;']+)'?;\s*src: url\(fonts\/([^)]+)\)/g),
    ].map(([, family = '', file = '']) => `${family}: ${file}`);
    const due = Object.values(FACES).flatMap(({ family, files: stem }) =>
      ['roman', 'italic'].map((style) => `${family}: ${stem}-${style}.woff2`),
    );
    expect(declared.toSorted()).toEqual(due.toSorted());
    expect(files.filter((file) => file.endsWith('.woff2')).toSorted()).toEqual(
      due.map((each) => each.split(': ')[1] ?? '').toSorted(),
    );
    for (const { family } of Object.values(FACES))
      expect(licence).toContain(`The ${family} Project Authors`);
  });
});

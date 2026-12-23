import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Path } from 'effect';
import { FetchHttpClient } from 'effect/http';
import { describe, expect, it } from 'effect-bun-test';

import {
  fetchInstruments,
  fetchInstrumentTexts,
  type Lock,
  readLock,
  textsOf,
} from './instruments.js';
import { sha256Hex } from './sfizz.js';
import { STYLE } from './style.js';

const FILES = {
  'Piano.sfz': '#include "Data/region.txt"',
  'Data/region.txt': '<region> key=60 sample=a.flac',
  'Samples/a.flac': 'the sample',
  LICENSE: 'the licence',
};

const lockOf = (files: Readonly<Record<string, string>>): Lock => ({
  instruments: [
    {
      name: 'piano',
      repo: 'o/piano',
      commit: 'c0',
      licence: 'CC0',
      files: Object.entries(files).map(([path, text]) => {
        const bytes = new TextEncoder().encode(text);
        return {
          path,
          url: `https://raw.invalid/${path}`,
          size: bytes.byteLength,
          sha256: sha256Hex(bytes),
        };
      }),
    },
  ],
});

/** A fetch that answers from `files` by path, refuses any other, and keeps the paths asked for. */
const fakeFetch = (files: Readonly<Record<string, string>>) => {
  const asked: Array<string> = [];
  const answer = (input: RequestInfo | URL) => {
    const path = new URL(new Request(input).url).pathname.slice(1);
    asked.push(path);
    const text = files[path];
    if (text === undefined) return Promise.reject(new Error('Unable to connect'));
    return Promise.resolve(new Response(text));
  };
  const fetch = Object.assign(answer, { preconnect: globalThis.fetch.preconnect });
  return { asked, layer: Effect.provideService(FetchHttpClient.Fetch, fetch) };
};

const tempCache = Effect.flatMap(FileSystem.FileSystem, (fs) =>
  fs.makeTempDirectoryScoped({ prefix: 'instruments-' }),
);

describe("the instruments' SFZ text", () => {
  it.scopedLive.layer(BunServices.layer)(
    'is fetched alone, and a full fetch after it keeps it and fetches the rest',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const cache = yield* tempCache;
        const lock = lockOf(FILES);

        const texts = fakeFetch(FILES);
        expect(yield* fetchInstrumentTexts(cache, lock).pipe(texts.layer)).toBe(2);
        expect(texts.asked.toSorted()).toEqual(['Data/region.txt', 'Piano.sfz']);
        expect(
          yield* fs.readFileString(path.join(cache, 'instruments/piano/Data/region.txt')),
        ).toBe(FILES['Data/region.txt']);

        const again = fakeFetch({});
        expect(yield* fetchInstrumentTexts(cache, lock).pipe(again.layer)).toBe(0);
        expect(again.asked).toEqual([]);

        const full = fakeFetch(FILES);
        expect(yield* fetchInstruments(cache, lock).pipe(full.layer)).toBe(2);
        expect(full.asked.toSorted()).toEqual(['LICENSE', 'Samples/a.flac']);
      }),
  );

  it.scopedLive.layer(BunServices.layer)(
    'is refused when its bytes are not the pinned ones, and nothing is written',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const cache = yield* tempCache;
        const wrong = fakeFetch({ 'Piano.sfz': FILES['Piano.sfz'].replace('region', 'regiom') });
        const lock = lockOf({ 'Piano.sfz': FILES['Piano.sfz'] });
        const error = yield* Effect.flip(fetchInstrumentTexts(cache, lock).pipe(wrong.layer));
        expect(error.message).toContain(
          'the bytes from https://raw.invalid/Piano.sfz are not the pinned file',
        );
        expect(yield* fs.readDirectory(cache)).toEqual([]);
      }),
  );

  it.scopedLive.layer(BunServices.layer)('says what to run when it cannot be downloaded', () =>
    Effect.gen(function* () {
      const cache = yield* tempCache;
      const error = yield* Effect.flip(
        fetchInstrumentTexts(cache, lockOf(FILES)).pipe(fakeFetch({}).layer),
      );
      expect(error.message).toContain('Unable to connect');
      expect(error.message).toContain('bun run --cwd packages/hymnal test:slow:render-keys');
    }),
  );

  it.effect.layer(BunServices.layer)(
    'is, of the real lock, every SFZ the style plays and under 50 KB, no sample',
    () =>
      Effect.gen(function* () {
        const { lock } = yield* readLock;
        const files = textsOf(lock).instruments.flatMap(({ name, files: texts }) =>
          texts.map(({ path, size }) => ({ path: `${name}/${path}`, size })),
        );
        const paths = files.map(({ path }) => path);
        for (const { sfz } of STYLE.stems) expect(paths).toContain(sfz);
        expect(paths.filter((path) => path.includes('Samples/'))).toEqual([]);
        expect(files.reduce((sum, { size }) => sum + size, 0)).toBeLessThan(50_000);
      }),
  );
});

import { Effect, FileSystem, Path } from 'effect';

import { generator } from './suite.ts';
import { belowOf, DIMENSIONS } from './vectors-questions.ts';

const MODEL = 'EmbeddingGemma-300M/sentence-embedding/retrieval/256d-mrl/int8-fixed';

/** The fields of an artifact's head, each of which a file may give wrong. */
interface Parts {
  readonly magic: string;
  readonly major: number;
  readonly dimensions: number;
  readonly count: number;
  readonly model: Buffer;
  readonly manifest: Buffer;
}

const file = (over: Partial<Parts>): Buffer => {
  const parts: Parts = {
    magic: 'BVI1',
    major: 1,
    dimensions: DIMENSIONS,
    count: 2,
    model: Buffer.from(MODEL),
    manifest: Buffer.from(GOOD),
    ...over,
  };
  const head = Buffer.alloc(18);
  head.write(parts.magic, 0, 'latin1');
  head.writeUInt16LE(parts.major, 4);
  head.writeUInt16LE(parts.dimensions, 6);
  head.writeUInt32LE(parts.count, 8);
  head.writeUInt16LE(parts.model.length, 12);
  head.writeUInt32LE(parts.manifest.length, 14);
  return Buffer.concat([head, parts.model, parts.manifest, Buffer.alloc(2 * DIMENSIONS, 3)]);
};

const manifestOf = (books: string, ids = '"a","b"') =>
  `{"books":[${books}],"paragraphIds":[${ids}]}`;
const book = (offset: string, count: string, code = '"A"') =>
  `{"bookCode":${code},"offset":${offset},"count":${count}}`;
const GOOD = manifestOf(`${book('0', '1')},${book('1', '1', '"B"')}`);

/** Manifests of two rows, each right or wrong in one way. */
const MANIFESTS = [
  GOOD,
  ` ${GOOD}\n`,
  `\ufeff${GOOD}`,
  `${GOOD},`,
  '',
  'null',
  '[]',
  '{}',
  '{"books":[]}',
  '{"paragraphIds":["a","b"]}',
  manifestOf('', ''),
  manifestOf(''),
  manifestOf(book('0', '2'), ''),
  manifestOf(book('0', '2'), '"a"'),
  manifestOf(book('0', '2'), '"a","b","c"'),
  manifestOf(book('0', '2'), '"a","a"'),
  manifestOf(book('0', '2'), '"a","\\u0061"'),
  manifestOf(book('0', '2'), '"a",""'),
  manifestOf(book('0', '2'), '"a",1'),
  manifestOf(book('0', '2'), '"a",null'),
  manifestOf(book('0', '2'), '"a","b",'),
  manifestOf(book('0', '2'), '"a","\\ud83d\\ude00"'),
  manifestOf(book('0', '2'), '"a","\t"'),
  manifestOf(book('0', '2'), '"a","\\x"'),
  manifestOf(book('0', '2', '""')),
  manifestOf(book('0', '2', 'null')),
  manifestOf(book('0', '3')),
  manifestOf(book('0', '3', '"\\u2028\\"\\u0008é"')),
  manifestOf(book('0', '1')),
  manifestOf(book('1', '1')),
  manifestOf(book('0', '0')),
  manifestOf(`${book('0', '2')},${book('1', '1', '"B"')}`),
  manifestOf(`${book('0', '1')},${book('2', '1', '"B"')}`),
  manifestOf(`${book('1', '1')},${book('0', '1', '"B"')}`),
  manifestOf(`${book('0', '0')},${book('0', '2', '"B"')}`),
  manifestOf(`${book('0', '2')},${book('0', '0', '"B"')}`),
  manifestOf(`${book('0', '2')},${book('2', '0', '"B"')}`),
  manifestOf(`${book('0', '1')},${book('1', '1')}`),
  manifestOf(book('0.0', '2.0')),
  manifestOf(book('0', '2e0')),
  manifestOf(book('0', '0.2e1')),
  manifestOf(book('-0', '2')),
  manifestOf(book('0', '1.5')),
  manifestOf(book('-1', '3')),
  manifestOf(book('0', '-2')),
  manifestOf(book('0', '"2"')),
  manifestOf(book('0', '02')),
  manifestOf(book('0', 'null')),
  manifestOf(book('0', '1e999')),
  manifestOf(book('0', '9007199254740991')),
  manifestOf(book('0', '9007199254740992')),
  manifestOf(book('9007199254740991', '2')),
  '{"extra":{"a":[1,{}]},"books":[{"bookCode":"A","offset":0,"count":2,"title":null}],"paragraphIds":["a","b"]}',
  '{"books":[],"books":[{"bookCode":"A","offset":0,"count":2}],"paragraphIds":[],"paragraphIds":["a","b"]}',
  '{"\\u0062ooks":[{"bookCode":"A","offset":0,"count":1,"count":2}],"paragraphIds":["a","b"]}',
  '{"books":[{"bookCode":"A","offset":0,"count":2}],"paragraphIds":["a","b"],"books":null}',
  '{/**/"books":[],"paragraphIds":[]}',
];

/** Bytes that are not UTF-8, inside an id: each is read as U+FFFD, one for each
 *  piece that a character may start with. */
const BROKEN = [
  '80',
  'c3',
  'e282',
  'f09f98',
  'eda080',
  'c0af',
  'f4908080',
  'e282ff',
  'f09f41',
  'ff',
];

const withBytes = (hex: string, after: string) =>
  Buffer.concat([
    Buffer.from(`{"books":[${book('0', '2')}],"paragraphIds":["a`),
    Buffer.from(hex, 'hex'),
    Buffer.from(`","${after}"]}`),
  ]);

const fixed = (): ReadonlyArray<Buffer> => [
  ...MANIFESTS.map((text) => file({ manifest: Buffer.from(text) })),
  ...BROKEN.flatMap((hex) =>
    ['a\ufffd', 'a\ufffd\ufffd', 'a\ufffd\ufffd\ufffd', 'a\ufffdA'].map((after) =>
      file({ manifest: withBytes(hex, after) }),
    ),
  ),
  ...['BVI2', 'bvi1', '\0\0\0\0', '\xc3\xa9I1', '\xff\xfeI1', '\xef\xbb\xbfB', '"\n\x7f1'].map(
    (magic) => file({ magic }),
  ),
  ...[0, 2, 256, 65_535].map((major) => file({ major })),
  ...[0, 1, 255, 257, 512, 65_535].map((dimensions) => file({ dimensions })),
  ...[0, 1, 3, 2 ** 32 - 1].map((count) => file({ count })),
  ...['', 'other', `${MODEL} `, `\ufeff${MODEL}`, 'é"\\\u2028'].map((model) =>
    file({ model: Buffer.from(model) }),
  ),
  file({ model: Buffer.from([0x61, 0xff, 0xe2, 0x82, 0x62]) }),
  Buffer.alloc(0),
  Buffer.concat([file({}), Buffer.from([0])]),
];

/** Artifacts right and wrong: fixed ones, and for each seed a whole one cut
 *  short, or with one byte before its rows changed. Gives the paths. */
export const files = Effect.fn('files')(function* (
  folder: string,
  seeds: ReadonlyArray<number>,
  each: number,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const whole = file({});
  const drawn = seeds.flatMap((seed) => {
    const { next } = generator(seed);
    const below = belowOf(next);
    return Array.from({ length: each }, (_, i) => {
      if (i % 3 === 0) return whole.subarray(0, below(whole.length));
      const changed = Buffer.from(whole);
      changed[below(whole.length - 2 * DIMENSIONS)] = below(256);
      return changed;
    });
  });
  return yield* Effect.forEach([...fixed(), ...drawn], (bytes, i) => {
    const at = path.join(folder, `file-${i}.bvi`);
    return Effect.as(fs.writeFile(at, bytes), at);
  });
});

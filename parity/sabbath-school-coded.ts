/* oxlint-disable effect/noNodeImports -- the bytes of three codings, whole and broken: Bun and Effect write no zlib format. */
import * as zlib from 'node:zlib';

import type { Answer } from './sabbath-school-replay.ts';

interface Bytes extends Answer {
  readonly body: Uint8Array;
}

const CUTS = 10;

const inChunks = (answer: Bytes): Bytes => ({
  ...answer,
  chunked: true,
  body: Buffer.concat([
    Buffer.from(`${answer.body.length.toString(16)}\r\n`),
    answer.body,
    Buffer.from('\r\n0\r\n\r\n'),
  ]),
});

/** An answer's three endings: its own length, chunks and the last of them, or
 *  the connection's end. */
const ended = (name: string, answer: Bytes) => ({
  [`${name}-length`]: answer,
  [`${name}-chunked`]: inChunks(answer),
  [`${name}-open`]: { ...answer, open: true },
});

const coded = (coding: string, body: Uint8Array): Bytes => ({
  headers: [`Content-Encoding: ${coding}`],
  body,
});

/** Bytes with one of them changed, counted from the end. */
const flipped = (bytes: Uint8Array, back: number): Uint8Array =>
  bytes.with(-back, (bytes.at(-back) ?? 0) ^ 1);

const joined = (...parts: ReadonlyArray<Uint8Array | string>): Uint8Array =>
  Buffer.concat(parts.map((part) => Buffer.from(part)));

/** Answers that hold `whole` in some coding, and what a broken server makes of
 *  them. */
export const codedAnswers = (whole: Uint8Array) => {
  const [gzip, deflate, bare] = [
    zlib.gzipSync(whole),
    zlib.deflateSync(whole),
    zlib.deflateRawSync(whole),
  ];
  const cut = (bytes: Uint8Array, tenths: number) =>
    bytes.subarray(0, Math.floor((bytes.length * tenths) / CUTS));
  return {
    ...ended('gzip', coded('gzip', gzip)),
    ...ended('deflate', coded('deflate', deflate)),
    ...ended('bare', coded('deflate', bare)),
    /** At ten points, from no byte at all to nine tenths. */
    ...Object.fromEntries(
      Array.from({ length: CUTS }, (_, i) =>
        Object.entries(ended(`gzip-cut-${i}`, coded('gzip', cut(gzip, i)))),
      ).flat(),
    ),
    ...ended('gzip-no-trailer', coded('gzip', gzip.subarray(0, -8))),
    ...ended('gzip-one-short', coded('gzip', gzip.subarray(0, -1))),
    ...ended('gzip-checksum', coded('gzip', flipped(gzip, 6))),
    'gzip-size': coded('gzip', flipped(gzip, 2)),
    'gzip-middle': coded('gzip', flipped(gzip, gzip.length >> 1)),
    ...ended('deflate-cut', coded('deflate', cut(deflate, 5))),
    ...ended('bare-cut', coded('deflate', cut(bare, 5))),
    'deflate-no-trailer': coded('deflate', deflate.subarray(0, -4)),
    'deflate-checksum': coded('deflate', flipped(deflate, 1)),
    /** Short of its told length, and of its last chunk. */
    'length-longer': { body: whole, cut: whole.length - 1 },
    'length-longer-gzip': { ...coded('gzip', gzip), cut: gzip.length - 1 },
    'chunk-missing': { ...inChunks(coded('gzip', gzip)), cut: gzip.length + 8 },
    'chunk-cut': { ...inChunks({ body: whole }), cut: 100 },
    ...ended('empty', { body: new Uint8Array() }),
    ...ended('empty-deflate', coded('deflate', new Uint8Array())),
    'empty-member': coded('gzip', zlib.gzipSync('')),
    /** More than the coding. */
    'gzip-two': coded('gzip', joined(gzip, zlib.gzipSync('two'))),
    'gzip-two-cut': coded('gzip', joined(gzip, zlib.gzipSync('two').subarray(0, 12))),
    'gzip-and-text': coded('gzip', joined(gzip, 'text')),
    'gzip-and-0x1f': coded('gzip', joined(gzip, new Uint8Array([0x1f]))),
    'deflate-and-text': coded('deflate', joined(deflate, 'text')),
    'bare-and-text': coded('deflate', joined(bare, 'text')),
    /** Said to be what it is not. */
    'not-gzip': coded('gzip', whole),
    'not-deflate': coded('deflate', gzip),
    ...Object.fromEntries(
      ['x-gzip', 'GZIP', 'identity, gzip', 'gzip,', 'gzip, gzip', 'gzip, odd', 'odd', ''].map(
        (name, i) => [`named-${i}`, coded(name, gzip)] as const,
      ),
    ),
    'named-twice': {
      headers: ['Content-Encoding: identity', 'Content-Encoding: gzip'],
      body: gzip,
    },
    'odd-header': { headers: ['X-Odd: caf\u00e9 "q" \\', 'Content-Encoding: gzip'], body: gzip },
  };
};

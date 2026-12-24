#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { loadFindEncoder, documentMatrix, queryVector } from '@manna/core/find';
import { DOCUMENT_PREFIX, QUERY_PREFIX, QueryEmbedder } from '@manna/core/search';
import { layerBunEmbedder } from '@manna/core/search/bun';
import { Console, Effect, FileSystem, Layer, Path, Schema, Stream } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as Base64 from 'effect/encoding/Base64';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { EMBED_TEXTS } from './embed-texts.ts';
import { gemmaTokenizer, modelsDir } from './embed-tokenizer.ts';

/** The two geometries manna stores: `search` (egw search, a window of 2,048
 *  tokens) and `find` (find and ties, 512, the vector made a unit first). */
const Space = Schema.Literals(['search', 'find']);

/** What the TypeScript embedders give for one text: its tokens in the search
 *  window (find's are the first 512 of them) and an int8 row for each space, in
 *  base64. */
const Recorded = Schema.Struct({
  texts: Schema.String,
  answers: Schema.Array(
    Schema.Struct({
      ids: Schema.Array(Schema.Finite),
      search: Schema.String,
      find: Schema.String,
    }),
  ),
});
const RecordedJson = Schema.fromJsonString(Recorded);

/** One line in and one line out of the Ergo program. */
const Request = Schema.fromJsonString(
  Schema.Struct({
    space: Space,
    role: Schema.Literals(['query', 'document']),
    text: Schema.String,
  }),
);
const Answer = Schema.fromJsonString(
  Schema.Struct({ ids: Schema.Array(Schema.Finite), row: Schema.String }),
);

/** The rows of the Ergo program are not the TypeScript embedders'. */
class RowsDiffer extends Schema.TaggedError<RowsDiffer>()('RowsDiffer', {
  count: Schema.Finite,
}) {
  override get message() {
    return `EMBED EXIT: 1 (${this.count} answers differ)`;
  }
}

/** The Ergo program or the record cannot be compared. */
class NoComparison extends Schema.TaggedError<NoComparison>()('NoComparison', {
  reason: Schema.String,
}) {
  override get message() {
    return `EMBED EXIT: 2 (${this.reason})`;
  }
}

const SEARCH_WINDOW = 2048;
const WINDOW = { search: SEARCH_WINDOW, find: 512 };

const base64 = (row: Int8Array) =>
  Base64.encode(new Uint8Array(row.buffer, row.byteOffset, row.length));

const rowOf = (text: string) =>
  Effect.map(Effect.fromResult(Base64.decode(text)), (raw) => Int8Array.from(raw));

/** What the record was made for: another list of texts needs another record. */
const textsDigest = Effect.sync(() =>
  new Bun.CryptoHasher('sha256')
    .update(EMBED_TEXTS.map(({ role, text }) => `${role} ${text}`).join('\0'))
    .digest('hex'),
);

const recordFile = Effect.map(Path.Path, (path) =>
  path.join(import.meta.dir, 'frozen', 'embed.json'),
);

/** Asks the TypeScript embedders for every text, one at a time as they answer a
 *  search, and keeps the answers. */
const record = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const embedder = yield* QueryEmbedder;
  const encode = yield* loadFindEncoder(yield* modelsDir);
  const tokenizer = yield* gemmaTokenizer;
  const sides = {
    query: {
      prompt: QUERY_PREFIX,
      search: embedder.embedQuery,
      find: (text: string) => queryVector(encode, text),
    },
    document: {
      prompt: DOCUMENT_PREFIX,
      search: embedder.embedDocument,
      find: (text: string) => documentMatrix(encode, [text], () => Effect.void),
    },
  };
  const answers = yield* Effect.forEach(EMBED_TEXTS, ({ role, text }) =>
    Effect.gen(function* () {
      const { prompt, search, find } = sides[role];
      return {
        ids: tokenizer.encode(prompt + text).slice(0, SEARCH_WINDOW),
        search: base64(yield* search(text)),
        find: base64(yield* find(text)),
      };
    }),
  );
  const file = yield* recordFile;
  yield* fs.writeFileString(
    file,
    `${yield* Schema.encodeEffect(RecordedJson)({ texts: yield* textsDigest, answers })}\n`,
  );
  yield* Console.log(`recorded ${answers.length} texts into ${file}`);
});

/** The onnxruntime library that ships beside the TypeScript CLI. */
const libraryFlag = Flag.String('library').pipe(
  Flag.withDefault('packages/cli/data/onnxruntime/libonnxruntime.1.dylib'),
);
const binaryFlag = Flag.String('binary').pipe(Flag.withDefault('bin/manna-embed'));
const recordFlag = Flag.Boolean('record').pipe(
  Flag.withDefault(false),
  Flag.withDescription('Record the TypeScript embedders instead of comparing with them'),
);

/** The Ergo program's answers to the lines of `input`. */
const ask = Effect.fn('ask')(function* (command: readonly string[], input: string) {
  const spawner = yield* ChildProcessSpawner;
  const [program = '', ...args] = command;
  const child = yield* spawner.spawn(
    ChildProcess.make(program, args, {
      stdin: Stream.make(new TextEncoder().encode(input)),
      stderr: 'inherit',
      forceKillAfter: '5 seconds',
    }),
  );
  const out = yield* Stream.mkString(Stream.decodeText(child.stdout));
  const code = Number(yield* child.exitCode);
  if (code !== 0) return yield* NoComparison.make({ reason: `the program exits ${code}` });
  return yield* Effect.forEach(out.trimEnd().split('\n'), (line) =>
    Schema.decodeEffect(Answer)(line),
  );
}, Effect.scoped);

/** How far apart two int8 rows are, in words. */
const distance = (want: Int8Array, got: Int8Array): string => {
  if (want.length !== got.length) return `${got.length} values for ${want.length}`;
  let dot = 0;
  let wants = 0;
  let gots = 0;
  let differing = 0;
  let most = 0;
  want.forEach((value, axis) => {
    const other = got[axis] ?? 0;
    dot += value * other;
    wants += value * value;
    gots += other * other;
    if (value !== other) differing += 1;
    most = Math.max(most, Math.abs(value - other));
  });
  const cosine = dot / Math.sqrt(wants * gots);
  return `${differing} of ${want.length} values, at most ${most} apart, cosine ${cosine.toFixed(6)}`;
};

/** The law: for every text, the Ergo program's tokens and int8 rows are the
 *  recorded ones. */
const compare = Effect.fn('compare')(function* (binary: string, library: string) {
  const fs = yield* FileSystem.FileSystem;
  const recorded = yield* Schema.decodeEffect(RecordedJson)(
    yield* fs.readFileString(yield* recordFile),
  );
  if (recorded.texts !== (yield* textsDigest)) {
    return yield* NoComparison.make({ reason: 'the texts changed since the record was made' });
  }
  const asked = EMBED_TEXTS.flatMap(({ role, text }) => [
    { space: 'search' as const, role, text },
    { space: 'find' as const, role, text },
  ]);
  const lines = yield* Effect.forEach(asked, (request) => Schema.encodeEffect(Request)(request));
  const model = `${yield* modelsDir}/onnx-community/embeddinggemma-300m-ONNX`;
  const answers = yield* ask([binary, library, model], `${lines.join('\n')}\n`);
  if (answers.length !== asked.length) {
    return yield* NoComparison.make({ reason: `${answers.length} answers to ${asked.length}` });
  }
  let differ = 0;
  for (const [at, { space, text }] of asked.entries()) {
    const want = recorded.answers[Math.floor(at / 2)];
    const got = answers[at];
    if (!want || !got) continue;
    const ids = want.ids.slice(0, WINDOW[space]);
    const why: Array<string> = [];
    if (ids.join() !== got.ids.join()) {
      why.push(`${got.ids.length} tokens for ${ids.length}, or others`);
    }
    if (want[space] !== got.row) {
      why.push(distance(yield* rowOf(want[space]), yield* rowOf(got.row)));
    }
    if (why.length === 0) continue;
    differ += 1;
    yield* Console.log(
      `FAIL ${space} text ${Math.floor(at / 2)} "${text.slice(0, 40).replaceAll('\n', ' ')}": ${why.join('; ')}`,
    );
  }
  if (differ > 0) return yield* RowsDiffer.make({ count: differ });
  yield* Console.log(
    `EMBED EXIT: 0 (${EMBED_TEXTS.length} texts, ${asked.length} equal int8 rows)`,
  );
});

Command.make(
  'embed',
  { binary: binaryFlag, library: libraryFlag, record: recordFlag },
  ({ binary, library, record: recording }) =>
    Effect.gen(function* () {
      if (recording) yield* record;
      else yield* compare(binary, library);
    }),
).pipe(
  Command.run({ version: '1' }),
  Effect.provide(Layer.merge(BunServices.layer, layerBunEmbedder)),
  BunRuntime.runMain,
);

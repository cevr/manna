#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  CONTENT_MANIFEST_MAX_BYTES,
  CONTENT_MANIFEST_URL,
  ContentFloor,
  decideUpdate,
  readManifestOver,
} from '@manna/core/content-update';
import { CorpusGeneration } from '@manna/core/corpus-supply';
import { Array as Arr, Console, Effect, FileSystem, Option, Path, Schema } from 'effect';
import { Command } from 'effect/cli';
import { HttpClient, HttpClientError, HttpClientResponse } from 'effect/http';

/** What the web answers at one address. A page that is `broken` ends early. */
interface Page {
  readonly address: string;
  readonly status: number;
  readonly location?: string;
  readonly body: string;
  /** How long the body is, with spaces after it. */
  readonly size?: number;
  readonly broken?: boolean;
}

interface Fixture {
  readonly address: string;
  readonly installed?: number;
  readonly pages: readonly Page[];
}

const HOME = CONTENT_MANIFEST_URL;
const SHA = `sha256:${'0a'.repeat(32)}`;
const ENTRY = {
  revision: 'topics-v2',
  url: 'https://github.com/cevr/manna/releases/download/topics-v2/topics.db',
  sha256: SHA,
  size: 12_345,
  schema_major: 1,
  generation: 7,
};
type Fields = Readonly<Record<string, Schema.Json>>;
const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));
const encodeDecision = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown, { space: 2 }));
const encodeCases = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown, { space: 1 }));
const manifest = (topics: Fields, more: Fields = {}) =>
  encodeJson({ revision: 'r1', artifacts: { topics: { ...ENTRY, ...topics }, ...more } });
const answers = (body: string, status = 200): Fixture => ({
  address: HOME,
  pages: [{ address: HOME, status, body }],
});
const moved = (address: string, location: string, status = 302): Page => ({
  address,
  status,
  location,
  body: '',
});
const at = (path: string) => `https://github.com${path}`;

/** Addresses this build reads, or refuses before it asks. */
const addresses = [
  HOME,
  'https://github.com',
  'HTTPS://GitHub.com/a',
  'https://github.com:443/a',
  '  https://github.com/a\n',
  'https://github.com:444/a',
  'http://github.com/a',
  'https://github.com.example.org/a',
  'https://example.org/github.com',
  'https://github.com@example.org/a',
  '//github.com/a',
  '/a',
  'a',
  '',
  'https://',
  'file:///github.com/a',
].map((address): Fixture => ({
  address,
  pages: ['/', '/a'].map((path) => ({
    address: at(path),
    status: 200,
    body: manifest({}),
  })),
}));

const redirects: readonly Fixture[] = [
  { address: HOME, pages: [moved(HOME, at('/a')), { ...moved(at('/a'), ''), body: 'x' }] },
  ...[at('/a'), '/a', '../../../../../../a', '//github.com/a', at('/a#b')].map((location) => ({
    address: HOME,
    pages: [
      moved(HOME, location),
      ...[at('/a'), at('/a#b')].map((address) => ({ address, status: 200, body: manifest({}) })),
    ],
  })),
  { address: HOME, pages: [moved(HOME, 'https://example.org/a')] },
  { address: HOME, pages: [moved(HOME, 'http://github.com/a')] },
  { address: HOME, pages: [moved(HOME, 'https://github.com:x/a')] },
  { address: HOME, pages: [moved(HOME, HOME, 307)] },
  ...[3, 4].map((hops) => ({
    address: at('/0'),
    pages: [
      ...Array.from({ length: hops }, (_, hop) =>
        moved(at(`/${String(hop)}`), `/${String(hop + 1)}`, 301),
      ),
      { address: at(`/${String(hops)}`), status: 200, body: manifest({}) },
    ],
  })),
];

const bodies: readonly Fixture[] = [
  ...[204, 205, 301, 400, 404, 500].map((status) => answers('', status)),
  answers(manifest({}), 201),
  answers(manifest({}), 404),
  answers(''),
  answers('null'),
  answers('[]'),
  answers('{}'),
  answers('{"revision":"r1"}'),
  answers('{"revision":"","artifacts":{}}'),
  answers('{"revision":"r1","artifacts":[]}'),
  answers('{"revision":"r1","artifacts":null}'),
  answers('{"revision":"r1","artifacts":{}}'),
  answers('{"revision":"r1","artifacts":{},"more":1}'),
  answers('{"revision":"r1","artifacts":{"topics":null}}'),
  answers('{"revision":"r0","revision":"r1","artifacts":{"topics":1},"artifacts":{}}'),
  answers(`${manifest({})} x`),
  answers(` ${manifest({})}\n`),
  answers(manifest({}, { other: 1 })),
  ...['bible', 'vectors', 'webster'].flatMap((name) => [
    answers(manifest({}, { [name]: ENTRY })),
    answers(manifest({}, { [name]: { ...ENTRY, size: 0 } })),
  ]),
  ...[CONTENT_MANIFEST_MAX_BYTES, CONTENT_MANIFEST_MAX_BYTES + 1].map((size) => ({
    address: HOME,
    pages: [{ address: HOME, status: 200, body: manifest({}), size }],
  })),
  { address: HOME, pages: [{ address: HOME, status: 200, body: '{"rev', broken: true }] },
  { address: HOME, pages: [] },
];

/** Changes to one entry, each read on its own. */
const fields: readonly Fields[] = [
  { revision: '' },
  { revision: 1 },
  { url: 'http://github.com/x' },
  { url: 'x' },
  { url: 'https://example.org/x' },
  { url: 'https://' },
  { sha256: SHA.toUpperCase() },
  { sha256: SHA.slice(7) },
  { sha256: `${SHA}0` },
  { sha256: SHA.replace('a', 'g') },
  { size: 0 },
  { size: 1 },
  { size: -1 },
  { size: 1.5 },
  { size: '1' },
  { size: 2 ** 53 },
  { size: 2 ** 53 - 1 },
  { schema_major: 0 },
  { schema_major: 2 },
  { schema_major: -1 },
  { generation: 0 },
  { generation: -1 },
  { generation: 0.5 },
  { more: 1 },
  { revision: 'a "b" é \u2028' },
];

const entries: readonly Fixture[] = [
  ...fields.map((topics) => answers(manifest(topics))),
  answers(manifest({}).replace('12345', '1.2345e4')),
  answers(manifest({}).replace('"revision":"topics-v2",', '')),
  answers(manifest({}).replace('"generation":7', '"generation":null')),
  ...[6, 7, 8].map((installed) => ({ ...answers(manifest({})), installed })),
  { ...answers(manifest({ schema_major: 2 })), installed: 9 },
];

class ConnectionEnded extends Schema.TaggedError<ConnectionEnded>()('ConnectionEnded', {}) {}

const responseOf = (page: Page) => {
  const init = {
    status: page.status,
    headers: Option.match(Option.fromUndefinedOr(page.location), {
      onNone: (): Record<string, string> => ({}),
      onSome: (location) => ({ location }),
    }),
  };
  if ([204, 205].includes(page.status)) return new Response(Option.getOrNull(Option.none()), init);
  if (page.broken === true) {
    const pull = (controller: ReadableStreamDefaultController) =>
      controller.error(ConnectionEnded.make({}));
    return new Response(new ReadableStream({ pull }), init);
  }
  return new Response(page.body.padEnd(page.size ?? 0), init);
};

const web = (pages: readonly Page[]) =>
  HttpClient.make((request) =>
    Option.match(
      Arr.findFirst(pages, ({ address }) => address === new URL(request.url).href),
      {
        onNone: () =>
          Effect.fail(
            new HttpClientError.HttpClientError({
              reason: new HttpClientError.TransportError({ request }),
            }),
          ),
        onSome: (page) => Effect.succeed(HttpClientResponse.fromWeb(request, responseOf(page))),
      },
    ),
  );

const floor = ContentFloor.make({
  pinned: Option.none(),
  pinnedGeneration: Option.none(),
  schemaMajor: 1,
});

const decided = Effect.fn('decided')(function* (fixture: Fixture) {
  const manifestRead = yield* readManifestOver(fixture.address).pipe(
    Effect.provideService(HttpClient.HttpClient, web(fixture.pages)),
  );
  const installed = yield* Schema.decodeUnknownEffect(Schema.OptionFromNullishOr(CorpusGeneration))(
    fixture.installed,
  );
  const decision = decideUpdate({ floor, installed, manifest: manifestRead, corpus: 'topics' });
  return { ...fixture, decision: encodeDecision(decision) };
});

/** Records what the TypeScript reader makes of manifests, addresses and
 *  redirects in ergo/content/testdata/manifest.json, for the port's test
 *  ReadIsTheReference. Nothing is asked over a network. */
const record = Effect.fn('record')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const cases = yield* Effect.forEach([...addresses, ...redirects, ...bodies, ...entries], decided);
  const file = path.join(import.meta.dir, '../ergo/content/testdata/manifest.json');
  yield* fs.writeFileString(file, `${encodeCases(cases)}\n`);
  yield* Console.log(`recorded ${String(cases.length)} manifest decisions into ${file}`);
});

Command.make('manifest-record', {}, record).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);

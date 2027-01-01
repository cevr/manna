/* oxlint-disable effect/noNodeBuiltinImport -- a cut answer and a proxy's whole address need the connection itself. */
import http from 'node:http';

import { Array as Arr, Effect, FileSystem, Path, Predicate, Schema, Semaphore } from 'effect';

import type { Suite } from './suite.ts';

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

/** The library's two hosts. No name server knows them: only the proxy below
 *  answers for them. */
export const API = 'http://api.library.test';
export const AUTH = 'http://sign-in.library.test';

/** What the CLI asked the library, a line for each request, sorted. */
export const ASKED = 'home/asked-the-library';

/** This file is made once a request that is never answered has waited. */
export const HELD = 'home/held';

/** One answer. `json` or `body` is its body; `held` never answers; `cut` ends
 *  the connection in the middle; `wait` is milliseconds before it answers. */
export interface Answer {
  readonly status?: number;
  readonly json?: unknown;
  readonly body?: string | Uint8Array;
  readonly held?: boolean;
  readonly cut?: boolean;
  readonly wait?: number;
}

/** What a library answers by "METHOD address": one answer, or one for each time
 *  that it is asked, the last for every time after. */
export type Library = Readonly<{ [request: string]: Answer | ReadonlyArray<Answer> }>;

const bytesOf = (answer: Answer): Uint8Array => {
  if (Predicate.isUint8Array(answer.body)) return answer.body;
  return new TextEncoder().encode(answer.body ?? encodeJson(answer.json));
};

/** How long a request that is held waits before the world is told: time for the
 *  CLI to write what it has. */
const HOLD = 1500;

/** The library as the CLI's proxy, and variables of an account that is nobody's.
 *  A page that it lacks is a 404 with a body. */
export const serving = (libraryOf: (session: string) => Library): NonNullable<Suite['setup']> =>
  Effect.fn('serving')(function* ({ dir }, session) {
    const library = libraryOf(session);
    const path = yield* Path.Path;
    const fs = yield* FileSystem.FileSystem;
    const write = Effect.runForkWith(yield* Effect.context<FileSystem.FileSystem>());
    const oneWriteAtATime = yield* Semaphore.make(1);
    const asked: Array<string> = [];
    const times = new Map<string, number>();
    const answerTo = (request: string): Answer => {
      const given = Arr.ensure(library[request] ?? { status: 404, json: { detail: 'Not found.' } });
      const at = times.get(request) ?? 0;
      times.set(request, at + 1);
      return given[Math.min(at, given.length - 1)] ?? {};
    };
    const server = http.createServer((request, response) => {
      const chunks: Buffer[] = [];
      request.on('data', (chunk: Buffer) => chunks.push(chunk));
      request.on('end', () => {
        const { headers } = request;
        const what = `${request.method} ${request.url}`;
        asked.push(
          `${encodeJson([what, headers.authorization, headers['user-agent'], headers.accept, headers['content-type'], Buffer.concat(chunks).toString()])}\n`,
        );
        const answer = answerTo(what);
        const respond = () => {
          const bytes = bytesOf(answer);
          response.writeHead(answer.status ?? 200, {
            'content-type': 'application/json',
            'content-length': bytes.length,
          });
          if (answer.cut !== true) return response.end(bytes);
          response.write(bytes.subarray(0, bytes.length / 2), () => request.socket.destroy());
        };
        write(
          Effect.gen(function* () {
            yield* Effect.suspend(() =>
              fs.writeFileString(path.join(dir, ASKED), asked.toSorted().join('')),
            ).pipe(Semaphore.withPermits(oneWriteAtATime, 1));
            if (answer.held === true) {
              yield* Effect.sleep(HOLD);
              return yield* fs.writeFileString(path.join(dir, HELD), '');
            }
            yield* Effect.sleep(answer.wait ?? 0);
            respond();
          }),
        );
      });
    });
    const port = yield* Effect.acquireRelease(
      Effect.callback<number>((resume) => {
        server.listen(0, '127.0.0.1', () => {
          const at = server.address();
          if (Predicate.hasProperty(at, 'port') && Predicate.isNumber(at.port)) {
            resume(Effect.succeed(at.port));
          }
        });
      }),
      () =>
        Effect.sync(() => {
          server.closeAllConnections();
          server.close();
        }),
    );
    return {
      HTTP_PROXY: `http://127.0.0.1:${port}`,
      EGW_API_BASE_URL: API,
      EGW_AUTH_BASE_URL: AUTH,
      EGW_CLIENT_ID: 'nobody',
      EGW_CLIENT_SECRET: 'nothing',
      EGW_SCOPE: 'writings search',
      EGW_USER_AGENT: 'manna-parity/1.0',
    };
  });

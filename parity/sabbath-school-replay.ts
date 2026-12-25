/* oxlint-disable effect/noGlobals, effect/noNodeImports -- sockets below any HTTP server: none of those lets one cut a body or answer a bare CONNECT. */
import * as net from 'node:net';
import * as tls from 'node:tls';

import { Array as Arr, Effect, FileSystem, Option, Path, Predicate, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import type { Suite } from './suite.ts';

/** A recorded answer to one address: its status line and headers, its body (or
 *  the file under `parity/` that holds it, or the address asked for), how long the server waits before it, and how much of the body it sends before it
 *  hangs up (`cut`) or stops with the connection open (`stall`). */
export interface Answer {
  readonly status?: string;
  readonly headers?: ReadonlyArray<string>;
  readonly body?: string | Uint8Array;
  readonly file?: string;
  /** The body is written in chunks, as it stands. */
  readonly chunked?: boolean;
  /** Neither a length nor chunks: the body ends as the connection does. */
  readonly open?: boolean;
  readonly wait?: number;
  readonly cut?: number;
  readonly stall?: number;
}

/** Recorded answers by address, scheme and all. One for `https://host/*` answers
 *  every other address of that host. */
export type Pages = Readonly<{ [address: string]: Answer }>;

/** What was asked for, one address a line, sorted: weeks are fetched together. */
export const REQUESTS = 'home/requests.log';

/** The Bun, Node or `manna-ts` processes that a ported command started. */
export const PROCESSES = 'home/processes.log';

const NOT_RECORDED: Answer = { status: '404 Not Found', body: 'no such page\n' };

const bytesOf = (body: string | Uint8Array): Uint8Array => {
  if (Predicate.isString(body)) return new TextEncoder().encode(body);
  return body;
};

const bodyOf = Effect.fn('bodyOf')(function* ({ body, file }: Answer, address: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  if (Predicate.isNotUndefined(file)) return yield* fs.readFile(path.join(import.meta.dir, file));
  return bytesOf(body ?? `%PDF-1.4 ${address}\n`);
});

const headOf = (answer: Answer, length: number): string =>
  [
    `HTTP/1.1 ${answer.status ?? '200 OK'}`,
    ...Arr.filter(
      ['Transfer-Encoding: chunked', `Content-Length: ${length}`],
      (line) => answer.open !== true && line.startsWith('T') === (answer.chunked === true),
    ),
    'Connection: close',
    ...(answer.headers ?? []),
    '',
    '',
  ].join('\r\n');

/** A certificate for the hosts, made for this run: no key is kept in the
 *  repository. */
const certificate = Effect.fn('certificate')(function* (dir: string, hosts: ReadonlyArray<string>) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const spawner = yield* ChildProcessSpawner;
  const [key, cert] = [path.join(dir, 'replay.key'), path.join(dir, 'replay.pem')];
  const names = hosts.map((host) => `DNS:${host}`).join(',');
  yield* spawner.exitCode(
    ChildProcess.make(
      '/usr/bin/openssl',
      [
        ...['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=replay'],
        ...['-addext', `subjectAltName=${names}`, '-keyout', key, '-out', cert],
      ],
      { forceKillAfter: '5 seconds', stdout: 'ignore', stderr: 'ignore' },
    ),
  );
  return {
    file: cert,
    key: yield* fs.readFileString(key),
    cert: yield* fs.readFileString(cert),
  };
});

const text = <E>(stream: Stream.Stream<Uint8Array, E>) =>
  Stream.mkString(Stream.decodeText(stream));

/** The processes below this one that run Bun, Node or the TypeScript binary,
 *  without a step's own first process: the recorded CLI is Bun itself. A command
 *  handed on is `manna-ts` even as the first. */
export const strangers = Effect.fn('strangers')(function* () {
  const spawner = yield* ChildProcessSpawner;
  const child = yield* spawner.spawn(
    ChildProcess.make('ps', ['-axo', 'pid=,ppid=,comm='], { forceKillAfter: '5 seconds' }),
  );
  const table = yield* text(child.stdout);
  const rows = table.split('\n').flatMap((line) => {
    const [, pid, parent, command] = /^\s*(\d+)\s+(\d+)\s+(.*)$/.exec(line) ?? [];
    return Option.toArray(
      Option.all({
        pid: Option.fromNullishOr(pid),
        parent: Option.fromNullishOr(parent),
        name: Option.map(Option.fromNullishOr(command), (at) => at.slice(at.lastIndexOf('/') + 1)),
      }),
    );
  });
  const parents = new Map(rows.map(({ pid, parent }) => [pid, parent]));
  const own = String(process.pid);
  const below = (pid: string): boolean =>
    pid === own || Option.exists(Option.fromNullishOr(parents.get(pid)), below);
  return rows
    .filter(({ parent }) => below(parent))
    .filter(
      ({ parent, name }) => name === 'manna-ts' || (parent !== own && /^(bun|node)$/.test(name)),
    )
    .map(({ name }) => name);
}, Effect.scoped);

/** Calls back with a request's head once it is whole. */
const onHead = (socket: net.Socket, read: (head: string) => void): void => {
  let head = '';
  const more = (bytes: Buffer) => {
    head += bytes.toString('latin1');
    if (!head.includes('\r\n\r\n')) return;
    socket.off('data', more);
    read(head);
  };
  socket.on('data', more);
  socket.on('error', () => socket.destroy());
};

const listening = (server: net.Server) =>
  Effect.acquireRelease(
    Effect.callback<number>((resume) => {
      server.listen(0, '127.0.0.1', () => {
        const at = server.address();
        if (Predicate.hasProperty(at, 'port') && Predicate.isNumber(at.port)) {
          resume(Effect.succeed(at.port));
        }
      });
    }),
    () => Effect.sync(() => server.close()),
  );

/** A server that is the CLI's proxy: it takes each CONNECT itself, and answers
 *  what is asked inside, or of it for an `http:` address, from `pages`. No
 *  request leaves this machine. */
export const replaying = (pages: Pages): NonNullable<Suite['setup']> =>
  Effect.fn('replaying')(function* ({ dir }) {
    const path = yield* Path.Path;
    const fs = yield* FileSystem.FileSystem;
    const run = Effect.runForkWith(
      yield* Effect.context<ChildProcessSpawner | FileSystem.FileSystem | Path.Path>(),
    );
    const hosts = [...new Set(Object.keys(pages).map((address) => new URL(address).hostname))];
    const made = yield* certificate(dir, hosts);
    const [requests, processes] = [path.join(dir, REQUESTS), path.join(dir, PROCESSES)];
    const asked: Array<string> = [];
    const seen: Array<string> = [];

    const answer = Effect.fn('answer')(function* (address: string, socket: net.Socket) {
      const given =
        pages[address] ?? pages[address.replace(/^(\w+:\/\/[^/]*).*$/, '$1/*')] ?? NOT_RECORDED;
      asked.push(`${address}\n`);
      yield* fs.writeFileString(requests, asked.toSorted().join(''));
      seen.push(...(yield* strangers()).map((name) => `${name}\n`));
      yield* fs.writeFileString(processes, seen.join(''));
      const body = yield* bodyOf(given, address);
      yield* Effect.sleep(given.wait ?? 0);
      const head = new TextEncoder().encode(headOf(given, body.length));
      socket.write(Buffer.concat([head, body.subarray(0, given.cut ?? given.stall)]));
      if (Predicate.isUndefined(given.stall)) socket.end();
    });
    const answering = (scheme: string, socket: net.Socket) => (head: string) => {
      const [, target = ''] = head.split(' ');
      const host = /^host: *([^\r]*)/im.exec(head)?.[1] ?? '';
      const address = target.replace(/^\//, `${scheme}://${host}/`);
      run(Effect.ignore(answer(address, socket)));
    };

    const inside = yield* listening(
      tls.createServer({ key: made.key, cert: made.cert }, (socket) =>
        onHead(socket, answering('https', socket)),
      ),
    );
    const proxy = yield* listening(
      net.createServer((socket) =>
        onHead(socket, (head) => {
          if (!head.startsWith('CONNECT ')) return answering('http', socket)(head);
          const tunnel = net.connect(inside, '127.0.0.1', () => {
            socket.write('HTTP/1.1 200 Connection established\r\n\r\n');
            socket.pipe(tunnel).pipe(socket);
          });
          tunnel.on('error', () => socket.destroy());
          socket.on('close', () => tunnel.destroy());
        }),
      ),
    );
    const address = `http://127.0.0.1:${proxy}`;
    return {
      HTTP_PROXY: address,
      HTTPS_PROXY: address,
      NODE_EXTRA_CA_CERTS: made.file,
      CURL_CA_BUNDLE: made.file,
    };
  });

/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noTryCatch -- a host boundary: the test listens on real ports and spawns real processes, as the drive it checks does. */

/**
 * The drive's own servers (`tools/own-server.ts`): a port something already
 * listens on is refused before anything is spawned, the refusal naming the
 * listener's pid and directory; a spawned server is driven only once its
 * listener is in the spawned process tree, and stopping it frees the port; a
 * server that exits before serving fails the start.
 */
import { describe, expect, test } from 'bun:test';

import { type Own, start, stop, taken, tree } from '../tools/own-server.ts';

const freePort = () => {
  const probe = Bun.serve({ port: 0, hostname: '127.0.0.1', fetch: () => new Response('') });
  const port = probe.port ?? 0;
  void probe.stop(true);
  return port;
};

describe('own-server', () => {
  test.concurrent('a port that already answers is refused, naming its pid and directory', async () => {
    const other = Bun.serve({ port: 0, hostname: '127.0.0.1', fetch: () => new Response('') });
    const port = other.port ?? 0;
    const line = `port ${port} already answers: pid ${process.pid}, cwd ${process.cwd()}`;
    try {
      const spawned: Array<Own> = [];
      await expect(
        start(['/bin/sleep', '5'], '/', port, (own) => spawned.push(own)),
      ).rejects.toThrow(line);
      expect(spawned).toEqual([]);
    } finally {
      await other.stop(true);
    }
  });

  test.concurrent('a server it spawns is driven once it listens, and stopping its tree frees the port', async () => {
    const port = freePort();
    const serve = `Bun.serve({ port: ${port}, hostname: '127.0.0.1', fetch: () => new Response('ok') })`;
    const own = await start(
      ['/bin/sh', '-c', '"$0" -e "$1"; exit $?', process.execPath, serve],
      '/',
      port,
      () => {},
    );
    expect((await tree(own.child.pid)).has(process.pid)).toBe(false);
    await stop(own);
    expect(await taken(port)).toBeUndefined();
  });

  test.concurrent('a server that exits before it serves fails the start', async () => {
    const port = freePort();
    await expect(start(['/usr/bin/false'], '/', port, () => {})).rejects.toThrow(
      `the server for port ${port} (/usr/bin/false) exited before it served`,
    );
  });

  test.concurrent('a process tree holds its root and its descendants only', async () => {
    expect((await tree(process.ppid)).has(process.pid)).toBe(true);
    expect((await tree(process.pid)).has(process.ppid)).toBe(false);
  });
});

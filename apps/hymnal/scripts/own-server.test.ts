/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noTryCatch, effect/noNewPromise -- a host boundary: the test listens on real ports and spawns real processes, as the drive it checks does. */

/**
 * The drive's own servers (`tools/own-server.ts`): a port something already
 * listens on is refused before anything is spawned, the refusal naming the
 * listener's pid and directory; a spawned server is driven only once it
 * listens on exactly its host and every listener on its port is in the
 * spawned process tree, at the start and at each later check; stopping it
 * frees the port; a server that exits before serving fails the start;
 * stopping ends the server's process group, a listener and a process deeper
 * in the tree included, and no process outside it, a look-alike or one that
 * left the group included.
 */
import { describe, expect, test } from 'bun:test';

import { check, type Own, start, stop, taken } from '../tools/own-server.ts';

const freePort = () => {
  const probe = Bun.serve({ port: 0, hostname: '127.0.0.1', fetch: () => new Response('') });
  const port = probe.port ?? 0;
  void probe.stop(true);
  return port;
};

const serving = (port: number, hostname: string) => [
  '/bin/sh',
  '-c',
  '"$0" -e "$1"; exit $?',
  process.execPath,
  `Bun.serve({ port: ${port}, hostname: '${hostname}', fetch: () => new Response('ok') })`,
];

/** Whether `pid` still runs: `ps` lists it and it is not a zombie. */
const runs = (pid: number) => {
  const stat = Bun.spawnSync(['ps', '-o', 'stat=', '-p', String(pid)])
    .stdout.toString()
    .trim();
  return stat !== '' && !stat.startsWith('Z');
};

const refusal = (port: number, hostname: string) =>
  `port ${port} already answers: pid ${process.pid}, cwd ${process.cwd()} (on ${hostname}:${port})`;

describe('own-server', () => {
  test.concurrent('a port that already answers is refused, naming its pid and directory', async () => {
    const other = Bun.serve({ port: 0, hostname: '127.0.0.1', fetch: () => new Response('') });
    const port = other.port ?? 0;
    try {
      const spawned: Array<Own> = [];
      await expect(
        start(['/bin/sleep', '5'], '/', port, (own) => spawned.push(own)),
      ).rejects.toThrow(refusal(port, '127.0.0.1'));
      expect(spawned).toEqual([]);
    } finally {
      await other.stop(true);
    }
  });

  test.concurrent('a process outside the spawned tree that answers after the spawn is refused', async () => {
    const port = freePort();
    const others: Array<ReturnType<typeof Bun.serve>> = [];
    const spawned: Array<Own> = [];
    try {
      await expect(
        start(['/bin/sleep', '5'], '/', port, (own) => {
          spawned.push(own);
          others.push(Bun.serve({ port, hostname: '127.0.0.1', fetch: () => new Response('') }));
        }),
      ).rejects.toThrow(`${refusal(port, '127.0.0.1')}, not the server this drive started`);
    } finally {
      await Promise.all([
        ...spawned.map((own) => stop(own)),
        ...others.map((other) => other.stop(true)),
      ]);
    }
  });

  test.concurrent('a server it spawns is driven while the port is its alone, and stopping its tree frees the port', async () => {
    const port = freePort();
    const own = await start(serving(port, '127.0.0.1'), '/', port, () => {});
    const other = Bun.serve({ port, hostname: '0.0.0.0', fetch: () => new Response('') });
    try {
      await expect(check(own)).rejects.toThrow(
        `${refusal(port, '*')}, not the server this drive started`,
      );
    } finally {
      await other.stop(true);
      await stop(own);
    }
    expect(await taken(port)).toBeUndefined();
  });

  test.concurrent('a server on the wildcard, which a later 127.0.0.1 bind would shadow, is refused', async () => {
    const port = freePort();
    const spawned: Array<Own> = [];
    try {
      await expect(
        start(serving(port, '0.0.0.0'), '/', port, (own) => spawned.push(own)),
      ).rejects.toThrow(`listens on *:${port}, not on 127.0.0.1:${port}`);
    } finally {
      await Promise.all(spawned.map((own) => stop(own)));
    }
  });

  test.concurrent('a server that exits before it serves fails the start', async () => {
    const port = freePort();
    await expect(start(['/usr/bin/false'], '/', port, () => {})).rejects.toThrow(
      `the server for port ${port} (/usr/bin/false) exited before it served`,
    );
  });

  test.concurrent('stopping ends its whole process group, deeper processes included, and nothing outside it', async () => {
    const port = freePort();
    const pids = `${Bun.env['TMPDIR'] ?? '/tmp'}/own-server-test-${process.pid}-${port}.pids`;
    const script = [
      "const inGroup = Bun.spawn(['sleep', '300']);",
      "const outside = Bun.spawn(['sleep', '300'], { detached: true });",
      `require('node:fs').writeFileSync('${pids}', \`\${process.pid} \${inGroup.pid} \${outside.pid}\`);`,
      `Bun.serve({ port: ${port}, hostname: '127.0.0.1', fetch: () => new Response('ok') });`,
    ].join(' ');
    const lookAlike = Bun.spawn(['sleep', '300']);
    const spawned: Array<Own> = [];
    try {
      const own = await start(
        [
          '/bin/sh',
          '-c',
          '/bin/sh -c "$2" "$0" "$1" "$2"; exit $?',
          process.execPath,
          script,
          `/bin/sh -c '"$0" -e "$1"; exit $?' "$0" "$1"; exit $?`,
        ],
        '/',
        port,
        (started) => spawned.push(started),
      );
      const [listener = 0, inGroup = 0, outside = 0] = (await Bun.file(pids).text())
        .split(' ')
        .map(Number);
      await stop(own);
      expect([runs(listener), runs(inGroup), runs(outside), runs(lookAlike.pid)]).toEqual([
        false,
        false,
        true,
        true,
      ]);
    } finally {
      await Promise.all(spawned.map((own) => stop(own)));
      const outside = Number(
        (
          await Bun.file(pids)
            .text()
            .catch(() => '')
        ).split(' ')[2],
      );
      for (const pid of [lookAlike.pid, outside].filter((pid) => pid > 0))
        try {
          process.kill(pid, 'SIGTERM');
        } catch {}
      await Bun.file(pids)
        .delete()
        .catch(() => {});
    }
  });
});

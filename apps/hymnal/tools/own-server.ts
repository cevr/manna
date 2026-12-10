/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary, effect/noTryCatch, effect/noNewPromise -- a host boundary: it reads the host's listeners and processes through lsof and ps and signals the processes a drive started, as tools/web-parity.ts drives its servers. */

/**
 * The servers a drive starts, and only those. `start` refuses a port that
 * already answers, naming each listener's pid and working directory, spawns
 * the server in a process group of its own (a terminal's Ctrl-C reaches only
 * the drive, which ends it) bound to one host, and returns once the server
 * answers there and `check` holds: every listener on the port is the spawned
 * process or one of its descendants, and one of them listens on exactly
 * `host:port`, so a later, more specific bind by another process cannot take
 * the drive's requests. `watch` repeats `check` while the drive runs;
 * `stop` ends the server's process group and tree. An answer on a port says
 * nothing of whose server it is: a leftover server of another workspace
 * answers as well. The listeners are read through `lsof`; without it the
 * drive fails rather than trust a port.
 */

import type { Subprocess } from 'bun';

export interface Listener {
  readonly pid: number;
  readonly addresses: ReadonlyArray<string>;
}

export interface Own {
  readonly port: number;
  readonly host: string;
  readonly child: Subprocess;
}

/**
 * The output lines of `argv`, run to its end with `spawnSync`: an async
 * spawn's stdout read can wait forever when Bun loses the pipe's end, as it
 * does with several spawns at once.
 */
const lines = (argv: ReadonlyArray<string>) =>
  Bun.spawnSync([...argv], { stdout: 'pipe', stderr: 'ignore' })
    .stdout.toString()
    .split('\n');

/** Each process listening on TCP `port`, with the addresses it listens on. */
export const listeners = async (port: number): Promise<ReadonlyArray<Listener>> => {
  const byPid = new Map<number, Array<string>>();
  let pid = 0;
  for (const line of lines(['lsof', '-nPbw', `-iTCP:${port}`, '-sTCP:LISTEN', '-Fpn'])) {
    if (line.startsWith('p')) {
      pid = Number(line.slice(1));
      byPid.set(pid, byPid.get(pid) ?? []);
    }
    if (line.startsWith('n')) byPid.get(pid)?.push(line.slice(1));
  }
  return [...byPid].map(([pid, addresses]) => ({ pid, addresses }));
};

const cwdOf = async (pid: number) =>
  lines(['lsof', '-bw', '-a', '-p', String(pid), '-d', 'cwd', '-Fn'])
    .find((l) => l.startsWith('n'))
    ?.slice(1) ?? 'unknown';

/** Whether a TCP connection to `host:port` is accepted within `withinMs`. */
export const answers = (port: number, host = '127.0.0.1', withinMs = 1000): Promise<boolean> =>
  Promise.race([
    Bun.connect({ hostname: host, port, socket: { data() {} } }).then(
      (socket) => {
        socket.end();
        return true;
      },
      () => false,
    ),
    Bun.sleep(withinMs).then(() => false),
  ]);

/** Every process: its parent, its group and whether it still runs (a zombie does not). */
const processes = () =>
  lines(['ps', '-A', '-o', 'pid=,ppid=,pgid=,stat=']).flatMap((line) => {
    const [pid, ppid, pgid, stat] = line.trim().split(/\s+/);
    if (stat === undefined) return [];
    return [
      { pid: Number(pid), ppid: Number(ppid), pgid: Number(pgid), running: !stat.startsWith('Z') },
    ];
  });

const treeIn = (all: ReturnType<typeof processes>, root: number): ReadonlySet<number> => {
  const children = new Map<number, Array<number>>();
  for (const { pid, ppid } of all) children.set(ppid, [...(children.get(ppid) ?? []), pid]);
  const seen = new Set<number>([root]);
  const queue = [root];
  for (let pid = queue.pop(); pid !== undefined; pid = queue.pop())
    for (const child of children.get(pid) ?? [])
      if (!seen.has(child)) {
        seen.add(child);
        queue.push(child);
      }
  return seen;
};

/** `root` and every process descended from it. */
export const tree = async (root: number): Promise<ReadonlySet<number>> => treeIn(processes(), root);

const named = async (port: number, found: ReadonlyArray<Listener>) =>
  found.length === 0
    ? `port ${port} already answers: pid unknown (lsof shows no listener: another user's, or gone), cwd unknown`
    : (
        await Promise.all(
          found.map(
            async (l) =>
              `port ${port} already answers: pid ${l.pid}, cwd ${await cwdOf(l.pid)} (on ${l.addresses.join(', ')})`,
          ),
        )
      ).join('\n');

/**
 * The line naming what answers on 127.0.0.1:`port`, or undefined when
 * nothing does. What does not answer there cannot take a drive's requests,
 * which go to 127.0.0.1; a listener on another address is refused by
 * `check` once the server is up. The listeners are read after the connect,
 * so one that binds between the two is named.
 */
export const taken = async (port: number): Promise<string | undefined> =>
  (await answers(port)) ? await named(port, await listeners(port)) : undefined;

/**
 * Whether `own`'s server listens yet; throws when a listener on its port is
 * outside its process tree, or when its server listens but not on exactly
 * `host:port`.
 */
export const check = async (own: Own): Promise<boolean> => {
  const found = await listeners(own.port);
  if (found.length === 0) return false;
  const ours = found.every((l) => l.pid === own.child.pid)
    ? new Set([own.child.pid])
    : await tree(own.child.pid);
  const foreign = found.filter((l) => !ours.has(l.pid));
  if (foreign.length > 0)
    throw new Error(
      `${await named(own.port, foreign)}, not the server this drive started (pid ${own.child.pid})`,
    );
  const at = `${own.host}:${own.port}`;
  if (!found.some((l) => l.addresses.includes(at)))
    throw new Error(
      `the server this drive started (pid ${own.child.pid}) listens on ${found.flatMap((l) => l.addresses).join(', ')}, not on ${at}`,
    );
  return true;
};

/**
 * Spawn `argv` in `cwd` to serve on `host:port` and wait until it does:
 * refused when the port answers first; once `host:port` answers, `check`
 * must hold, else it fails, as it does when the server exits first or does
 * not answer within `waitMs`. `started`
 * receives the server as soon as it is spawned, so the caller can end it on
 * any exit path. `env` is added to the server's environment.
 */
export const start = async (
  argv: ReadonlyArray<string>,
  cwd: string,
  port: number,
  started: (own: Own) => void,
  {
    host = '127.0.0.1',
    env = {},
    waitMs = 30_000,
  }: {
    readonly host?: string;
    readonly env?: Readonly<Record<string, string>>;
    readonly waitMs?: number;
  } = {},
): Promise<Own> => {
  const held = await taken(port);
  if (held !== undefined) throw new Error(`${held}; a drive serves only a server it starts`);
  const child = Bun.spawn([...argv], {
    cwd,
    env: { ...Bun.env, ...env },
    stdout: 'ignore',
    stderr: 'ignore',
    detached: true,
  });
  const own = { port, host, child };
  started(own);
  const end = Date.now() + waitMs;
  while (Date.now() < end) {
    await Promise.race([child.exited, Bun.sleep(25)]);
    if (child.exitCode !== null || child.signalCode !== null)
      throw new Error(`the server for port ${port} (${argv.join(' ')}) exited before it served`);
    if (!(await answers(port, host))) continue;
    if (await check(own)) return own;
    throw new Error(
      `${await named(port, [])}, not the server this drive started (pid ${child.pid})`,
    );
  }
  throw new Error(
    `the server for port ${port} (${argv.join(' ')}) did not serve within ${waitMs} ms`,
  );
};

/**
 * Run `check` on `own` every `everyMs` until the returned function is
 * called; the first time it throws, `failed` gets its message and the
 * watch ends.
 */
export const watch = (
  own: Own,
  failed: (message: string) => void,
  everyMs = 2000,
): (() => void) => {
  let on = true;
  const tick = async () => {
    try {
      await check(own);
    } catch (error) {
      if (on) failed(error instanceof Error ? error.message : String(error));
      return;
    }
    if (on) timer = setTimeout(tick, everyMs);
  };
  let timer = setTimeout(tick, everyMs);
  return () => {
    on = false;
    clearTimeout(timer);
  };
};

/** Of `pids`, those still running, and whether any process of `group` still runs. */
const running = (all: ReturnType<typeof processes>, pids: ReadonlyArray<number>, group: number) => {
  const live = all.filter((p) => p.running);
  return {
    pids: pids.filter((pid) => live.some((p) => p.pid === pid)),
    grouped: live.some((p) => p.pgid === group),
  };
};

const signal = (pids: Iterable<number>, sig: NodeJS.Signals) => {
  for (const pid of pids)
    try {
      process.kill(pid, sig);
    } catch {}
};

/**
 * End `own`'s process group (a process it spawns later included) and its
 * process tree (one that left the group included): SIGTERM, and SIGKILL to
 * whatever still runs after `graceMs`. It waits on the processes
 * themselves, not on the child's exit event, which Bun can miss for a
 * detached child.
 */
export const stop = async (own: Own, graceMs = 5000): Promise<void> => {
  const group = own.child.pid;
  const pids = [...treeIn(processes(), own.child.pid)];
  signal([-group, ...pids], 'SIGTERM');
  for (const end = Date.now() + graceMs; Date.now() < end;) {
    await Bun.sleep(25);
    const left = running(processes(), pids, group);
    if (left.pids.length === 0 && !left.grouped) return;
  }
  const left = running(processes(), pids, group);
  signal([...(left.grouped ? [-group] : []), ...left.pids], 'SIGKILL');
};

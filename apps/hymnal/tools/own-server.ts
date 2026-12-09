/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary, effect/noTryCatch, effect/noNewPromise -- a host boundary: it reads the host's listeners and processes through lsof and ps and signals the processes a drive started, as tools/web-parity.ts drives its servers. */

/**
 * The servers a drive starts, and only those: `start` refuses a port that
 * already answers, naming each listener's pid and working directory, and
 * returns only once the port's every listener is the spawned process or one of
 * its descendants; `stop` ends its process group and tree. An answer on a
 * port says nothing of whose server it is: a leftover server of another
 * workspace answers as well. The server runs in a process group of its own,
 * so a terminal's Ctrl-C reaches only the drive, which ends it. The listeners
 * are read through `lsof`; without it the drive fails rather than trust a
 * port.
 */

import type { Subprocess } from 'bun';

export interface Listener {
  readonly pid: number;
  readonly cwd: string;
}

export interface Own {
  readonly port: number;
  readonly child: Subprocess;
}

const lines = async (argv: ReadonlyArray<string>) => {
  const child = Bun.spawn([...argv], { stdout: 'pipe', stderr: 'ignore' });
  return (await new Response(child.stdout).text()).split('\n');
};

/** Each process listening on TCP `port`, on any address, with its working directory. */
export const listeners = async (port: number): Promise<ReadonlyArray<Listener>> => {
  const found = await lines(['lsof', '-nP', `-iTCP:${port}`, '-sTCP:LISTEN', '-Fp']);
  const pids = [...new Set(found.filter((l) => l.startsWith('p')).map((l) => Number(l.slice(1))))];
  return Promise.all(
    pids.map(async (pid) => ({
      pid,
      cwd:
        (await lines(['lsof', '-a', '-p', String(pid), '-d', 'cwd', '-Fn']))
          .find((l) => l.startsWith('n'))
          ?.slice(1) ?? 'unknown',
    })),
  );
};

/** Whether a TCP connection to `port` on 127.0.0.1 is accepted. */
export const answers = async (port: number): Promise<boolean> => {
  try {
    const socket = await Bun.connect({ hostname: '127.0.0.1', port, socket: { data() {} } });
    socket.end();
    return true;
  } catch {
    return false;
  }
};

/** `root` and every process descended from it. */
export const tree = async (root: number): Promise<ReadonlySet<number>> => {
  const children = new Map<number, Array<number>>();
  for (const line of await lines(['ps', '-A', '-o', 'pid=,ppid='])) {
    const [pid, ppid] = line.trim().split(/\s+/).map(Number);
    if (pid === undefined || ppid === undefined || Number.isNaN(pid)) continue;
    children.set(ppid, [...(children.get(ppid) ?? []), pid]);
  }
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

const named = (port: number, found: ReadonlyArray<Listener>) =>
  found.length === 0
    ? `port ${port} already answers: pid unknown (another user's), cwd unknown`
    : found.map((l) => `port ${port} already answers: pid ${l.pid}, cwd ${l.cwd}`).join('\n');

/** The line naming what holds `port`, or undefined when nothing listens or answers there. */
export const taken = async (port: number): Promise<string | undefined> => {
  const found = await listeners(port);
  if (found.length > 0 || (await answers(port))) return named(port, found);
  return undefined;
};

/**
 * Spawn `argv` in `cwd` to serve on `port` and wait until it does: refused
 * when the port answers first, failed when the server exits or a listener
 * outside its process tree takes the port, or when it does not answer within
 * `waitMs`. `started` receives the server as soon as it is spawned, so the
 * caller can end it on any exit path.
 */
export const start = async (
  argv: ReadonlyArray<string>,
  cwd: string,
  port: number,
  started: (own: Own) => void,
  waitMs = 30_000,
): Promise<Own> => {
  const held = await taken(port);
  if (held !== undefined) throw new Error(`${held}; a drive serves only a server it starts`);
  const child = Bun.spawn([...argv], { cwd, stdout: 'ignore', stderr: 'ignore', detached: true });
  const own = { port, child };
  started(own);
  for (
    const end = Date.now() + waitMs;
    Date.now() < end;
    await Promise.race([child.exited, Bun.sleep(100)])
  ) {
    if (child.exitCode !== null || child.signalCode !== null)
      throw new Error(`the server for port ${port} (${argv.join(' ')}) exited before it served`);
    const found = await listeners(port);
    if (found.length === 0) continue;
    const ours = await tree(child.pid);
    const foreign = found.filter((l) => !ours.has(l.pid));
    if (foreign.length > 0)
      throw new Error(
        `${named(port, foreign)}, not the server this drive started (pid ${child.pid})`,
      );
    if (await answers(port)) return own;
  }
  throw new Error(
    `the server for port ${port} (${argv.join(' ')}) did not serve within ${waitMs} ms`,
  );
};

const alive = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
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
 * whatever is left after `graceMs`.
 */
export const stop = async (own: Own, graceMs = 5000): Promise<void> => {
  const pids = [-own.child.pid, ...(await tree(own.child.pid))];
  signal(pids, 'SIGTERM');
  for (const end = Date.now() + graceMs; Date.now() < end; await Bun.sleep(50))
    if (!pids.some(alive)) break;
  signal(pids.filter(alive), 'SIGKILL');
  await own.child.exited;
};

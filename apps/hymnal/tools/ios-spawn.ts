/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noRuntimeTypeof, effect/noNewPromise -- the one place the simulator tools start a process, a host boundary. */

import { muteDoor } from './ios-mute';

/** The tools the listed modules run. */
const tools = [
  'agent-device',
  'bun',
  'ffmpeg',
  'idb',
  'openssl',
  'plutil',
  'sim-mute',
  'sips',
  'sqlite3',
  'xattr',
  'xcrun',
] as const;

/** One of the listed tools, or the words reader built in its own place. */
type Program = (typeof tools)[number] | `${string}/words`;
type Argv = readonly [Program, ...ReadonlyArray<string>];

/** The environment as this module loaded, before any step ran: each tool is found on its `PATH` once, and runs with it. */
const atLoad = { ...Bun.env };
const home = new URL('..', import.meta.url).pathname;
/** The folder of the words reader's source and program: the app's own ignored cache, outside every folder a step keeps files in. Not exported, so no step can import it; `tools/ios-words.ts` names the same one, and a program built elsewhere is no tool here. */
const readerPlace = new URL('../node_modules/.cache/ios-words', import.meta.url).pathname;
const reader = `${readerPlace}/words`;
/** The mute's own tool, in the package that owns it, never one on `PATH`. */
const muter = new URL('../../../packages/sim/sim-mute/sim-mute', import.meta.url).pathname;
const found = new Map<string, string | null>([
  ...tools.map((tool) => [tool, Bun.which(tool, { PATH: atLoad['PATH'] ?? '' })] as const),
  [reader, reader],
  ['sim-mute', muter],
]);

/** Each signal that stops a run, and the code the run then exits with. */
const stops = [
  ['SIGHUP', 129],
  ['SIGINT', 130],
  ['SIGTERM', 143],
] as const;

/** Starts the program at `argv`'s first name as it was found at load. */
const spawned = ([program = '', ...args]: ReadonlyArray<string>) =>
  Bun.spawn([found.get(program) ?? program, ...args], {
    stdout: 'pipe',
    stderr: 'pipe',
    env: atLoad,
    cwd: home,
  });

const door = muteDoor(async (argv) => ({ exitCode: await spawned(argv).exited }));
/** What a command of a stopped run answers: nothing, so no step goes on or fails while the run ends. */
const stopped = new Promise<never>(() => {});
const watching = { end: false };
/** From the first hold on, a signal that stops the run ends its simulator and then its mute, and a run that ends any other way asks for the mute's end, which a simulator still booted keeps. */
const watchEnd = () => {
  if (watching.end) return;
  watching.end = true;
  for (const [signal, code] of stops)
    process.on(signal, () => void door.end().finally(() => process.exit(code)));
  process.on('exit', () => {
    for (const simulator of door.left()) Bun.spawnSync([muter, 'release', simulator]);
  });
};

/**
 * Starts `argv` as an array of texts, never through a shell: its program by
 * the path found at load, its environment as it was then, in this app's
 * folder. Throws before anything starts when `PATH` has changed since, when
 * the program is not one of the tools, when an argument is not a plain
 * text, or when it reaches a simulator not yet held muted (`ios-mute.ts`).
 */
export const start = ([program, ...args]: Argv) => {
  if (Bun.env['PATH'] !== atLoad['PATH'])
    throw new Error(`PATH changed since the tools were found, so ${program} is not started`);
  const path = found.get(program);
  if (!path) throw new Error(`no such tool: ${program}`);
  if (args.some((arg) => typeof arg !== 'string' || arg.includes('\0')))
    throw new Error(`not plain arguments to ${program}`);
  if (program === 'sim-mute') watchEnd();
  door.admit([program, ...args]);
  return spawned([program, ...args]);
};

/** Runs `argv` to its end and answers what it printed and its exit code. */
export const tried = async (argv: Argv) => {
  if (door.ending()) await stopped;
  const started = start(argv);
  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(started.stdout).text(),
    new Response(started.stderr).text(),
    started.exited,
  ]);
  door.ended(argv, exitCode);
  if (door.ending()) await stopped;
  return { stdout, stderr, exitCode };
};

/** Runs `argv` as `tried` does, and throws when it fails. */
export const run = async (argv: Argv) => {
  const answer = await tried(argv);
  if (answer.exitCode !== 0)
    throw new Error(
      `${argv.slice(0, 3).join(' ')} exited ${answer.exitCode}: ${answer.stderr.slice(0, 300)}`,
    );
  return answer;
};

/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noRuntimeTypeof, effect/noNewPromise -- the one place the simulator tools start a process, a host boundary. */

/** The tools the listed modules run. */
const tools = [
  'agent-device',
  'bun',
  'ffmpeg',
  'idb',
  'openssl',
  'plutil',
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
const found = new Map<string, string | null>([
  ...tools.map((tool) => [tool, Bun.which(tool, { PATH: atLoad['PATH'] ?? '' })] as const),
  [reader, reader],
]);

/**
 * Starts `argv` as an array of texts, never through a shell: its program by
 * the path found at load, its environment as it was then, in this app's
 * folder. Throws before anything starts when `PATH` has changed since, when
 * the program is not one of the tools, or when an argument is not a plain
 * text.
 */
export const start = ([program, ...args]: Argv) => {
  if (Bun.env['PATH'] !== atLoad['PATH'])
    throw new Error(`PATH changed since the tools were found, so ${program} is not started`);
  const path = found.get(program);
  if (!path) throw new Error(`no such tool: ${program}`);
  if (args.some((arg) => typeof arg !== 'string' || arg.includes('\0')))
    throw new Error(`not plain arguments to ${program}`);
  return Bun.spawn([path, ...args], {
    stdout: 'pipe',
    stderr: 'pipe',
    env: atLoad,
    cwd: home,
  });
};

/** Runs `argv` to its end and answers what it printed and its exit code. */
export const tried = async (argv: Argv) => {
  const started = start(argv);
  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(started.stdout).text(),
    new Response(started.stderr).text(),
    started.exited,
  ]);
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

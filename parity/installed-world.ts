import { Array as Arr, Effect, FileSystem, Path, Schema } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import type { World } from './suite.ts';
import { root } from './world.ts';

/** A line of the shell that failed, with what it said. */
export class LineFailed extends Schema.TaggedError<LineFailed>()('LineFailed', {
  line: Schema.String,
  said: Schema.String,
}) {
  override get message() {
    return `${this.line}\n${this.said}`;
  }
}

/** What a script prints, given its arguments as `$1`, `$2` and so on. */
export const shell = Effect.fn('shell')(function* (
  script: string,
  args: ReadonlyArray<string>,
  env: { readonly [name: string]: string } = {},
) {
  const spawner = yield* ChildProcessSpawner;
  const said = yield* spawner.string(
    ChildProcess.make('/bin/sh', ['-c', `{ ${script}\n} 2>&1; echo " exit $?"`, 'sh', ...args], {
      env,
      extendEnv: true,
      stdin: 'ignore',
      forceKillAfter: '5 seconds',
    }),
  );
  const at = said.lastIndexOf(' exit ');
  if (said.slice(at) !== ' exit 0\n') return yield* LineFailed.make({ line: script, said });
  return said.slice(0, at);
});

/** The TypeScript side of a world. `compiled` is a clone of the binary with the
 *  files its build stages beside it. `logging` stands in its place, answers
 *  nothing, and writes each command line that reaches it into a file. */
export type Original =
  | { readonly kind: 'compiled' }
  | { readonly kind: 'logging'; readonly log: string };

/** A checkout's CLI folder with its binary, and a folder of links with a
 *  `manna` that leads to it, as a person has them. The gap and the quote are
 *  what a path may hold. */
export const checkoutAt = Effect.fn('checkoutAt')(function* (
  cli: string,
  links: string,
  original: Original,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const program = path.join(cli, 'bin/manna');
  const link = path.join(links, 'manna');
  yield* shell('mkdir -p "$1" "$2"', [path.dirname(program), links]);
  if (original.kind === 'compiled') {
    const from = path.join(yield* root, 'packages/cli/bin');
    yield* shell('cp -c "$1/manna" "$2/" && cp -cR "$1/data" "$2/"', [from, path.dirname(program)]);
  } else {
    yield* fs.writeFileString(
      program,
      `#!/bin/sh\n[ "$*" = --version ] || printf '%s\\n' "$*" >>'${original.log}'\n`,
      { mode: 0o755 },
    );
  }
  yield* fs.symlink(program, link);
  return { program, link };
});

/** Runs the install script. What it printed: the line that switches the command and the
 *  line that puts it back. */
export const install = Effect.fn('install')(function* (
  args: ReadonlyArray<string>,
  env: { readonly [name: string]: string } = {},
) {
  const path = yield* Path.Path;
  const script = path.join(yield* root, 'scripts/ergo-install.sh');
  const said = yield* shell('"$@"', [script, ...args], env);
  const after = (name: string) =>
    said.split('\n').flatMap((line) => {
      if (line.startsWith(name)) return [line.slice(name.length).trim()];
      return [];
    });
  return {
    switched: Arr.join(after('switch:'), '\n'),
    back: Arr.join(after('put back:'), '\n'),
  };
});

/** The names an install holds, and nothing else: a document written there would
 *  be lost to the person who asked for it. */
export const INSTALLED = [
  'SWITCH.md',
  'bin',
  'bin/manna',
  'bin/manna-ts',
  'data',
  'data/onnxruntime',
  'data/onnxruntime/libonnxruntime.1.dylib',
  'link-was',
];

/** What `manna init` installs from: an install holds those that the TypeScript build
 *  it is made beside ships. */
export const SHIPPED = [
  'data/topics.db',
  'data/webster.db',
  'data/webster.manifest.json',
  'data/webster1828-LICENSE.txt',
  'data/webster1828-NOTICE.md',
];

/** A world as the installed command meets it: nothing names the CLI's root and
 *  nothing is loaded into the TypeScript binary. */
export const asInstalled = ({ dir, env }: World): World => {
  const { MANNA_CLI_ROOT: _root, BUN_OPTIONS: _options, ...rest } = env;
  return { dir, env: rest };
};

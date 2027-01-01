import { Config, Console, Effect, FileSystem, Option, Path, Schema } from 'effect';

import { run } from './shell.ts';

/** How many threads a build may take. */
const THREADS = '4';

/** The variable that names the file a counting twin writes "OBJECTS BYTES" to. */
export const COUNTS = 'MANNA_BENCH_COUNTS';

const EXIT = 'os.Exit(mainStatus(body))';
const COUNTING = `package v1

import (
	"os"
	"runtime"
	"strconv"
)

func init() { runtime.MemProfileRate = 0 }

func writeCounts() {
	var seen runtime.MemStats
	runtime.ReadMemStats(&seen)
	text := strconv.FormatUint(seen.Mallocs, 10) + " " + strconv.FormatUint(seen.TotalAlloc, 10)
	_ = os.WriteFile(os.Getenv("${COUNTS}"), []byte(text), 0o600)
}
`;

const Pin = Schema.fromJsonString(
  Schema.Struct({ go: Schema.String, ergo: Schema.String, repository: Schema.String }),
);

class OtherRuntime extends Schema.TaggedError<OtherRuntime>()('OtherRuntime', {}) {
  override get message() {
    return `the runtime's exit.go no longer says ${EXIT} once`;
  }
}

/** The compiler that ERGO names, or the one ergo-toolchain.json pins, built in `scratch`. */
export const compiler = Effect.fn('compiler')(function* (root: string, scratch: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const named = yield* Config.option(Config.String('ERGO'));
  if (Option.isSome(named) && named.value !== '') return path.resolve(named.value);
  const pin = yield* Schema.decodeEffect(Pin)(
    yield* fs.readFileString(path.join(root, 'ergo-toolchain.json')),
  );
  yield* Console.log(`bench: building Ergo ${pin.ergo}, some minutes (ERGO names a built one)`);
  const cwd = path.join(scratch, 'compiler');
  yield* fs.makeDirectory(cwd);
  yield* run(['git', 'init', '-q'], { cwd });
  yield* run(['git', 'fetch', '-q', '--depth', '1', pin.repository, pin.ergo], { cwd });
  yield* run(['git', 'checkout', '-q', 'FETCH_HEAD'], { cwd });
  yield* run(['go', 'build', '-p', THREADS, '-o', 'bin/ergo', './cmd/ergo'], {
    cwd,
    env: { GOTOOLCHAIN: pin.go, GOMAXPROCS: THREADS },
  });
  return path.join(cwd, 'bin/ergo');
});

/** The compiler's first line about itself: it holds the head it was built from. */
export const headOf = Effect.fn('headOf')(function* (ergo: string, cwd: string) {
  const [line = ''] = (yield* run([ergo, 'version'], { cwd })).split('\n');
  return line;
});

/** The programs of the Ergo module at `module`, as scripts/ergo-build.sh builds
 *  them, and their twins that count allocations. */
export const builder = (ergo: string, module: string, scratch: string) => {
  /** Without GOFLAGS: with any, ergo links another way, and the binary is larger. */
  const make = (cwd: string, ...args: ReadonlyArray<string>) =>
    run(['/usr/bin/env', '-u', 'GOFLAGS', ergo, ...args], { cwd, env: { GOMAXPROCS: THREADS } });

  /** Builds a program to `to`: a copy, since `-o` may give a link into Ergo's cache. */
  const ship = Effect.fn('ship')(function* (name: string, to: string) {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const built = path.join(scratch, `${name}.built`);
    yield* make(module, 'build', '-o', built, `./cmd/${name}`);
    yield* fs.copyFile(built, to);
    yield* fs.remove(built);
  });

  /** Builds the twin of a program to `to`: the Go text of the same sources with
   *  one line added where the runtime exits, compiled by the same Go. */
  const twin = Effect.fn('twin')(function* (name: string, to: string) {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const text = path.join(scratch, `${name}.text`);
    const unused = path.join(scratch, `${name}.unused`);
    yield* make(module, 'build', '--go-text', text, '-o', unused, `./cmd/${name}`);
    yield* fs.remove(unused, { force: true });
    const runtime = path.join(text, 'ergo/runtime/v1');
    const before = yield* fs.readFileString(path.join(runtime, 'exit.go'));
    if (before.split(EXIT).length !== 2) return yield* OtherRuntime.make({});
    yield* fs.writeFileString(
      path.join(runtime, 'exit.go'),
      before.replace(EXIT, 'status := mainStatus(body)\n\twriteCounts()\n\tos.Exit(status)'),
    );
    yield* fs.writeFileString(path.join(runtime, 'write_counts.go'), COUNTING);
    const link = ['-mod=mod', '-trimpath', '-ldflags=-w'];
    yield* make(text, 'go', 'build', '-p', THREADS, ...link, '-o', to, '.');
    yield* fs.remove(text, { recursive: true });
  });
  return { ship, twin };
};

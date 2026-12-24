#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Config,
  Console,
  Duration,
  Effect,
  FileSystem,
  Option,
  Order,
  Path,
} from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { suiteNamed, type Environment } from '../parity/suite.ts';
import { worldFor } from '../parity/world.ts';

const RUNS = 25;
const PORTED = ['--help'];
const PASSED = ['webster', 'grace'];
const WORKLOAD = ['verse', 'kingdom of heaven', '--limit', '100'];

/** The programs measured, in the table's column order. */
const PROGRAMS = ['bin/manna-ts', 'bin/manna-ergo'] as const;

const sorted = (values: ReadonlyArray<number>) => Arr.sort(values, Order.Number);
const median = (values: ReadonlyArray<number>) =>
  sorted(values)[Math.floor(values.length / 2)] ?? 0;
const least = (values: ReadonlyArray<number>) => sorted(values)[0] ?? 0;
const grouped = (n: number) => n.toLocaleString('en-US');
const quoted = (args: ReadonlyArray<string>) =>
  args.map((arg) => arg.replace(/^.* .*$/, "'$&'")).join(' ');
const row = (...cells: ReadonlyArray<string>) => `| ${cells.join(' | ')} |`;

/** What a shell command line prints, from the repository's root. */
const shell = Effect.fn('shell')(function* (line: string, root: string, env: Environment = {}) {
  const spawner = yield* ChildProcessSpawner;
  const out = yield* spawner.string(
    ChildProcess.make('/bin/sh', ['-c', line], {
      cwd: root,
      env,
      extendEnv: true,
      stdin: 'ignore',
      forceKillAfter: '5 seconds',
    }),
  );
  return out.trim();
});

/** Milliseconds each of the runs of a program took, after three that warm it. */
const times = Effect.fn('times')(function* (
  program: string,
  args: ReadonlyArray<string>,
  root: string,
  env: Environment,
) {
  const spawner = yield* ChildProcessSpawner;
  const once = spawner
    .exitCode(
      ChildProcess.make(`${root}/${program}`, args, {
        env,
        extendEnv: false,
        stdin: 'ignore',
        stdout: 'ignore',
        stderr: 'ignore',
        forceKillAfter: '5 seconds',
      }),
    )
    .pipe(
      Effect.timed,
      Effect.map(([took]) => Duration.toMillis(took)),
    );
  yield* Effect.replicateEffect(once, 3);
  return yield* Effect.replicateEffect(once, RUNS);
});

/** The median peak resident memory of five runs, in bytes. */
const peak = Effect.fn('peak')(function* (
  program: string,
  args: ReadonlyArray<string>,
  root: string,
  env: Environment,
) {
  const line = `/usr/bin/time -l ${program} ${quoted(args)} 2>&1 >/dev/null | awk '/maximum resident/ {print $1}'`;
  return median(
    (yield* Effect.replicateEffect(shell(line, root, env), 5)).map((printed) => Number(printed)),
  );
});

/** Rows of memory and time for both programs on one command line. */
const commandRows = Effect.fn('commandRows')(function* (
  what: string,
  args: ReadonlyArray<string>,
  root: string,
  env: Environment,
) {
  const memory = yield* Effect.forEach(PROGRAMS, (program) => peak(program, args, root, env));
  const took = yield* Effect.forEach(PROGRAMS, (program) => times(program, args, root, env));
  const line = `manna ${quoted(args)}`;
  return [
    row(
      `${what}: peak resident memory, bytes, median of 5`,
      ...memory.map(grouped),
      `\`/usr/bin/time -l <binary> ${quoted(args)}\``,
    ),
    row(
      `${what}: wall time, ms, median and minimum of ${RUNS} warm runs`,
      ...took.map((ms) => `${median(ms).toFixed(1)} and ${least(ms).toFixed(1)}`),
      `\`${line}\`, timed by \`bun scripts/ergo-measure.ts\``,
    ),
  ];
});

const LINES = {
  ts: "git ls-files 'packages/cli/src/*.ts' | grep -v '\\.test\\.ts$' | xargs cat | wc -l",
  ergo: "git ls-files 'ergo/*.ergo' | grep -v -e _test.ergo -e ergo.bind/ | xargs cat | wc -l",
};
const DEPENDENCIES = {
  ts: 'sed -n \'/"dependencies"/,/}/p\' packages/cli/package.json | grep -c \'": "\'',
  ergo: "go version -m bin/manna-ergo | grep -v 'cevr/ergo' | grep -c '\tdep\t' || true",
};

/** One table of the TypeScript binary against the Ergo one on this machine. */
const measure = Effect.fn('measure')(function* (input: {
  readonly native: Option.Option<string>;
  readonly nativeToolchain: string;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = path.resolve(import.meta.dir, '..');
  const ergoRoot = yield* Config.String('ERGO_ROOT');
  const { env } = yield* worldFor(yield* suiteNamed('all'));
  const text = (line: string) => shell(line, root);
  const sizes = yield* Effect.forEach(PROGRAMS, (program) => text(`stat -L -f %z ${program}`));
  const passthrough = yield* Effect.forEach(
    [
      ['`--help`, answered by Ergo', PORTED],
      ['`webster grace`, handed on', PASSED],
      ['`verse` search, answered by Ergo (the workload)', WORKLOAD],
    ] as const,
    ([what, args]) => commandRows(what, args, root, env),
  );
  const native = yield* Effect.forEach(Option.toArray(input.native), (file) =>
    Effect.gen(function* () {
      const relative = path.relative(root, path.resolve(root, file));
      const label = `native, toolchain ${input.nativeToolchain} (fix not yet on main)`;
      const memory = yield* peak(relative, PORTED, root, env);
      const took = yield* times(relative, PORTED, root, env);
      return [
        row(
          `${label}: size, bytes`,
          '',
          grouped(Number(yield* text(`stat -L -f %z ${relative}`))),
          '`stat -f %z <binary>`',
        ),
        row(
          `${label}: \`--help\` peak resident memory, bytes`,
          '',
          grouped(memory),
          '`/usr/bin/time -l <binary> --help`',
        ),
        row(
          `${label}: \`--help\` wall time, ms, median and minimum`,
          '',
          `${median(took).toFixed(1)} and ${least(took).toFixed(1)}`,
          '`manna --help`, timed by `bun scripts/ergo-measure.ts`',
        ),
      ];
    }),
  );
  const refusal = yield* text(
    `cd ergo && ERGO_STD="${ergoRoot}/std" "${ergoRoot}/bin/ergo-self" build -o "$(mktemp -d)/manna" ./cmd/manna 2>&1 | grep 'route refused' | sed 's/ (__NS.*) / (...) /' || true`,
  );
  const agree = yield* Effect.forEach(
    ['all', 'verse'].flatMap((name) => [42, 7].map((seed) => `--case=${name} --seed=${seed}`)),
    (flags) => {
      const line = `bun parity/run.ts ${flags} --binary=bin/manna-ergo`;
      return Effect.map(text(line), (out) => `- \`${line}\`: ${out}`);
    },
  );
  const machine = yield* text(
    'echo "$(sysctl -n machdep.cpu.brand_string), $(sysctl -n hw.ncpu) cores, macOS $(sw_vers -productVersion), load $(sysctl -n vm.loadavg)"',
  );
  const lines = [
    '# Measured: the TypeScript manna against the Ergo one',
    '',
    `Written by \`ERGO_ROOT=<an Ergo checkout> bun scripts/ergo-measure.ts\`; run it again to renew it. Both programs are of commit ${yield* text('git rev-parse HEAD')}, on one machine (${machine}), with the same scratch HOME and stores. The Ergo toolchain is at ${yield* text(`git -C "${ergoRoot}" rev-parse HEAD`)}. The Ergo binary is the Go-route one.`,
    '',
    'Until every command is ported, the Ergo binary ships with the TypeScript one beside it, so an installation holds both sizes. A handed-on command is the TypeScript binary once the Ergo one has replaced itself with it, so its memory and time are the TypeScript ones plus the hand-off. Only `manna` and `manna --help` are answered by Ergo so far.',
    '',
    row('What', 'TypeScript', 'Ergo', 'Command'),
    row('---', '---', '---', '---'),
    row(
      'Binary size, bytes',
      ...sizes.map((size) => grouped(Number(size))),
      '`stat -L -f %z <binary>`',
    ),
    ...passthrough.flat(),
    ...native.flat(),
    row(
      'Source lines without tests: the CLI in TypeScript; all Ergo so far',
      grouped(Number(yield* text(LINES.ts))),
      grouped(Number(yield* text(LINES.ergo))),
      `\`${LINES.ts.replaceAll('|', '\\|')}\`; \`${LINES.ergo.replaceAll('|', '\\|')}\``,
    ),
    row(
      'Dependencies: declared by the CLI; linked into the binary',
      yield* text(DEPENDENCIES.ts),
      yield* text(DEPENDENCIES.ergo),
      `\`${DEPENDENCIES.ts.replaceAll('|', '\\|')}\`; \`${DEPENDENCIES.ergo.replaceAll('|', '\\|')}\``,
    ),
    '',
    '## The native image',
    '',
    ...Arr.match(
      Arr.filter([refusal], (line) => line !== ''),
      {
        onEmpty: () => ['`ergo-self build` builds it at this toolchain.'],
        onNonEmpty: ([line]) => [
          '`ergo-self build -o <file> ./cmd/manna` in `ergo/` refuses it at this toolchain:',
          '',
          '```',
          line,
          '```',
        ],
      },
    ),
    '',
    '## Agreement',
    '',
    'The recorded answers of the TypeScript CLI, compared byte for byte with the Ergo binary:',
    '',
    ...agree,
    '',
  ];
  const file = path.join(root, 'ergo/MEASUREMENTS.md');
  yield* fs.writeFileString(file, lines.join('\n'));
  yield* Console.log(`wrote ${file}`);
}, Effect.scoped);

const native = Flag.String('native').pipe(
  Flag.withDescription('A native image of an unlanded toolchain, given its own rows'),
  Flag.optional,
);
const nativeToolchain = Flag.String('native-toolchain').pipe(
  Flag.withDescription('The Ergo commit that built it'),
  Flag.withDefault(''),
);

Command.make('ergo-measure', { native, nativeToolchain }, measure).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);

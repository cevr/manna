#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Config, Console, Effect, FileSystem, Order, Path, Schema } from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { beside, measurements, mutants, sections } from './ergo-beside.ts';

/** Two units made by the recipe of ergo/README.md do not stack. */
class UnitsCollide extends Schema.TaggedError<UnitsCollide>()('UnitsCollide', {
  what: Schema.String,
}) {
  override get message() {
    return `UNITS MERGE EXIT: 1 (${this.what})`;
  }
}

/** A dummy unit: its package, and the unported command it ports. */
interface Unit {
  readonly name: string;
  readonly file: string;
}

/** The files a unit adds, by the recipe of ergo/README.md. */
const filesOf = ({ name }: Unit) => ({
  [`ergo/${name}/${name}.ergo`]: `// Package ${name} is a dummy unit's domain.

// Answer is what the unit's command prints.
func Answer() string { "${name}\\n" }
`,
  [`ergo/${name}/${name}_test.ergo`]: `test AnswerIsTheUnits {
	assert Answer() == "${name}\\n"
}
`,
  [`ergo/${name}/GAPS.md`]: `# Gaps\n\n## A gap of ${name}\n\nIts smallest program.\n`,
  [`ergo/${name}/DIFFERENCES.md`]: `# Declared differences\n\n## A difference of ${name}\n\n- Guard: none.\n`,
  [`ergo/${name}/MEASURE.md`]: `# Measured\n\n## Summary\n\nBy hand.\n\n| Work | TypeScript: ms | Ergo: ms | TypeScript: MB | Ergo: MB |\n| --- | --- | --- | --- | --- |\n| ${name} | 1 | 1 | 1 | 1 |\n`,
  [`ergo/${name}/mutants.json`]: `{
  "mutants": [
    {
      "name": "${name}-answers-another",
      "file": "${name}.ergo",
      "from": "{ \\"${name}",
      "to": "{ \\"not ${name}",
      "killers": ["AnswerIsTheUnits"]
    }
  ]
}
`,
  [`ergo/javascript/${name}_rule.ergo`]: `// ${name}Rule is a rule that the shared package lacked.
func ${name}Rule(text string) string { text }
`,
  [`ergo/javascript/${name}_rule_test.ergo`]: `test ${name}RuleKeepsText {
	assert ${name}Rule("a") == "a"
}
`,
  [`parity/suites/${name}.ts`]: `import { step, type Suite } from '../suite.ts';

export const suite: Suite = {
  stores: {},
  mutants: ['empty'],
  sessions: () => [{ name: 'fixed', steps: [step('${name}')] }],
};
`,
});

/** The file of an unported command as the unit leaves it. */
const ported = (source: string, { name }: Unit) =>
  `import io
import manna/command
import manna/${name}
import os

${source
  .slice(source.indexOf('// `manna'))
  .replace('command.Unported', `command.Ported{Run: ${name}Answer}`)}
func ${name}Answer(call command.Call) fails os.Exit needs os.Ambient | go.Foreign | command.Original {
	if len(call.Args) > 0 {
		try command.Original.Answer(call.Line)
		return
	}
	io.NewHost().Print(${name}.Answer())
}
`;

/** Makes two throwaway branches in a scratch clone of HEAD, each a unit with a
 *  package, a gap, a difference, a mutant, a measurement, a shared rule, a suite
 *  and a command, and merges them. The merge must have no conflict, what is
 *  gathered from it must hold both units, and the merged port must check, test
 *  the units and catch their mutants. ERGO names the `ergo` to run. */
const check = Effect.fn('check')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const ergo = yield* Config.String('ERGO').pipe(Config.withDefault('ergo'));
  const root = path.resolve(import.meta.dir, '..');
  const clone = path.join(yield* fs.makeTempDirectoryScoped({ prefix: 'ergo-units-' }), 'clone');

  const runIn = Effect.fnUntraced(function* (cwd: string, program: string, ...args: Array<string>) {
    const code = yield* spawner.exitCode(
      ChildProcess.make(program, args, {
        cwd,
        env: {
          GIT_CONFIG_GLOBAL: '/dev/null',
          GIT_AUTHOR_NAME: 'unit',
          GIT_AUTHOR_EMAIL: 'unit@example.invalid',
          GIT_COMMITTER_NAME: 'unit',
          GIT_COMMITTER_EMAIL: 'unit@example.invalid',
        },
        extendEnv: true,
        stdin: 'ignore',
        stdout: 'ignore',
        stderr: 'inherit',
        forceKillAfter: '5 seconds',
      }),
    );
    if (Number(code) !== 0) {
      return yield* UnitsCollide.make({ what: `${program} ${args.join(' ')} exited ${code}` });
    }
  });
  const git = (...args: Array<string>) => runIn(clone, 'git', ...args);

  yield* runIn(root, 'git', 'clone', '--quiet', '--shared', '--sparse', root, clone);
  yield* git('sparse-checkout', 'set', 'ergo', 'parity', 'scripts');
  yield* git('config', 'core.hooksPath', '/dev/null');
  yield* git('switch', '--quiet', '-c', 'joined');

  const commands = path.join(clone, 'ergo/cmd/manna');
  const unported = yield* Effect.filter(
    Arr.sort(yield* fs.readDirectory(commands), Order.String).filter((file) =>
      file.endsWith('.ergo'),
    ),
    (file) =>
      Effect.map(fs.readFileString(path.join(commands, file)), (text) =>
        text.includes('Answer: command.Unported}'),
      ),
  );
  const units = Arr.zip(['unita', 'unitb'], unported).map(([name, file]): Unit => ({ name, file }));
  if (units.length < 2)
    return yield* UnitsCollide.make({ what: 'fewer than two unported commands' });

  for (const unit of units) {
    yield* git('switch', '--quiet', '-c', unit.name, 'joined');
    const command = path.join(commands, unit.file);
    yield* fs.writeFileString(command, ported(yield* fs.readFileString(command), unit));
    for (const [file, text] of Object.entries(filesOf(unit))) {
      yield* fs.makeDirectory(path.dirname(path.join(clone, file)), { recursive: true });
      yield* fs.writeFileString(path.join(clone, file), text);
    }
    yield* git('add', '--all', '.');
    yield* git('commit', '--quiet', '-m', unit.name);
  }
  yield* git('switch', '--quiet', 'joined');
  for (const unit of units) yield* git('merge', '--quiet', '--no-ff', '--no-edit', unit.name);

  const gathered = [
    yield* sections(clone, 'GAPS.md'),
    yield* sections(clone, 'DIFFERENCES.md'),
    (yield* mutants(clone)).map(({ name }) => name).join('\n'),
    yield* measurements(clone),
  ];
  const lost = units.filter(({ name }) => !gathered.every((text) => text.includes(name)));
  if (lost.length > 0) {
    return yield* UnitsCollide.make({
      what: `not gathered: ${lost.map(({ name }) => name).join(', ')}`,
    });
  }
  const loose = ['GAPS.md', 'mutants.json'].map((name) => path.join(clone, 'ergo', name));
  if ((yield* Effect.filter(loose, fs.exists)).length > 0) {
    return yield* UnitsCollide.make({ what: 'ergo/ holds a file that every unit would edit' });
  }

  const port = path.join(clone, 'ergo');
  yield* runIn(port, ergo, 'check', './...');
  yield* runIn(port, ergo, 'test', ...units.map(({ name }) => `./${name}`));
  yield* fs.symlink(path.join(root, 'node_modules'), path.join(clone, 'node_modules'));
  for (const { name } of units) {
    yield* runIn(clone, 'bun', 'scripts/ergo-mutants.ts', `--only=${name}-answers-another`);
  }
  yield* Console.log(
    `UNITS MERGE EXIT: 0 (${units.map(({ name, file }) => `${name} with ${file}`).join(', ')}; ${(yield* beside(clone, 'mutants.json')).length} ledgers)`,
  );
}, Effect.scoped);

Command.make('ergo-units-merge-check', {}, check).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);

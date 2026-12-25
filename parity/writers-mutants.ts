#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Config,
  Console,
  Effect,
  FileSystem,
  Option,
  Path,
  Schema,
  Stream,
} from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

const O_NOFOLLOW = '0x100';
const OPENS = `func Write(_ Disk, path string, text string) fails Lost needs os.Ambient | go.Foreign {
	overwrite(path, text) catch {`;
const REPLACED = `func Write(d Disk, path string, text string) fails Lost needs os.Ambient | go.Foreign {
	d.host.WriteFile(path, text) catch {
	case fs.NotFound, fs.Denied, fs.Failed:
		return Lost{Path: path, Reason: "no place"}
	}
	overwrite(path, text) catch {`;
const WRITES = '\tlet _ = file.WriteString(text) catch {';
const SYNCED = '\ttry file.Sync()\n';
const HALVED = `\tlet _ = try file.WriteString("+")
${SYNCED}\tlet _ = try file.Seek(0, 0)
${WRITES}`;

/** Changes to the way a document is written, each with a law of `writers-disk.ts`
 *  that must see it, on one form, and the words that it says. */
const MUTANTS = [
  {
    name: 'a-new-file-for-a-long-name',
    file: 'notes/files.ergo',
    from: OPENS,
    to: REPLACED,
    law: 'names',
    form: 'export',
    says: /names: export, 255 bytes/u,
  },
  {
    name: 'a-new-file-is-bare',
    file: 'notes/files.ergo',
    from: OPENS,
    to: REPLACED,
    law: 'metadata',
    form: 'studies delete',
    says: /metadata: studies delete, file: lost/u,
  },
  {
    name: 'a-new-file-stays-behind',
    file: 'notes/files.ergo',
    from: OPENS,
    to: REPLACED,
    law: 'interrupted',
    form: 'messages link',
    says: /interrupted: .* left a stray file/u,
  },
  {
    name: 'a-link-is-not-followed',
    file: 'notes/files.ergo',
    from: '|gos.O_CREATE',
    to: `|gos.O_CREATE|${O_NOFOLLOW}`,
    law: 'metadata',
    form: 'readings export',
    says: /metadata: readings export, link: lost/u,
  },
  {
    name: 'a-file-is-emptied-first',
    file: 'notes/files.ergo',
    from: 'gos.O_WRONLY|',
    to: 'gos.O_WRONLY|gos.O_TRUNC|',
    law: 'emptied',
    form: 'messages export',
    says: /emptied: messages export: [1-9]/u,
  },
  {
    name: 'an-old-end-stays',
    file: 'notes/files.ergo',
    from: 'file.Truncate(int64(len(text)))',
    to: 'file.Truncate(int64(len(text) + 1))',
    law: 'metadata',
    form: 'studies delete',
    says: /studies delete/u,
  },
  {
    name: 'a-file-that-vanished-is-refused',
    file: 'notes/files.ergo',
    from: '|gos.O_CREATE',
    to: '',
    law: 'vanished',
    form: 'export --split',
    says: /vanished: export --split, file, answered 2: 0 of 20/u,
  },
  {
    name: 'a-cut-text-keeps-the-old-end',
    file: 'notes/files.ergo',
    from: 'file.Truncate(written) catch { case go.Error: }',
    to: 'let _ = written',
    law: 'cut',
    form: 'studies delete',
    says: /cut: studies delete, 100000 bytes, 20 KB/u,
  },
  {
    name: 'a-cut-text-is-emptied',
    file: 'notes/files.ergo',
    from: 'file.Truncate(written)',
    to: 'file.Truncate(written - written)',
    law: 'cut',
    form: 'sabbath-school sync',
    says: /cut: sabbath-school sync, 100000 bytes, 20 KB/u,
  },
  {
    name: 'a-text-in-two-writes',
    file: 'notes/files.ergo',
    from: WRITES,
    to: HALVED,
    law: 'interrupted',
    form: 'messages link',
    says: /interrupted: .*: [1-9]\d* torn/u,
  },
  {
    name: 'a-disk-is-waited-for',
    file: 'notes/files.ergo',
    from: WRITES,
    to: `${SYNCED}${WRITES}`,
    law: 'window',
    form: 'export --split',
    says: /is longer/u,
  },
  {
    name: 'a-known-note-is-made-again',
    file: 'notes/export.ergo',
    from: 'if !ask.Force && field',
    to: 'if ask.Force && field',
    law: 'interrupted',
    form: 'export',
    says: /rerun: export/u,
  },
  {
    name: 'a-reader-that-goes-ends-the-run',
    file: 'cmd/manna/main.ergo',
    from: '\tsignal.Ignore([]gos.Signal{syscall.SIGPIPE})\n',
    to: '\tsignal.Reset([]gos.Signal{syscall.SIGPIPE})\n',
    law: 'unread',
    form: 'studies sync',
    says: /unread: studies sync/u,
  },
] as const;

/** Mutants that a law passed, or that did not build. */
class MutantsSurvived extends Schema.TaggedError<MutantsSurvived>()('MutantsSurvived', {
  names: Schema.Array(Schema.String),
}) {
  override get message() {
    return `WRITERS MUTANTS EXIT: 1 (${this.names.join(', ')})`;
  }
}

/** Runs a command and gives what it printed and its exit status. */
const run = Effect.fn('run')(function* (command: string, args: readonly string[], cwd: string) {
  const spawner = yield* ChildProcessSpawner;
  const child = yield* spawner.spawn(
    ChildProcess.make(command, args, { cwd, extendEnv: true, forceKillAfter: '5 seconds' }),
  );
  const out = yield* Stream.mkString(Stream.decodeText(child.all));
  return { out, code: Number(yield* child.exitCode) };
}, Effect.scoped);

/** Builds each mutant in turn and holds it to its law, which must break. ERGO
 *  names the `ergo` to build with. */
const judge = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const ergo = yield* Config.String('ERGO').pipe(Config.withDefault('ergo'));
  const root = path.join(import.meta.dir, '..');
  const binary = path.join(yield* fs.makeTempDirectoryScoped(), 'manna');
  const survived: string[] = [];
  for (const { name, file, from, to, law, form, says } of MUTANTS) {
    const source = path.join(root, 'ergo', file);
    const original = yield* fs.readFileString(source);
    const found = original.split(from).length === 2;
    const { out, code } = yield* Effect.acquireUseRelease(
      fs.writeFileString(
        source,
        original.replace(from, () => to),
      ),
      () =>
        Effect.gen(function* () {
          const built = yield* run(
            ergo,
            ['build', '-o', binary, './cmd/manna'],
            path.join(root, 'ergo'),
          );
          if (built.code !== 0) return built;
          return yield* run(
            'bun',
            ['parity/writers-disk.ts', `--binary=${binary}`, `--law=${law}`, `--form=${form}`],
            root,
          );
        }),
      () => Effect.orDie(fs.writeFileString(source, original)),
    );
    const told = Arr.findFirst(out.split('\n'), (line) => says.test(line));
    if (found && code !== 0 && out.includes('WRITERS EXIT: 1') && Option.isSome(told)) {
      yield* Console.log(`ok ${name}: ${told.value}`);
    } else {
      survived.push(name);
      yield* Console.log(`FAIL ${name}: ${out.slice(-600)}`);
    }
  }
  if (survived.length > 0) return yield* MutantsSurvived.make({ names: survived });
  yield* Console.log(`WRITERS MUTANTS EXIT: 0 (${MUTANTS.length} caught)`);
}).pipe(Effect.scoped);

Command.make('writers-mutants', {}, () => judge).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);

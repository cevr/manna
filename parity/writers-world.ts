import {
  Array as Arr,
  Clock,
  Duration,
  Effect,
  FileSystem,
  Option,
  Path,
  Random,
  Stream,
} from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

const ID = 'x-coredata://FAKE-0000/ICNote/p';

/** A Notes that keeps its notes: a file for each in `home/notes`, named by its
 *  number. NOTES_STRIKE (`INT:0.012`) sends the program that asked a signal so
 *  long after the first note was made; its sender is started before the note, so
 *  that the time is counted from the note itself. `home/busy` names the scripts
 *  that run, which outlive a program that was killed. */
const OSASCRIPT = `#!/usr/bin/perl
use Time::HiRes 'sleep';
my ($home, $script, $asker) = ($ENV{HOME}, $ARGV[1], getppid);
sub put { open my $f, '>', $_[0] or die $_[0]; print $f $_[1]; close $f }
sub got { open my $f, '<', $_[0] or return 0; my $t = <$f>; $t }
put("$home/busy/$$", '');
put("$home/asked", '') unless -e "$home/asked";
my $said = 'Success';
if ($script =~ /make new note/) {
  my ($signal, $after) = split /:/, ($ENV{NOTES_STRIKE} // '');
  pipe my $r, my $w;
  if ($signal && !-e "$home/struck") {
    put("$home/struck", '');
    if (!fork) {
      close $w; close STDOUT; close STDERR;
      sysread $r, my $b, 1;
      sleep $after;
      kill $signal, $asker if $asker > 1;
      exit;
    }
  }
  close $r;
  my $n = got("$home/made") + 1;
  put("$home/made", $n);
  put("$home/notes/p$n", '');
  $SIG{PIPE} = 'IGNORE';
  syswrite $w, 'x';
  $said = "${ID}$n";
} elsif ($script =~ /delete note id ".*\\/(p\\d+)"/) {
  $said = 'Error: no note' unless unlink "$home/notes/$1";
} elsif ($script =~ /set name of theNote/) {
  my ($n) = $script =~ /note id ".*\\/(p\\d+)"/;
  $said = 'Error: no note' unless -e "$home/notes/$n";
} elsif ($script =~ /matchingNotes/) {
  $said = '${ID}900';
}
print "$said\\n";
close STDOUT;
unlink "$home/busy/$$";
`;

/** A way that a command writes a document, and what the document is before. */
export interface Form {
  readonly name: string;
  readonly args: (document: string) => ReadonlyArray<string>;
  /** The document names a note, and Notes has it. */
  readonly noted: boolean;
  /** The command makes a note. */
  readonly makes: boolean;
}

const making = (name: string, noted = false): Form => ({
  name,
  args: (document) => [...name.split(' '), '-f', document],
  noted,
  makes: true,
});

/** Every way that the five commands write a document. */
export const FORMS: ReadonlyArray<Form> = [
  making('export'),
  making('export --split'),
  making('export --force-create', true),
  making('studies export'),
  making('studies sync'),
  making('messages export'),
  making('readings export'),
  { ...making('studies delete', true), makes: false },
  { name: 'messages link', args: () => ['messages', 'link'], noted: false, makes: false },
];

/** A document of about so many bytes, with two sections and no quotation. */
export const documentOf = (form: Form, bytes: number): string => {
  let id = '';
  if (form.noted) id = `apple_note_id: ${ID}1\n`;
  const line = 'Plain words of a study, with *some* weight and a [link](https://example.org).\n\n';
  const text = line.repeat(Math.ceil(bytes / 2 / line.length));
  return `---\ncreated_at: 2026-01-01\ntopic: light\n${id}---\n\n# Light\n\n## One\n\n${text}## Two\n\n${text}`;
};

/** What is on the disk: the documents by name, and the notes. */
export interface Disk {
  readonly documents: { readonly [name: string]: string };
  readonly notes: ReadonlyArray<string>;
}

export interface Strike {
  readonly signal: 'SIGINT' | 'SIGKILL';
  /** Seconds after the start, or after the first note was made. */
  readonly after: number;
  readonly from: 'start' | 'note';
}

/** One program in a scratch folder of its own, as it is installed: at
 *  `cli/bin/manna`, with its documents in `cli/outputs/messages`. */
export const worldOf = Effect.fn('worldOf')(function* (binary: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const dir = yield* fs.realPath(yield* fs.makeTempDirectoryScoped({ prefix: 'manna-writers-' }));
  const [home, bin, content] = [
    path.join(dir, 'home'),
    path.join(dir, 'bin'),
    path.join(dir, 'cli/outputs/messages'),
  ];
  const program = path.join(dir, 'cli/bin/manna');
  yield* Effect.forEach([bin, path.dirname(program)], (folder) =>
    fs.makeDirectory(folder, { recursive: true }),
  );
  const shell = Effect.fn('shell')(function* (script: string, ...args: ReadonlyArray<string>) {
    return yield* spawner.string(
      ChildProcess.make('/bin/sh', ['-c', script, 'sh', ...args], {
        cwd: dir,
        forceKillAfter: '5 seconds',
      }),
    );
  });
  yield* shell('cp -c "$1" "$2"', binary, program);
  yield* fs.writeFileString(path.join(bin, 'osascript'), OSASCRIPT, { mode: 0o755 });

  /** Puts these documents and notes where all others were. */
  const reset = Effect.fn('reset')(function* (disk: Disk) {
    yield* Effect.forEach([content, home], (folder) =>
      fs.remove(folder, { recursive: true, force: true }),
    );
    yield* Effect.forEach([content, path.join(home, 'notes'), path.join(home, 'busy')], (folder) =>
      fs.makeDirectory(folder, { recursive: true }),
    );
    yield* Effect.forEach(Object.entries(disk.documents), ([name, text]) =>
      fs.writeFileString(path.join(content, name), text),
    );
    yield* Effect.forEach(disk.notes, (note) =>
      fs.writeFileString(path.join(home, 'notes', note), ''),
    );
    const last = Math.max(0, ...disk.notes.map((note) => Number(note.slice(1))));
    yield* fs.writeFileString(path.join(home, 'made'), String(last));
  });

  const disk = Effect.gen(function* () {
    const names = (yield* fs.readDirectory(content)).toSorted();
    const texts = yield* Effect.forEach(names, (name) =>
      Effect.map(fs.readFileString(path.join(content, name)), (text) => [name, text] as const),
    );
    const notes = (yield* fs.readDirectory(path.join(home, 'notes'))).toSorted();
    return { documents: Object.fromEntries(texts), notes } satisfies Disk;
  });

  /** Waits for the scripts that a killed program left. */
  const settle = Effect.gen(function* () {
    yield* Effect.sleep('30 millis');
    yield* shell(
      'for i in 1 2 3 4 5 6 7 8 9 10; do on=; for p in $(ls home/busy); do kill -0 $p 2>/dev/null && on=1; done; [ -z "$on" ] && exit 0; sleep 0.05; done',
    );
  });

  /** Runs a form on a document; gives the exit status, or -1 for a program that
   *  a signal ended, and how long it ran. Output that is not read goes to a pipe
   *  whose reader is gone. */
  const run = Effect.fn('run')(function* (
    form: Form,
    name: string,
    strike: Option.Option<Strike> = Option.none(),
    read = true,
  ) {
    const env = {
      PATH: `${bin}:/usr/bin:/bin`,
      HOME: home,
      NO_COLOR: '1',
      TERM: 'dumb',
      ...Option.match(strike, {
        onNone: () => ({}),
        onSome: ({ from, signal, after }) => {
          if (from === 'start') return {};
          return { NOTES_STRIKE: `${signal.slice(3)}:${after}` };
        },
      }),
    };
    let command = [program, ...form.args(path.join(content, name))];
    if (!read) command = ['/bin/bash', '-c', 'set -o pipefail; "$@" | :', 'bash', ...command];
    const began = yield* Clock.currentTimeMillis;
    const child = yield* spawner.spawn(
      ChildProcess.make(command[0] ?? program, command.slice(1), {
        cwd: dir,
        env,
        extendEnv: false,
        detached: true,
        stdin: 'ignore',
        forceKillAfter: '5 seconds',
      }),
    );
    if (Option.isSome(strike) && strike.value.from === 'start') {
      const { after, signal } = strike.value;
      yield* Effect.forkScoped(
        Effect.andThen(
          Effect.sleep(Duration.seconds(after)),
          shell('kill -s "$1" "$2" 2>/dev/null || true', signal.slice(3), String(child.pid)),
        ),
      );
    }
    const [said, code] = yield* Effect.all(
      [
        Stream.mkString(Stream.decodeText(child.all)),
        Effect.orElseSucceed(Effect.map(child.exitCode, Number), () => -1),
      ],
      { concurrency: 2 },
    ).pipe(Effect.timeout('30 seconds'));
    const took = (yield* Clock.currentTimeMillis) - began;
    return { said, code, took };
  }, Effect.scoped);

  return { dir, content, home, shell, reset, disk, settle, run };
});

/** A number from 0 to 1. */
export const chance = Random.next;

export const median = (numbers: ReadonlyArray<number>): number =>
  Arr.sort(numbers, (a: number, b: number) => {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  })[Math.floor(numbers.length / 2)] ?? 0;

export type World = Effect.Success<ReturnType<typeof worldOf>>;

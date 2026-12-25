import { Array as Arr, Console, Effect, Fiber, FileSystem, Path, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { checkoutAt, install, INSTALLED, shell } from './installed-world.ts';
import { root } from './world.ts';

const scratch = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  return yield* fs.realPath(yield* fs.makeTempDirectoryScoped({ prefix: 'manna-installed-' }));
});

/** Every name, link and byte of a folder, as one text. */
const stateOf = (folder: string) =>
  shell(
    'cd "$1" && find . -type l -exec sh -c \'echo "$1 $(readlink "$1")"\' sh {} \\; | sort && find . ! -type l | sort && find . -type f | sort | xargs shasum -a 256',
    [folder],
  );

const checks = () => {
  const broken: string[] = [];
  const holds = (what: string, held: boolean) => {
    if (!held) broken.push(what);
  };
  return { broken, holds };
};

/** Law 3: the install changes no link; the line it prints switches the command
 *  and the other puts the old link back as it was, byte for byte; a second
 *  install keeps the first as `.previous`; what is no manna install is refused.
 *  The first install builds the program itself. */
export const switched = Effect.fn('switched')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const { broken, holds } = checks();
  const dir = yield* scratch;
  const built = path.join(yield* root, 'bin/manna-ergo');
  for (const relative of [false, true]) {
    const at = path.join(dir, `it's ${relative}`);
    const home = path.join(at, 'home');
    const links = path.join(home, '.bun/bin');
    const cli = path.join(at, 'checkout/packages/cli');
    const log = path.join(dir, 'started');
    const { program, link } = yield* checkoutAt(cli, links, { kind: 'logging', log });
    if (relative) yield* shell('ln -sfn "$1" "$2"', [path.relative(links, program), link]);
    const before = yield* fs.readLink(link);
    const env = { HOME: home, PATH: `${links}:/usr/bin:/bin` };
    const prefix = path.join(home, '.local/share/manna');
    let first = { switched: '', back: '' };
    if (relative) first = yield* install(['--built', built], env);
    else first = yield* install(['--prefix', prefix, '--link', link]);
    const named = `${path.basename(at)}: `;
    holds(`${named}the install left the link`, (yield* fs.readLink(link)) === before);
    const made = yield* fs.readDirectory(home, { recursive: true });
    const owned = made
      .filter(
        (name) => !/^\.bun(?:\/bin(?:\/manna)?)?$|^\.local(?:\/share(?:\/manna)?)?$/.test(name),
      )
      .map((name) => name.replace('.local/share/manna/', ''));
    holds(
      `${named}it wrote its own files only`,
      owned.toSorted().join(' ') === INSTALLED.join(' '),
    );
    const kept = yield* fs.readFileString(path.join(prefix, 'SWITCH.md'));
    holds(
      `${named}SWITCH.md holds both lines`,
      kept.includes(first.switched) && kept.includes(first.back),
    );
    yield* shell(first.switched, []);
    holds(`${named}the switch`, (yield* fs.readLink(link)) === path.join(prefix, 'bin/manna'));
    const usage = yield* shell('cd / && manna --help', [], env);
    holds(`${named}the command answers`, usage.startsWith('USAGE'));
    yield* fs.writeFileString(log, '');
    const handed = ['--completions zsh', '--log-level debug verse', 'egw sync', 'wiki'];
    yield* Effect.forEach(handed, (each) => shell(`cd / && manna ${each}`, [], env));
    const reached = (yield* fs.readFileString(log)).trimEnd();
    holds(
      `${named}the TypeScript manna answers the rest, once a line`,
      reached === handed.join('\n'),
    );
    const one = yield* stateOf(prefix);
    const second = yield* install(['--built', built], env);
    holds(`${named}the second install gives the same way back`, second.back === first.back);
    holds(`${named}the first install is kept`, (yield* stateOf(`${prefix}.previous`)) === one);
    yield* install(['--built', built], env);
    const beside = yield* fs.readDirectory(path.dirname(prefix));
    holds(`${named}nothing else is left`, beside.toSorted().join(' ') === 'manna manna.previous');
    yield* shell(first.back, []);
    holds(`${named}the way back`, (yield* fs.readLink(link)) === before);

    const whole = yield* stateOf(at);
    const file = path.join(at, 'file');
    const refused = [
      ['--prefix', cli],
      ['--link', path.join(cli, 'bin/manna'), '--ts', program],
      ['--ts', path.join(prefix, 'bin/manna')],
      ['--ts', file],
      ['--built', file],
      ['--prefix'],
      ['--nothing'],
    ];
    for (const args of refused) {
      const failed = yield* install(['--built', built, ...args], env).pipe(
        Effect.as(false),
        Effect.catchTag('LineFailed', () => Effect.succeed(true)),
      );
      holds(`${named}${args.join(' ')} is refused`, failed && (yield* stateOf(at)) === whole);
    }
  }
  yield* Console.log(`switch: ${broken.length} broken`);
  return broken;
}, Effect.scoped);

const KILLS = 20;

/** Law 4: an install that is killed leaves the old install or the new one,
 *  whole; the command runs all the while; the next install clears what is left. */
export const killed = Effect.fn('killed')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const { broken, holds } = checks();
  const dir = yield* scratch;
  const base = yield* root;
  const script = path.join(base, 'scripts/ergo-install.sh');
  const prefix = path.join(dir, 'share/manna');
  const log = path.join(dir, 'started');
  const { link } = yield* checkoutAt(path.join(dir, 'a'), path.join(dir, 'links'), {
    kind: 'logging',
    log,
  });
  const other = yield* checkoutAt(path.join(dir, 'b'), path.join(dir, 'other'), {
    kind: 'logging',
    log,
  });
  const argsFor = (ts: string) => [
    '--prefix',
    prefix,
    '--link',
    link,
    '--ts',
    ts,
    '--built',
    path.join(base, 'bin/manna-ergo'),
  ];
  const programsOf = [path.join(dir, 'a/bin/manna'), other.program] as const;
  const { switched: line } = yield* install(argsFor(programsOf[0]));
  yield* shell(line, []);
  const a = yield* stateOf(prefix);
  yield* install(argsFor(programsOf[1]));
  const b = yield* stateOf(prefix);
  holds('the two installs differ', a !== b);
  holds('the first of them is kept', (yield* stateOf(`${prefix}.previous`)) === a);

  let ran = 0;
  const running = yield* Effect.gen(function* () {
    yield* shell('"$1" --help >/dev/null && "$1" --version', [link]);
    ran += 1;
  }).pipe(Effect.forever, Effect.forkScoped);

  /** Starts an install and kills it, and all it started, at a line of its trace. */
  const stoppedAt = Effect.fn('stoppedAt')(function* (at: number, ts: string) {
    const child = yield* spawner.spawn(
      ChildProcess.make('/bin/sh', ['-x', script, ...argsFor(ts)], {
        detached: true,
        stdin: 'ignore',
        stdout: 'ignore',
        forceKillAfter: '5 seconds',
      }),
    );
    const lines = yield* child.stderr.pipe(
      Stream.decodeText(),
      Stream.splitLines,
      Stream.filter((text) => text.startsWith('+')),
      Stream.take(at),
      Stream.runCount,
    );
    yield* Effect.ignore(child.kill({ killSignal: 'SIGKILL' }));
    return lines;
  }, Effect.scoped);

  const lines = yield* stoppedAt(Number.MAX_SAFE_INTEGER, programsOf[0]);
  const last = 10;
  const points = [
    ...Arr.makeBy(KILLS - last, (i) => 1 + Math.floor((i * (lines - last)) / (KILLS - last))),
    ...Arr.makeBy(last, (i) => lines - last + 1 + i),
  ];
  const outcomes: string[] = [];
  for (const at of points) {
    const from = yield* stateOf(prefix);
    const target = programsOf[Number(from === a)] ?? programsOf[0];
    yield* stoppedAt(at, target);
    const now = yield* stateOf(prefix);
    holds(`killed at line ${at} of ${lines}: the install is whole`, now === a || now === b);
    const previous = yield* stateOf(`${prefix}.previous`);
    holds(
      `killed at line ${at} of ${lines}: the previous one is whole`,
      previous === a || previous === b,
    );
    outcomes.push(['new', 'old'][Number(now === from)] ?? '');
  }
  const count = (kind: string) => outcomes.filter((outcome) => outcome === kind).length;
  holds('some kills leave the old install and some the new', count('old') > 0 && count('new') > 0);
  const left = yield* Fiber.interrupt(running).pipe(Effect.andThen(Fiber.await(running)));
  holds(
    'the command ran all the while',
    ran > KILLS &&
      !(left._tag === 'Failure' && left.cause.reasons.some((reason) => reason._tag === 'Fail')),
  );
  yield* install(argsFor(programsOf[0]));
  const beside = yield* fs.readDirectory(path.dirname(prefix));
  holds(
    'the next install clears what is left',
    beside.toSorted().join(' ') === 'manna manna.previous',
  );
  yield* Console.log(
    `kill: ${points.length} points of ${lines} lines, ${count('old')} left the old install, ${count('new')} the new; the command ran ${ran} times`,
  );
  return broken;
}, Effect.scoped);

/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport -- a host boundary: only Node's raw response can drop its line half sent, where Bun's own server ends the answer as a whole one. */

/**
 * The natural voice's checks. Its download runs on Peach, from a server of
 * its own that serves the pinned files and holds, cuts or spoils the one a
 * step names, so what a step sees never depends on how fast the host is. What
 * needs the model itself runs on the simulator, in the app's development
 * build, which alone has the probe: once in the release build, to see it has none.
 */

import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

import { BunCrypto, BunServices } from '@effect/platform-bun';
import {
  Array as Arr,
  Clock,
  Deferred,
  Duration,
  Effect,
  FileSystem,
  Layer,
  Option,
  Schedule,
  Schema,
  type Scope,
  Stream,
} from 'effect';
import type { Digest } from 'effect/crypto';
import { FetchHttpClient, type HttpClient } from 'effect/http';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { simctl } from '@manna/sim/mute';

import { BESIDE } from '../../app-one3/config/beside';
import { corrupted, fillPinned } from '../../scripts/natural-serve';
import { FILES, TOTAL_BYTES } from '../../src/natural/manifest';
import type { Peach } from '../one3/peach';
import { find, type Ground, must, type Phone, press } from '../one3/phone';
import type { Simulator } from '../one3/simulator';
import type { Step } from '../one3/step';

const ROOT = new URL('../..', import.meta.url).pathname;
const CACHE = `${ROOT}.one-heartseed/models`;
const BASE = 'heartseed/natural/base';
const CHOICE = 'heartseed/voice/choice';

const CRASHED = 'The natural voice stopped unexpectedly, so the system voice reads for now.';
/** The samples in a second of the natural voice's sound. */
const RATE = 24_000;
/** A pause longer than the verse, so a clock that ran through it has nothing left to play. */
const PAUSED = Duration.seconds(25);
const LOGGED = 'eventMessage CONTAINS "[natural]"';
/** What UIKit does when iOS says memory is short, called in the app by the debugger: simctl sends no memory warning. */
const WARN =
  'expression -l objc -- (void)[[UIApplication sharedApplication] performSelector:@selector(_performMemoryWarning)]';
const MODEL =
  'the Core ML model: its MLModel refuses it, “Unable to load model: …/KokoroProsody_v2.mlmodelc/. Compile the model with Xcode or `MLModel.compileModel(at:)`.”';

/** What the server does with a file it is asked for: `hold` sends half and waits for `serve`, `cut` sends half and drops the line, `spoil` changes one byte. */
type Ill = 'hold' | 'cut' | 'spoil';

/** The address a server listens on. */
const addressed = Schema.decodeUnknownEffect(Schema.Struct({ port: Schema.Int }));

/** The pinned files served on a port of their own until the step ends. */
const served = Effect.gen(function* () {
  yield* fillPinned(CACHE);
  const asked: Array<string> = [];
  const ills = new Map<string, Ill>();
  const waiting = new Map<string, () => void>();
  const files = yield* FileSystem.FileSystem;
  const held = new Map(
    yield* Effect.forEach(FILES, ({ path }) =>
      Effect.map(files.readFile(`${CACHE}/${path}`), (bytes) => [path, bytes] as const),
    ),
  );
  const answer = (request: IncomingMessage, response: ServerResponse) => {
    const path = (request.url ?? '').slice(1);
    const bytes = held.get(path);
    if (!bytes) return response.writeHead(404).end();
    asked.push(path);
    response.writeHead(200, { 'content-length': bytes.length });
    const ill = ills.get(path);
    if (ill === 'spoil') return response.end(corrupted(bytes));
    if (!ill) return response.end(bytes);
    const half = Math.floor(bytes.length / 2);
    if (ill === 'cut') return response.write(bytes.slice(0, half), () => response.destroy());
    waiting.set(path, () => response.end(bytes.slice(half)));
    return response.write(bytes.slice(0, half));
  };
  const server = yield* Effect.acquireRelease(
    Effect.sync(() => createServer(answer)),
    (made) =>
      Effect.sync(() => {
        made.close();
        made.closeAllConnections();
      }),
  );
  const port = yield* Effect.callback<number, Schema.SchemaError>((listening) => {
    server.listen(0, '127.0.0.1', () => {
      listening(Effect.map(addressed(server.address()), ({ port }) => port));
    });
  });
  return {
    base: `http://127.0.0.1:${port}/`,
    /** The paths asked for since the last call, in order. */
    asked: Effect.sync(() => asked.splice(0)),
    /** Does `ill` to the file at `index` each time it is asked for. */
    ail: (index: number, ill: Ill) => Effect.sync(() => ills.set(pathAt(index), ill)),
    /** Serves the file at `index` whole from now on, the rest of a held answer with it. */
    serve: (index: number) =>
      Effect.sync(() => {
        ills.delete(pathAt(index));
        waiting.get(pathAt(index))?.();
        waiting.delete(pathAt(index));
      }),
  };
});

const pathAt = (index: number) =>
  Option.match(Arr.get(FILES, index), { onNone: () => '', onSome: ({ path }) => path });

/** The whole percent downloaded once the files before `index` are in place. */
const percentAt = (index: number) =>
  Math.floor(
    (100 * Arr.take(FILES, index).reduce((sum, { bytes }) => sum + bytes, 0)) / TOTAL_BYTES,
  );

/** The probe's line `name`, without its name. */
const line = (phone: Phone<unknown>, name: string) =>
  Effect.map(phone.seen, (seen) =>
    Option.map(
      Arr.findFirst(seen, ({ label }) => label.startsWith(`${name} `)),
      ({ label }) => label.slice(name.length + 1),
    ),
  );

/** Waits up to 4 minutes for the probe's line `name` to match, and answers it. */
const until = (phone: Phone<unknown>, name: string, wanted: RegExp) =>
  line(phone, name).pipe(
    Effect.flatMap((said) => {
      const text = Option.getOrElse(said, () => 'not on the screen');
      return Effect.as(must(wanted.test(text), `${name} is "${text}", not ${wanted}`), text);
    }),
    Effect.retry({ times: 240, schedule: Schedule.spaced('1 second') }),
  );

/** The probe's line `name` reads `wanted` now. */
const reads = (phone: Phone<unknown>, name: string, wanted: string) =>
  Effect.flatMap(line(phone, name), (said) =>
    must(Option.contains(said, wanted), `${name} is ${JSON.stringify(said)}, not "${wanted}"`),
  );

const on = (store: Ground['store']): Ground => ({ store, scheme: 'light', text: 'usual' });

/** Waits for the files asked of the server to be exactly `wanted`. */
const askedFor = (said: ReadonlyArray<string>, wanted: ReadonlyArray<string>) =>
  must(
    said.join() === wanted.join(),
    `${said.length} files were asked for, from ${said[0]}, not ${wanted.length} from ${wanted[0]}`,
  );

const from = (index: number) => Arr.drop(FILES, index).map(({ path }) => path);

/** K2, K3: the app's own download, held twice to read its percent and ended once: what it fetched already is not asked for again. */
const downloads = (peach: Peach) =>
  Effect.gen(function* () {
    const models = yield* served;
    yield* models.ail(14, 'hold');
    yield* models.ail(20, 'hold');
    yield* peach.launch(on({ [BASE]: models.base }));
    yield* peach.open('probe/natural');
    yield* until(peach, 'line', new RegExp(`^Natural voice: downloading, ${percentAt(14)}%$`));
    yield* models.serve(14);
    yield* until(peach, 'line', new RegExp(`^Natural voice: downloading, ${percentAt(20)}%$`));
    yield* askedFor(yield* models.asked, from(0).slice(0, 21));
    yield* peach.relaunch;
    yield* peach.open('probe/natural');
    yield* until(peach, 'installed', /^20\/39$/);
    yield* models.serve(20);
    yield* until(peach, 'install', /^done/);
    yield* until(peach, 'installed', /^39\/39$/);
    yield* reads(peach, 'bytes', String(TOTAL_BYTES));
    yield* reads(peach, 'excluded', 'true');
    yield* askedFor(yield* models.asked, from(20));
  });

/** K2, K4: a launch at Off asks for nothing, the first tap onto Her starts it, and Off again neither stops it nor takes a file away. */
const offKeeps = (peach: Peach) =>
  Effect.gen(function* () {
    const models = yield* served;
    yield* models.ail(14, 'hold');
    yield* peach.launch(on({ [BASE]: models.base, [CHOICE]: 'off' }));
    yield* peach.open('probe/natural');
    yield* until(peach, 'installed', /^0\/39$/);
    yield* reads(peach, 'choice', 'off');
    yield* askedFor(yield* models.asked, []);
    yield* press(peach, 'Tap Voice');
    yield* until(peach, 'line', /downloading, 7%$/);
    yield* press(peach, 'Tap Voice');
    yield* until(peach, 'choice', /^him$/);
    yield* press(peach, 'Tap Voice');
    yield* until(peach, 'choice', /^off$/);
    yield* reads(peach, 'line', 'none');
    yield* models.serve(14);
    yield* until(peach, 'installed', /^39\/39$/);
    yield* askedFor(yield* models.asked, from(0));
  });

/** K2: a line that drops mid-file fails the download, and Try again fetches only what is missing. */
const cut = (peach: Peach) =>
  Effect.gen(function* () {
    const models = yield* served;
    yield* models.ail(14, 'cut');
    yield* peach.launch(on({ [BASE]: models.base }));
    yield* peach.open('probe/natural');
    yield* until(peach, 'line', /^Natural voice could not download\.$/);
    yield* until(peach, 'installed', /^14\/39$/);
    yield* models.serve(14);
    yield* models.asked;
    yield* press(peach, 'Try again');
    yield* until(peach, 'installed', /^39\/39$/);
    yield* askedFor(yield* models.asked, from(14));
  });

/** K3: a file with one wrong byte is fetched three times and never kept, and the download says it could not be checked. */
const spoiled = (peach: Peach) =>
  Effect.gen(function* () {
    const models = yield* served;
    yield* models.ail(28, 'spoil');
    yield* peach.launch(on({ [BASE]: models.base }));
    yield* peach.open('probe/natural');
    yield* until(peach, 'line', /^Natural voice could not be checked\.$/);
    yield* until(peach, 'installed', /^28\/39$/);
    yield* askedFor(yield* models.asked, [
      ...from(0).slice(0, 28),
      pathAt(28),
      pathAt(28),
      pathAt(28),
    ]);
    yield* models.serve(28);
    yield* press(peach, 'Try again');
    yield* until(peach, 'installed', /^39\/39$/);
  });

/** The app's development build, on the simulator over the store `phone` has, until the step ends. */
const developed = (phone: Simulator) =>
  Effect.gen(function* () {
    const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
    const fs = yield* FileSystem.FileSystem;
    const port = yield* Effect.sync(() => {
      const server = Bun.serve({ port: 0, fetch: () => new Response() });
      const free = String(server.port);
      void server.stop(true);
      return free;
    });
    const hymnal = `${ROOT}../hymnal/scripts`;
    const log = `${ROOT}.one-heartseed/shots/natural/dev.log`;
    const dev = yield* spawner.spawn(
      ChildProcess.make(
        'sh',
        [
          ...[`${hymnal}/one3-xcode.sh`, 'sh', `${hymnal}/one3-bin.sh`, 'dev', '--port', port],
          ...['--target', 'ios-simulator', '--device', phone.device],
        ],
        { cwd: `${ROOT}app-one3`, extendEnv: true, forceKillAfter: '5 seconds' },
      ),
    );
    const opened = yield* Deferred.make<void>();
    yield* Effect.forkScoped(
      dev.all.pipe(
        Stream.tap((said) =>
          Deferred.complete(opened, Effect.void).pipe(
            Effect.when(Effect.succeed(new TextDecoder().decode(said).includes('Opened '))),
          ),
        ),
        (said) => Stream.run(said, fs.sink(log)),
      ),
    );
    yield* Deferred.await(opened);
  });

/** The app's process on the simulator. */
const running = (phone: Simulator) =>
  Effect.gen(function* () {
    const jobs = yield* simctl('spawn', phone.device, ['launchctl', 'list'], Duration.minutes(1));
    const [pid = ''] = jobs
      .split('\n')
      .filter((job) => job.includes(BESIDE.bundleId))
      .flatMap((job) => job.split('\t'));
    yield* must(/^\d+$/.test(pid), 'the app is not running');
    return pid;
  });

/** What the module logged in the app's own process: the simulator's log keeps the lines of earlier runs. */
const logged = (phone: Simulator) =>
  Effect.flatMap(running(phone), (pid) =>
    simctl(
      'spawn',
      phone.device,
      [
        ...['log', 'show', '--last', '15m', '--style', 'compact'],
        ...['--predicate', `processID == ${pid} AND ${LOGGED}`],
      ],
      Duration.minutes(2),
    ),
  );

/** The app's first screen over an empty store; a link given before it is drawn is lost. */
const FIRST = 'Continue';

/** Opens the probe of the app as it stands, once its first screen is drawn. */
const probed = (phone: Simulator, voice = 'af_heart') =>
  Effect.gen(function* () {
    yield* find(phone, FIRST);
    yield* phone.open(`probe/natural?voice=${voice}`);
    yield* until(phone, 'voice', new RegExp(`^${voice}$`));
  });

/** The development build over a fresh store, its voice downloaded and loaded, on the probe in `voice`. */
const readied = (phone: Simulator, voice?: string) =>
  Effect.gen(function* () {
    const models = yield* served;
    yield* phone.launch(on({ [BASE]: models.base }));
    yield* developed(phone);
    yield* probed(phone, voice);
    yield* until(phone, 'app', /^Ready$/);
    yield* press(phone, 'Status');
    yield* until(phone, 'loaded', /^true$/);
  });

/** A whole reading: every word lit, in order, each of its chunks' frames as planned and its fall made. */
const whole = (phone: Simulator) =>
  Effect.gen(function* () {
    yield* until(phone, 'read', /^finished$/);
    yield* reads(phone, 'lit', '37/37');
    yield* reads(phone, 'order', 'ok');
    yield* reads(phone, 'chunks', '9');
    yield* reads(phone, 'frames', 'ok 9/9');
    yield* reads(phone, 'fall', '9/9 raised 0');
    yield* until(phone, 'first-word', /^[1-9]\d*$/);
    yield* until(phone, 'rtf', /^\d+\.\d\d$/);
    yield* until(phone, 'peak', /^[1-9]\d*$/);
  });

/** The seconds of sound a reading's log has scheduled, from its first chunk's start to its last one's end. */
const soundOf = (said: string) => {
  const chunks = [...said.matchAll(/\[natural\] play .* from=(\d+) to=(\d+) .* at=(\d+)/g)].map(
    ([, from, to, at]) => ({ at: Number(at), end: Number(at) + Number(to) - Number(from) }),
  );
  return (
    (Math.max(...chunks.map(({ end }) => end)) - Math.min(...chunks.map(({ at }) => at))) / RATE
  );
};

/** K1, K6, K7, K10, K12, K13: a reading in Her, paused once and gone on with, made on the CPU and played nowhere. */
const readByHer = (phone: Simulator) =>
  Effect.gen(function* () {
    yield* readied(phone);
    yield* press(phone, 'Load');
    yield* until(phone, 'load', /^\d+$/);
    const asked = yield* Clock.currentTimeMillis;
    yield* press(phone, 'Read');
    yield* until(phone, 'lit', /^[1-9]\d*\//);
    yield* press(phone, 'Pause');
    yield* Effect.sleep('1 second');
    const stopped = yield* Clock.currentTimeMillis;
    const paused = yield* until(phone, 'lit', /^\d+\/37$/);
    yield* must(paused !== '37/37', 'the reading ended before it could be paused');
    yield* Effect.sleep(PAUSED);
    yield* reads(phone, 'lit', paused);
    const resumed = yield* Clock.currentTimeMillis;
    yield* press(phone, 'Resume');
    yield* until(phone, 'read', /^finished$/);
    const ended = yield* Clock.currentTimeMillis;
    yield* whole(phone);
    const said = yield* logged(phone);
    yield* must(said.includes('units=cpuOnly'), 'the model was not loaded for the CPU alone');
    yield* must(said.includes('skipped=simulator'), 'no chunk’s sound was skipped');
    yield* must(!/\[natural\] play (?!.*skipped=simulator)/.test(said), 'a chunk was played aloud');
    const left = soundOf(said) - (stopped - asked) / 1000;
    const went = (ended - resumed) / 1000;
    yield* must(
      went >= left,
      `${went} s after the pause the verse was over, with ${left} s of it unread`,
    );
  });

/** K1: Him reads the same words, in his own voice. */
const readByHim = (phone: Simulator) =>
  Effect.gen(function* () {
    yield* readied(phone, 'bm_george');
    yield* press(phone, 'Read');
    yield* whole(phone);
    const said = yield* logged(phone);
    yield* must(said.includes('voice=bm_george.bin'), 'his voice was not loaded');
  });

/** Gives the running app a memory warning. */
const warn = (phone: Simulator) =>
  Effect.gen(function* () {
    const pid = yield* running(phone);
    const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
    const said = yield* spawner.string(
      ChildProcess.make('xcrun', ['lldb', '--batch', '-p', pid, '-o', WARN, '-o', 'detach'], {
        forceKillAfter: '5 seconds',
      }),
      { includeStderr: true },
    );
    yield* must(!said.includes('error:'), `the debugger gave no warning: ${said}`);
  });

/** K5: a memory warning during a reading changes nothing; after it, the model goes, and the next reading loads it again. */
const warned = (phone: Simulator) =>
  Effect.gen(function* () {
    yield* readied(phone);
    yield* press(phone, 'Read');
    yield* until(phone, 'lit', /^[1-9]\d*\//);
    yield* warn(phone);
    yield* whole(phone);
    yield* reads(phone, 'loaded', 'true');
    yield* warn(phone);
    yield* Effect.sleep('1 second');
    yield* press(phone, 'Status');
    yield* until(phone, 'loaded', /^false$/);
    yield* press(phone, 'Read');
    yield* until(phone, 'loaded', /^true$/);
    yield* whole(phone);
  });

/** K9: the app ended mid-reading: its next launch says so and keeps to the system voice, the one after says nothing and still keeps to it, and a tap of Voice gives the natural voice back. */
const fused = (phone: Simulator) =>
  Effect.gen(function* () {
    yield* readied(phone);
    yield* reads(phone, 'fuse', 'clear');
    yield* press(phone, 'Read');
    yield* until(phone, 'lit', /^[1-9]\d*\//);
    yield* phone.relaunch;
    yield* probed(phone);
    yield* until(phone, 'app', /^Ready$/);
    yield* reads(phone, 'crashed', 'true');
    yield* reads(phone, 'fuse', 'blown');
    yield* reads(phone, 'line', CRASHED);
    yield* phone.relaunch;
    yield* probed(phone);
    yield* until(phone, 'app', /^Ready$/);
    yield* reads(phone, 'crashed', 'false');
    yield* reads(phone, 'fuse', 'blown');
    yield* reads(phone, 'line', 'none');
    yield* press(phone, 'Tap Voice');
    yield* until(phone, 'fuse', /^clear$/);
  });

/** Q5: the release build given the probe's link leaves its first screen for an empty page, and keeps no base. */
const released = (phone: Simulator) =>
  Effect.gen(function* () {
    yield* phone.launch(on({}));
    yield* find(phone, FIRST);
    yield* phone.open('probe/natural?base=http://127.0.0.1:9/');
    yield* phone.seen.pipe(
      Effect.flatMap((seen) =>
        must(!seen.some(({ label }) => label === FIRST), 'the link opened no page'),
      ),
      Effect.retry({ times: 20, schedule: Schedule.spaced('1 second') }),
    );
    yield* Effect.sleep('2 seconds');
    const held = (yield* phone.seen).filter(({ role }) => /text|button/i.test(role));
    yield* must(held.length === 0, `the release build’s probe shows ${held.map((e) => e.label)}`);
    yield* must(Option.isNone(yield* phone.stored(BASE)), 'the release build kept the link’s base');
  });

const given = <E>(
  use: Effect.Effect<
    void,
    E,
    BunServices.BunServices | HttpClient.HttpClient | Digest.Digest | Scope.Scope
  >,
) => use.pipe(Effect.scoped, Effect.provide(services));

const services = Layer.mergeAll(BunServices.layer, FetchHttpClient.layer, BunCrypto.layer);

const peachSteps: ReadonlyArray<readonly [string, (peach: Peach) => Effect.Effect<void, unknown>]> =
  [
    [
      'the download’s percent rises, and after a relaunch only the files still missing are fetched (K2, K3)',
      (peach) => given(downloads(peach)),
    ],
    [
      'at Off nothing is fetched until the first tap onto Her, and Off again keeps the download and its files (K2, K4)',
      (peach) => given(offKeeps(peach)),
    ],
    [
      'a line cut mid-file says it could not download, and Try again goes on from there (K2)',
      (peach) => given(cut(peach)),
    ],
    [
      'a wrong byte is fetched three times, kept never, and said (K3)',
      (peach) => given(spoiled(peach)),
    ],
  ];

/** The checks of hs-natural. */
export const natural: ReadonlyArray<Step> = [
  {
    on: 'simulator',
    name: 'Her reads the verse whole, its frames and order right, standing still while paused, on the CPU and aloud nowhere (K1, K6, K7, K10, K12, K13)',
    lacks: MODEL,
    run: (phone) => given(readByHer(phone)),
  },
  {
    on: 'simulator',
    name: 'Him reads the verse whole (K1)',
    lacks: MODEL,
    run: (phone) => given(readByHim(phone)),
  },
  {
    on: 'simulator',
    name: 'a memory warning unloads the model after a reading and not during one, and the next reading loads it (K5)',
    lacks: MODEL,
    run: (phone) => given(warned(phone)),
  },
  {
    on: 'simulator',
    name: 'an app ended mid-reading says so once and keeps to the system voice until a tap of Voice (K9)',
    lacks: MODEL,
    run: (phone) => given(fused(phone)),
  },
  {
    on: 'simulator',
    name: 'the release build’s probe shows and does nothing (Q5)',
    lacks: 'a release build: it opens the app its dev server serves',
    run: (phone) => given(released(phone)),
  },
  ...peachSteps.map(([name, run]): Step => ({ on: 'peach', name, run })),
];

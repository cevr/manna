/**
 * A simulator's phone, for what Peach lacks: the release build of the One 3
 * app on `verify-heartseed-one3`, held muted from before it boots
 * (`@manna/sim/mute`) and shut down with the scope. Its store is written as
 * v2 leaves it: the file v2 keeps in its container, in v2's own table.
 */

import { Duration, Effect, FileSystem, Option, Path, Schema, Stream } from 'effect';
import { ChildProcessSpawner } from 'effect/process';

import {
  agentDevice,
  hold,
  Mute,
  type Quiet,
  recorder,
  simctl,
  simctlStill,
} from '@manna/sim/mute';
import { SET } from '@manna/sim/poster-setting';
import { succeed } from '@manna/sim/tools';

import { BESIDE } from '../../app-one3/config/beside';
import { type Ground, must, type Phone, type Picture, pictureOf, StepFailed } from './phone';

const NAME = 'verify-heartseed-one3';
const BUNDLE = BESIDE.bundleId;
/** The width of an iPhone 17, in points. */
const POINTS = 402;
const SHORT = Duration.minutes(2);
const LONG = Duration.minutes(10);

/** What iOS asks before it gives a link to the app. */
const PROMPT = `label="Open in “${BESIDE.name}”?"`;

/** Where v2 keeps the reader's data, from its container. */
const STORE = 'Library/one-kv-heartseed.sqlite';

const Devices = Schema.fromJsonString(
  Schema.Struct({
    devices: Schema.Record(
      Schema.String,
      Schema.Array(Schema.Struct({ name: Schema.String, udid: Schema.String })),
    ),
  }),
);

const Snapshot = Schema.fromJsonString(
  Schema.Struct({
    data: Schema.Struct({
      nodes: Schema.Array(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          rect: Schema.optionalKey(
            Schema.Struct({
              x: Schema.Finite,
              y: Schema.Finite,
              width: Schema.Finite,
              height: Schema.Finite,
            }),
          ),
        }),
      ),
    }),
  }),
);

/** A text as SQL writes it. */
const quoted = (text: string) => `'${text.replaceAll("'", "''")}'`;

/** The SQL that makes v2's store holding `store` and nothing else. */
export const v2Store = (store: Ground['store']) =>
  [
    'CREATE TABLE IF NOT EXISTS one_kv (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);',
    'DELETE FROM one_kv;',
    ...Object.entries(store).map(
      ([key, value]) =>
        `INSERT INTO one_kv (key, value) VALUES (${quoted(key)}, ${quoted(value)});`,
    ),
  ].join(' ');

/** A simulator's phone, whose screen can be filmed. */
export interface Simulator extends Phone<StepFailed> {
  /**
   * A film of the screen's top `height` points that began before `act` and
   * ended after it: a frame for each time the screen changed, in order.
   */
  readonly filmed: (
    name: string,
    height: number,
    act: Effect.Effect<unknown, StepFailed>,
  ) => Effect.Effect<ReadonlyArray<Picture>, StepFailed>;
  /** The booted simulator, held muted, for a tool that runs on it. */
  readonly device: Quiet;
  /** Opens a page of the running app by its link. */
  readonly open: (page: string) => Effect.Effect<void, StepFailed>;
}

/** The simulator's phone over the app built in `root`, its screenshots in `out`. */
export const simulatorOn = Effect.fn('One3.simulator')(function* (root: string, out: string) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const mute = yield* Mute;
  const tool = <A>(
    use: Effect.Effect<A, unknown, ChildProcessSpawner.ChildProcessSpawner | Mute>,
  ) =>
    use.pipe(
      Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
      Effect.provideService(Mute, mute),
      Effect.mapError((error) => StepFailed.make({ message: String(error) })),
    );

  const known = tool(simctlStill('list', ['devices', '-j'], SHORT)).pipe(
    Effect.flatMap((said) => tool(Schema.decodeEffect(Devices)(said))),
    Effect.map(({ devices }) =>
      Option.fromUndefinedOr(
        Object.values(devices)
          .flat()
          .find(({ name }) => name === NAME),
      ),
    ),
  );
  if (Option.isNone(yield* known)) yield* tool(simctlStill('create', [NAME, 'iPhone 17'], SHORT));
  const { udid } = yield* known.pipe(
    Effect.flatMap(
      Option.match({
        onNone: () => Effect.fail(StepFailed.make({ message: `no simulator ${NAME} was made` })),
        onSome: Effect.succeed,
      }),
    ),
  );
  const pin = ['--session', NAME, '--udid', udid, '--platform', 'ios'];
  const drive = (...args: ReadonlyArray<string>) => tool(agentDevice([...args, ...pin], SHORT));
  const still = (...args: Parameters<typeof simctlStill>) => tool(simctlStill(...args));

  const device = yield* Effect.acquireRelease(
    Effect.gen(function* () {
      const quiet = yield* tool(hold(NAME));
      const held = quiet(udid);
      yield* tool(simctl('boot', held, [], SHORT));
      yield* tool(simctl('bootstatus', held, ['-b'], LONG));
      yield* tool(simctl('spawn', held, SET, SHORT));
      return held;
    }),
    () =>
      Effect.ignore(drive('close')).pipe(
        Effect.andThen(Effect.ignore(still('shutdown', [udid], SHORT))),
        Effect.andThen(mute.release(NAME)),
      ),
  );

  const container = Effect.map(still('get_app_container', [udid, BUNDLE, 'data'], SHORT), (said) =>
    said.trim(),
  );
  const app = path.join(root, 'app-one3/.one/native/ios-simulator', `${BESIDE.name}.app`);

  const filmed: Simulator['filmed'] = (name, height, act) =>
    Effect.gen(function* () {
      const video = path.join(out, `${name}.mp4`);
      const dir = path.join(out, `${name}-frames`);
      yield* tool(fs.makeDirectory(dir, { recursive: true }));
      yield* Effect.scoped(
        Effect.gen(function* () {
          const film = yield* spawner
            .spawn(recorder(udid, video))
            .pipe(Effect.mapError((error) => StepFailed.make({ message: String(error) })));
          yield* tool(
            film.stderr.pipe(
              Stream.decodeText(),
              Stream.splitLines,
              Stream.filter((line) => line.includes('Recording started')),
              Stream.runHead,
              Effect.flatMap(Effect.fromOption),
              Effect.timeout(SHORT),
            ),
          );
          yield* act;
          yield* tool(film.kill({ killSignal: 'SIGINT' }));
        }),
      );
      const crop = `crop=iw:iw*${Math.ceil(height)}/${POINTS}:0:0`;
      yield* tool(
        succeed(
          'ffmpeg',
          [
            ...['-loglevel', 'error', '-i', video, '-fps_mode', 'passthrough'],
            ...['-vf', crop, path.join(dir, '%05d.png')],
          ],
          LONG,
        ),
      );
      const names = yield* tool(fs.readDirectory(dir));
      return yield* Effect.forEach(names.toSorted(), (each) =>
        pictureOf(path.join(dir, each), POINTS),
      );
    }).pipe(
      Effect.ensuring(
        Effect.ignore(fs.remove(path.join(out, `${name}-frames`), { recursive: true })),
      ),
    );

  const phone: Simulator = {
    filmed,
    device,
    open: (page) =>
      Effect.gen(function* () {
        yield* tool(simctl('openurl', device, [`heartseed://${page}`], SHORT));
        const asks = drive('wait', PROMPT, '3000').pipe(Effect.retry({ times: 10 }));
        if (yield* Effect.isSuccess(asks)) yield* drive('press', 'label="Open"', '--settle');
      }),
    launch: ({ store, scheme, text }) =>
      Effect.gen(function* () {
        yield* must(text === 'usual', 'text sizes are read on Peach');
        yield* Effect.ignore(drive('close'));
        yield* Effect.ignore(still('uninstall', [udid, BUNDLE], SHORT));
        yield* still('install', [udid, app], SHORT);
        const file = path.join(yield* container, STORE);
        yield* tool(fs.makeDirectory(path.dirname(file), { recursive: true }));
        yield* tool(succeed('sqlite3', [file, v2Store(store)], SHORT));
        yield* drive('open', BUNDLE, '--relaunch');
        yield* drive('settings', 'appearance', scheme);
      }),
    relaunch: Effect.asVoid(drive('open', BUNDLE, '--relaunch')),
    away: Effect.asVoid(drive('home')),
    back: Effect.asVoid(drive('open', BUNDLE)),
    seen: drive('snapshot', '--json').pipe(
      Effect.flatMap((said) => tool(Schema.decodeEffect(Snapshot)(said.slice(said.indexOf('{'))))),
      Effect.map(({ data }) =>
        data.nodes.flatMap(({ type = '', label = '', rect }) =>
          Option.match(Option.fromUndefinedOr(rect), {
            onNone: () => [],
            onSome: (at) => [{ role: type, label, ...at }],
          }),
        ),
      ),
    ),
    tap: (x, y) => Effect.asVoid(drive('press', String(Math.round(x)), String(Math.round(y)))),
    stored: (key) =>
      container.pipe(
        Effect.flatMap((home) =>
          tool(
            succeed(
              'sqlite3',
              [
                '-readonly',
                path.join(home, STORE),
                `SELECT value FROM one_kv WHERE key = ${quoted(key)};`,
              ],
              SHORT,
            ),
          ),
        ),
        Effect.map((said) => Option.liftPredicate(said.trim(), (value) => value !== '')),
      ),
    picture: (name) =>
      Effect.gen(function* () {
        const file = `${out}/${name}.png`;
        yield* still('io', [udid, 'screenshot', file], SHORT);
        return yield* pictureOf(file, POINTS);
      }),
  };
  return phone;
});

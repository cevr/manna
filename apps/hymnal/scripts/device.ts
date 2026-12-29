/**
 * `bun run build:app-one3:device`: builds the One 3 hymnal (`app-one3`) in
 * Release, its JS bundled in the app, signs it for the owner's iPhone and
 * installs it there beside the v2 hymnal, under its own bundle id
 * (`im.cvr.hymnal.one3`) and home-screen name (`Hymnal 3`), which this
 * build alone passes to `app-one3/one.config.ts` through `sideBySideEnv`:
 * every other build of the app, the simulator's included, is `Hymnal.app`.
 * `one build --target ios` (which also writes the types the release's check
 * reads) writes `.one/native/ios`, apart from the simulator's
 * `.one/native/ios-simulator`, so neither build reads the other's app; then
 * `one release ios --device-app --install-device`. No dev server, no
 * TestFlight. `--no-install` stops after the build and prints the app's
 * path, reading no phone, team or profile.
 *
 * Nothing machine-bound is kept in the repository; each is read at the run:
 * - the phone: `HYMNAL_DEVICE`, else the first paired, available physical
 *   iPhone `xcrun devicectl list devices` names;
 * - the team: `HYMNAL_TEAM_ID`, else the OU of the keychain's Apple
 *   Development certificate;
 * - the profile: `HYMNAL_PROFILE`, else the first development profile in
 *   Xcode's and MobileDevice's profile folders of that team, unexpired, whose
 *   app id covers the bundle id and whose devices hold the phone.
 *
 * The build number is the commit count, so each build from a later commit
 * replaces the one before it on the phone.
 */

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Clock,
  Config,
  Console,
  DateTime,
  Effect,
  FileSystem,
  Option,
  Path,
  Schema,
  Stdio,
  Stream,
} from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

/** The side-by-side build's bundle id, beside the v2 hymnal's `im.cvr.hymnal`. */
export const BUNDLE_ID = 'im.cvr.hymnal.one3';

/** The side-by-side build's home-screen name, beside the v2 hymnal's `Hymnal`. */
export const APP_NAME = 'Hymnal 3';

/** The environment `app-one3/one.config.ts` reads the side-by-side build's name and bundle id from. */
export const sideBySideEnv = { HYMNAL_APP_NAME: APP_NAME, HYMNAL_BUNDLE_ID: BUNDLE_ID };

/** A step of the phone build that could not go on, and what to do about it. */
class DeviceFailed extends Schema.TaggedError<DeviceFailed>()('DeviceFailed', {
  message: Schema.String,
}) {}

const Devices = Schema.Struct({
  result: Schema.Struct({
    devices: Schema.Array(
      Schema.Struct({
        hardwareProperties: Schema.Struct({
          udid: Schema.optionalKey(Schema.String),
          deviceType: Schema.optionalKey(Schema.String),
          reality: Schema.optionalKey(Schema.String),
        }),
        connectionProperties: Schema.Struct({ pairingState: Schema.optionalKey(Schema.String) }),
      }),
    ),
  }),
});
export type Devices = typeof Devices.Type;

/** The udid of the first paired, physical iPhone in `devicectl list devices --json-output`. */
export const phoneOf = (devices: Devices): Option.Option<string> =>
  Arr.findFirst(
    devices.result.devices,
    ({ hardwareProperties: hardware, connectionProperties: connection }) =>
      hardware.deviceType === 'iPhone' &&
      hardware.reality === 'physical' &&
      connection.pairingState === 'paired',
  ).pipe(Option.flatMap(({ hardwareProperties }) => Option.fromNullishOr(hardwareProperties.udid)));

/** The team of a certificate's subject line (`openssl x509 -noout -subject`): its OU. */
export const teamOf = (subject: string): Option.Option<string> =>
  Option.fromNullishOr(/\bOU\s*=\s*([A-Z0-9]+)/.exec(subject)?.[1]);

/** What a provisioning profile grants, read from its plist; `expires` in epoch milliseconds. */
export interface Profile {
  readonly team: string;
  readonly appId: string;
  readonly devices: ReadonlyArray<string>;
  readonly expires: number;
}

/** Whether `profile` signs `bundleId` of `team` for `udid` at `now` (epoch ms): its app id is that id or the team's wildcard. */
export const fits = (
  profile: Profile,
  want: {
    readonly team: string;
    readonly bundleId: string;
    readonly udid: string;
    readonly now: number;
  },
) =>
  profile.team === want.team &&
  (profile.appId === `${want.team}.${want.bundleId}` || profile.appId === `${want.team}.*`) &&
  profile.devices.includes(want.udid) &&
  profile.expires > want.now;

/** The `one release ios` arguments that sign the built device app for the phone and install it there. */
export const releaseArgs = (run: {
  readonly app: string;
  readonly out: string;
  readonly build: number;
  readonly team: string;
  readonly udid: string;
  readonly profile: string;
}) => [
  'release',
  'ios',
  '--device-app',
  run.app,
  '--out',
  run.out,
  '--build-number',
  String(run.build),
  '--team-id',
  run.team,
  '--install-device',
  run.udid,
  '--provisioning-profile',
  run.profile,
  '--expected-bundle-id',
  BUNDLE_ID,
];

/** Runs a command, its stdout piped and returned or left on the terminal, failing when it exits other than 0. */
const spawn = (
  command: string,
  args: ReadonlyArray<string>,
  cwd: string,
  stdout: 'pipe' | 'inherit',
  env: Record<string, string> = {},
) =>
  Effect.scoped(
    Effect.gen(function* () {
      const spawner = yield* ChildProcessSpawner;
      const child = yield* spawner.spawn(
        ChildProcess.make(command, args, {
          cwd,
          stdout,
          stderr: 'inherit',
          env,
          extendEnv: true,
          forceKillAfter: '3 seconds',
        }),
      );
      let text = '';
      if (stdout === 'pipe') text = yield* child.stdout.pipe(Stream.decodeText(), Stream.mkString);
      const code = Number(yield* child.exitCode);
      if (code !== 0)
        return yield* DeviceFailed.make({ message: `${command} ${args.join(' ')} exited ${code}` });
      return text;
    }),
  );

/** `command` run over `contents` written to a scratch file, whose path ends its arguments; its stdout. */
const overFile = (
  contents: string,
  suffix: string,
  command: string,
  args: ReadonlyArray<string>,
  cwd: string,
) =>
  Effect.scoped(
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const file = yield* fs.makeTempFileScoped({ suffix });
      yield* fs.writeFileString(file, contents);
      return yield* spawn(command, [...args, file], cwd, 'pipe');
    }),
  );

/** A profile file's grant, read through `security cms` and `plutil -extract`; none when it cannot be read. */
const profileAt = (file: string, cwd: string) =>
  Effect.scoped(
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const plist = yield* fs.makeTempFileScoped({ suffix: '.plist' });
      yield* fs.writeFileString(
        plist,
        yield* spawn('security', ['cms', '-D', '-i', file], cwd, 'pipe'),
      );
      const extract = (key: string, format: 'raw' | 'json') =>
        spawn('plutil', ['-extract', key, format, '-o', '-', plist], cwd, 'pipe').pipe(
          Effect.map((text) => text.trim()),
        );
      const devices = yield* extract('ProvisionedDevices', 'json').pipe(
        Effect.flatMap(Schema.decodeEffect(Schema.fromJsonString(Schema.Array(Schema.String)))),
        Effect.orElseSucceed((): ReadonlyArray<string> => []),
      );
      return {
        team: yield* extract('TeamIdentifier.0', 'raw'),
        appId: yield* extract('Entitlements.application-identifier', 'raw'),
        devices,
        expires: DateTime.make(yield* extract('ExpirationDate', 'raw')).pipe(
          Option.map(DateTime.toEpochMillis),
          Option.getOrElse(() => 0),
        ),
      } satisfies Profile;
    }),
  ).pipe(Effect.option);

/** The value of `name` in the environment, else what `fallback` finds. */
const fromEnv = <E, R>(name: string, fallback: Effect.Effect<string, E, R>) =>
  Config.option(Config.String(name)).pipe(
    Effect.flatMap(Option.match({ onSome: Effect.succeed, onNone: () => fallback })),
  );

if (import.meta.main)
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const app = path.resolve(import.meta.dir, '..');
    const home = yield* Config.String('HOME');

    const root = path.join(app, 'app-one3');
    const one = path.join(app, 'scripts/one3-bin.sh');
    const built = path.join(root, '.one', 'native', 'ios', `${APP_NAME}.app`);
    const buildApp = Effect.gen(function* () {
      yield* spawn('bun', ['vite/hymnal-gen.ts'], app, 'inherit');
      yield* spawn('sh', [one, 'build', '--target', 'ios'], root, 'inherit', sideBySideEnv);
      if (!(yield* fs.exists(built)))
        return yield* DeviceFailed.make({ message: `one build wrote no ${built}` });
    });

    if ((yield* (yield* Stdio.Stdio).args).includes('--no-install')) {
      yield* Console.log(`device: Release build of ${BUNDLE_ID}, not installed`);
      yield* buildApp;
      return yield* Console.log(built);
    }

    const udid = yield* fromEnv(
      'HYMNAL_DEVICE',
      Effect.scoped(
        Effect.gen(function* () {
          const file = yield* fs.makeTempFileScoped({ suffix: '.json' });
          yield* spawn(
            'xcrun',
            ['devicectl', 'list', 'devices', '--quiet', '--json-output', file],
            app,
            'pipe',
          );
          const devices = yield* Schema.decodeEffect(Schema.fromJsonString(Devices))(
            yield* fs.readFileString(file),
          );
          return yield* phoneOf(devices).pipe(
            Effect.fromOption,
            Effect.mapError(() =>
              DeviceFailed.make({
                message: 'no paired iPhone: connect and unlock it, or set HYMNAL_DEVICE',
              }),
            ),
          );
        }),
      ),
    );

    const team = yield* fromEnv(
      'HYMNAL_TEAM_ID',
      Effect.gen(function* () {
        const pem = yield* spawn(
          'security',
          ['find-certificate', '-c', 'Apple Development', '-p'],
          app,
          'pipe',
        );
        const subject = yield* overFile(
          pem,
          '.pem',
          'openssl',
          ['x509', '-noout', '-subject', '-in'],
          app,
        );
        return yield* teamOf(subject).pipe(
          Effect.fromOption,
          Effect.mapError(() =>
            DeviceFailed.make({
              message: 'no Apple Development certificate: sign into Xcode, or set HYMNAL_TEAM_ID',
            }),
          ),
        );
      }),
    );

    const profile = yield* fromEnv(
      'HYMNAL_PROFILE',
      Effect.gen(function* () {
        const folders = [
          path.join(home, 'Library/Developer/Xcode/UserData/Provisioning Profiles'),
          path.join(home, 'Library/MobileDevice/Provisioning Profiles'),
        ];
        const files = yield* Effect.forEach(folders, (folder) =>
          fs.readDirectory(folder).pipe(
            Effect.map((names) =>
              names
                .filter((name) => name.endsWith('.mobileprovision'))
                .map((name) => path.join(folder, name)),
            ),
            Effect.orElseSucceed(() => []),
          ),
        );
        const now = yield* Clock.currentTimeMillis;
        const fitting = yield* Effect.forEach(files.flat(), (file) =>
          profileAt(file, app).pipe(
            Effect.map((grant) =>
              Option.filter(grant, (read) =>
                fits(read, { team, bundleId: BUNDLE_ID, udid, now }),
              ).pipe(Option.as(file)),
            ),
          ),
        );
        return yield* Arr.head(Arr.getSomes(fitting)).pipe(
          Effect.fromOption,
          Effect.mapError(() =>
            DeviceFailed.make({
              message: `no development profile of team ${team} covers ${BUNDLE_ID} on this phone: build any app for it once in Xcode, or set HYMNAL_PROFILE`,
            }),
          ),
        );
      }),
    );

    const build = Number(
      (yield* spawn('git', ['rev-list', '--count', 'HEAD'], app, 'pipe')).trim(),
    );
    yield* Console.log(`device: Release build ${build} of ${BUNDLE_ID} for the paired iPhone`);
    yield* buildApp;
    const out = path.join(root, 'dist', 'ios');
    yield* spawn(
      'sh',
      [one, ...releaseArgs({ app: built, out, build, team, udid, profile })],
      root,
      'inherit',
    );
  }).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);

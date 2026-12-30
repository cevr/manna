/**
 * No simulator starts unless its sound is held off the Mac's speakers: `sim
 * boot` asks the mute (a stand-in here, recorded beside every tool the host
 * runs) before its first simctl call, a mute that refuses ends the boot with
 * no simctl call at all, and a boot that is interrupted, or a `sim down`,
 * ends the mute after the simulator is shut down.
 */
import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, it } from 'effect-bun-test';
import {
  Console,
  Deferred,
  Duration,
  Effect,
  Exit,
  Fiber,
  FileSystem,
  Layer,
  Path,
  Runtime,
  Schema,
  Sink,
  Stream,
} from 'effect';
import { HttpClient } from 'effect/http';
import { type ChildProcess, ChildProcessSpawner } from 'effect/process';

import { runSim } from './command.ts';
import { DriveLive, type Place } from './drive.ts';
import { MuteRefused } from './errors.ts';
import { hermesApp } from './fixtures/hermes-app.ts';
import { decodeResult } from './fixtures/lines.ts';
import { probeApp } from './fixtures/probe.ts';
import { agentDevice, hold, Mute, MuteLive } from './mute.ts';
import { told } from './script.ts';

const UDID = '9EB6603E-F956-4357-BB74-543644BC3E2C';
const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.toType(Schema.Unknown)));

const lineOf = (command: ChildProcess.Command) => {
  if (command._tag !== 'StandardCommand') return command._tag;
  return [command.command, ...command.args].join(' ');
};

const answered = (stdout: string, exitCode: Effect.Effect<number>) =>
  ChildProcessSpawner.makeHandle({
    pid: ChildProcessSpawner.ProcessId(4_099_997),
    exitCode: Effect.map(exitCode, ChildProcessSpawner.ExitCode),
    isRunning: Effect.succeed(false),
    kill: () => Effect.void,
    stdin: Sink.drain,
    stdout: Stream.encodeText(Stream.make(stdout)),
    stderr: Stream.empty,
    all: Stream.empty,
    getInputFd: () => Sink.drain,
    getOutputFd: () => Stream.empty,
    unref: Effect.succeed(Effect.void),
  });

const devices = encodeJson({
  devices: { ios: [{ name: probeApp.simulator, udid: UDID, state: 'Shutdown' }] },
});

/** A host whose simulator is shut down and never finishes booting; every tool it runs and every ask of its mute lands in `events`, in order. */
const hostWith = (held: Effect.Effect<void, MuteRefused>) =>
  Effect.gen(function* () {
    const events: Array<string> = [];
    const booting = yield* Deferred.make<void>();
    const spawner = ChildProcessSpawner.make((command) =>
      Effect.gen(function* () {
        const line = lineOf(command);
        events.push(line);
        if (line === 'xcrun simctl list devices -j') return answered(devices, Effect.succeed(0));
        if (line.startsWith('ps ')) return answered('Wed Dec 30 00:00:00 2026', Effect.succeed(0));
        if (line.startsWith('xcrun simctl bootstatus')) {
          yield* Deferred.completeWith(booting, Effect.void);
          return answered('', Effect.never);
        }
        return answered('', Effect.succeed(0));
      }),
    );
    const mute = Mute.of({
      hold: (simulator) =>
        Effect.suspend(() => {
          events.push(`hold ${simulator}`);
          return held;
        }),
      release: (simulator) =>
        Effect.sync(() => {
          events.push(`release ${simulator}`);
          return 'whole run peak=-9.0 dBFS';
        }),
      held: Effect.succeed(true),
    });
    const services = Layer.mergeAll(
      Layer.succeed(ChildProcessSpawner.ChildProcessSpawner, spawner),
      Layer.succeed(Mute, mute),
      Layer.succeed(
        HttpClient.HttpClient,
        HttpClient.make(() => Effect.never),
      ),
    );
    return { events, booting, services };
  });

type Host = Effect.Success<ReturnType<typeof hostWith>>;

/** Run `sim <args>` on `host` over a state folder that holds `session`: its exit and its printed results. */
const simOn = (host: Host, args: ReadonlyArray<string>, session: ReadonlyArray<string> = []) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const app = yield* hermesApp;
    const state = yield* fs.makeTempDirectoryScoped();
    yield* Effect.forEach(session, (text) =>
      fs.writeFileString(path.join(state, 'session.json'), text.replaceAll('<state>', state)),
    );
    const place: Place = {
      app,
      state,
      script: path.join(app, 'scripts', 'sim.ts'),
      features: path.join(state, 'features'),
      warm: [],
      config: probeApp,
    };
    const printed: Array<string> = [];
    const console: Console.Console = {
      ...globalThis.console,
      log: (...line: ReadonlyArray<unknown>) => void printed.push(line.join(' ')),
      error: () => {},
    };
    const exit = yield* Effect.exit(
      runSim(place, [...args, '--state', state]).pipe(
        Effect.provideService(Console.Console, console),
      ),
    );
    return { exit, printed: printed.map((line) => decodeResult(line)) };
  }).pipe(
    Effect.provide(
      Layer.provideMerge(DriveLive, Layer.provideMerge(host.services, BunServices.layer)),
    ),
  );

const ofSimulator = (events: ReadonlyArray<string>) =>
  events.filter((line) => /^(xcrun simctl|hold|release) /.test(line));

const bootArgs = ['boot', '--platform', 'ios', '--port', String(probeApp.ports.default)];

const refusal = MuteRefused.make({ simulator: probeApp.simulator, reason: 'no tap; update macOS' });

/** The live mute where `sim-mute hold verify-probe` fails as it does before macOS 14.2. */
const muteOnOldMac = Layer.provideMerge(
  MuteLive,
  Layer.merge(
    BunServices.layer,
    Layer.succeed(
      ChildProcessSpawner.ChildProcessSpawner,
      ChildProcessSpawner.make((command) => {
        const asked = lineOf(command).endsWith('/sim-mute hold verify-probe');
        return Effect.succeed(
          answered(
            'sim-mute: macOS 13.0 has no process taps; update it\n',
            Effect.succeed(Number(asked)),
          ),
        );
      }),
    ),
  ),
);

/** The live mute over a host that answers each command with its own words. */
const muteOverEcho = Layer.provideMerge(
  MuteLive,
  Layer.merge(
    BunServices.layer,
    Layer.succeed(
      ChildProcessSpawner.ChildProcessSpawner,
      ChildProcessSpawner.make((command) =>
        Effect.succeed(answered(`ran ${lineOf(command)}`, Effect.succeed(0))),
      ),
    ),
  ),
);

describe('the mute', () => {
  it.scoped(
    'is held before any simctl call of a boot, and an interrupted boot shuts down and lets go',
    () =>
      Effect.gen(function* () {
        const host = yield* hostWith(Effect.void);
        const running = yield* Effect.forkChild(simOn(host, bootArgs));
        yield* Deferred.await(host.booting);
        yield* Fiber.interrupt(running);
        expect(ofSimulator(host.events)).toEqual([
          `hold ${probeApp.simulator}`,
          'xcrun simctl list devices -j',
          'xcrun simctl list devices -j',
          `xcrun simctl boot ${UDID}`,
          `xcrun simctl bootstatus ${UDID} -b`,
          `xcrun simctl shutdown ${UDID}`,
          `release ${probeApp.simulator}`,
        ]);
      }),
  );

  it.scoped('that refuses ends the boot with no simctl call, saying why and what fixes it', () =>
    Effect.gen(function* () {
      const host = yield* hostWith(Effect.fail(refusal));
      const { exit, printed } = yield* simOn(host, bootArgs);
      expect(Exit.isFailure(exit)).toBe(true);
      expect(host.events.filter((line) => line.includes('simctl'))).toEqual([]);
      expect(printed).toMatchObject([
        {
          ok: false,
          error: { _tag: 'MuteRefused' },
          message: `${probeApp.simulator} cannot be muted, so nothing was started: no tap; update macOS`,
        },
      ]);
    }),
  );

  it.scoped('ends with sim down, after the simulator is shut down, and says what was played', () =>
    Effect.gen(function* () {
      const host = yield* hostWith(Effect.void);
      const { printed } = yield* simOn(
        host,
        ['down'],
        [
          encodeJson({
            platform: 'ios',
            out: '<state>/out',
            port: probeApp.ports.default,
            serverPid: 4242,
            udid: UDID,
            bootedAt: '2026-12-30T00:00:00.000Z',
          }),
        ],
      );
      expect(ofSimulator(host.events)).toEqual([
        `xcrun simctl shutdown ${UDID}`,
        `release ${probeApp.simulator}`,
      ]);
      expect(printed).toMatchObject([{ ok: true, detail: { mute: 'whole run peak=-9.0 dBFS' } }]);
    }),
  );

  it.effect("refuses with the tool's own last line when the holder cannot start", () =>
    Effect.gen(function* () {
      const refused = yield* Effect.flip(hold('verify-probe'));
      expect(refused.reason).toBe('macOS 13.0 has no process taps; update it');
    }).pipe(Effect.provide(muteOnOldMac)),
  );

  it.effect('is held before a driver runs, and only then', () =>
    Effect.gen(function* () {
      const press = agentDevice(['press'], Duration.seconds(1));
      expect((yield* Effect.flip(press))._tag).toBe('MuteRefused');
      yield* hold('verify-probe');
      expect(yield* press).toBe('ran agent-device press');
    }).pipe(Effect.provide(muteOverEcho)),
  );

  it.effect("that refuses ends a script with one line and no runtime's stack", () =>
    Effect.gen(function* () {
      const printed: Array<string> = [];
      const console: Console.Console = {
        ...globalThis.console,
        error: (...line: ReadonlyArray<unknown>) => void printed.push(line.join(' ')),
      };
      const failed = yield* Effect.flip(told(Effect.fail(refusal))).pipe(
        Effect.provideService(Console.Console, console),
      );
      expect(printed).toEqual([
        `${probeApp.simulator} cannot be muted, so nothing was started: no tap; update macOS`,
      ]);
      expect(Runtime.getErrorReported(failed)).toBe(false);
    }),
  );
});

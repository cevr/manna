/**
 * The source a build hears, by the device it runs on. It is the module's
 * replay of a scripted recital only in a development build (`dev`) on the
 * simulator, which can never listen; every other build hears the
 * microphone. A device read (`./device`) that fails or hangs counts as a
 * device.
 */

import { Duration, Effect, Layer } from 'effect';
import passage from 'virtual:heartseed-passage';

import type { DictationSource } from '../dictation';
import { recite, type DictationStep } from '../dictation/script';
import { SIMULATOR_PLAN, sourceKind } from '../sayit/source';
import { Device } from './device';

/** How long the device's read may take before the app counts itself on a device. */
const DEVICE_WAIT = Duration.seconds(2);

/** Whether the app runs on the simulator, by the device's own word within the wait. */
const onSimulator = Effect.flatMap(Device, (device) => device.simulator).pipe(
  Effect.timeout(DEVICE_WAIT),
  Effect.orElseSucceed(() => false),
);

/** The source this build hears, over the host's two: `microphoneSource`, or `replaySource` of the simulator's recital. */
export const heardSource = ({
  dev,
  microphoneSource,
  replaySource,
}: {
  readonly dev: boolean;
  readonly microphoneSource: Layer.Layer<DictationSource>;
  readonly replaySource: (steps: readonly DictationStep[]) => Layer.Layer<DictationSource>;
}): Layer.Layer<DictationSource, never, Device> =>
  Layer.unwrap(
    Effect.gen(function* () {
      const simulator = yield* onSimulator;
      const kind = sourceKind({ dev, simulator });
      yield* Effect.logInfo('sayit.source').pipe(Effect.annotateLogs({ kind }));
      if (kind === 'replay') return replaySource(recite(passage.text, SIMULATOR_PLAN));
      return microphoneSource;
    }),
  );

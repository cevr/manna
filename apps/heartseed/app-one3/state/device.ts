/** What the app asks of the phone itself, over whatever answers: whether it is the simulator, and the soft tick of a word lit. */

import { Effect, Layer } from 'effect';

import { Device } from '../../src/app/device';
import { Haptics } from '../../src/sayit';

/** The device by the host's device info, whose read may fail. */
export const deviceOn = (
  info: () => Promise<{ readonly isSimulator: boolean }>,
): Layer.Layer<Device> =>
  Layer.succeed(
    Device,
    Device.of({ simulator: Effect.map(Effect.tryPromise(info), (read) => read.isSimulator) }),
  );

/** Say it's tick by the host's haptics: one soft impact. */
export const hapticsOn = (impact: (style: 'soft') => void): Layer.Layer<Haptics> =>
  Layer.succeed(Haptics, Haptics.of({ tick: Effect.sync(() => impact('soft')) }));

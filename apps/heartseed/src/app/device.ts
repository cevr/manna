/**
 * What the app asks of the device it runs on, apart from the host that
 * answers: whether it is the simulator. Each tree gives its own layer over
 * its framework's device info; an answer may fail or never come, and what
 * the app does then is the asker's (`./heard`).
 */

import { Context, type Effect } from 'effect';

/** The device the app runs on. */
export class Device extends Context.Service<
  Device,
  {
    /** Whether the app runs on the simulator, as the host's device info says; fails as its read fails. */
    readonly simulator: Effect.Effect<boolean, unknown>;
  }
>()('@manna/heartseed/Device') {}

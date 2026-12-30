/**
 * A script's edge, for one that reaches a simulator without `sim`: `script`
 * runs it over Bun and the live mute, and a mute that cannot be held ends it
 * with one line and exit code 1. Any other failure is reported as the runtime
 * reports it.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, Layer, Option, Schema } from 'effect';

import { MuteRefused } from './errors.ts';
import { type Mute, MuteLive } from './mute.ts';

const Host = Layer.provideMerge(MuteLive, BunServices.layer);

const isRefusal = Schema.is(MuteRefused);

/** The program, with a mute that refuses told in its one line. */
export const told = <A, E, R>(program: Effect.Effect<A, E, R>) =>
  Effect.tapError(program, (error) =>
    Option.match(Option.liftPredicate(error, isRefusal), {
      onNone: () => Effect.void,
      onSome: (refused) => Console.error(refused.message),
    }),
  );

/** Run the process's script to its end. */
export const script = <A, E>(program: Effect.Effect<A, E, Mute | BunServices.BunServices>) =>
  BunRuntime.runMain(Effect.provide(told(program), Host));

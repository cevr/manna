import { TypeSafeClient, TypeSafeDecisionModel } from '@effect/ai-typesafe';
import { Config, Effect, Layer, Option, Redacted } from 'effect';
import { AiError, DecisionModel } from 'effect/ai';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

/** How long the keychain may take: a locked one waits on its unlock dialog, and the push with it. */
const KEYCHAIN_DEADLINE = '2 seconds';

/**
 * The keychain's TypeSafe key: `security` prints it, or nothing when the item
 * or the tool is missing; none past `KEYCHAIN_DEADLINE` (a `security` that
 * ignores the SIGTERM then is killed a second later).
 */
const keychainKey = Effect.flatMap(ChildProcessSpawner, (spawner) =>
  spawner.string(
    ChildProcess.make(
      'security',
      ['find-generic-password', '-s', 'typesafe-api-key', '-a', 'bible-tools', '-w'],
      { forceKillAfter: '1 second' },
    ),
  ),
).pipe(
  Effect.timeoutOption(KEYCHAIN_DEADLINE),
  Effect.map(Option.flatMap((out) => Option.liftPredicate(out.trim(), (key) => key !== ''))),
  Effect.orElseSucceed(() => Option.none<string>()),
);

/** The TypeSafe key: `TYPESAFE_API_KEY`, else the keychain's, else none. */
const typesafeKey = Effect.gen(function* () {
  const fromEnv = yield* Config.option(Config.Redacted('TYPESAFE_API_KEY')).pipe(
    Effect.orElseSucceed(() => Option.none<Redacted.Redacted<string>>()),
  );
  if (Option.isSome(fromEnv)) return fromEnv;
  return Option.map(yield* keychainKey, (key) => Redacted.make(key));
});

/**
 * A model that refuses every question as asked with no key: it reads no key,
 * from the environment or the keychain, and calls no host. The lint asks it
 * when it finds no key, and a review (`lint:judged --review`) asks it always.
 */
export const refusingModel = Layer.effect(DecisionModel.DecisionModel)(
  DecisionModel.make({
    decide: () =>
      Effect.fail(
        AiError.make({
          module: 'JudgedLint',
          method: 'decide',
          reason: AiError.AuthenticationError.make({ kind: 'MissingKey' }),
        }),
      ),
  }),
);

/**
 * The model the lint asks, `model` (the lint config's `settings.judged.model`)
 * on TypeSafe's own host (no config names another, so the key goes nowhere
 * else), over its key.
 */
export const judgedModel = (model: string) =>
  Layer.unwrap(
    Effect.map(
      typesafeKey,
      Option.match({
        onNone: () => refusingModel,
        onSome: (apiKey) =>
          TypeSafeDecisionModel.layer({ model }).pipe(
            Layer.provide(TypeSafeClient.layer({ apiKey })),
          ),
      }),
    ),
  );

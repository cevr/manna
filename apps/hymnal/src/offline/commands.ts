/** The Downloads section's commands and its progress over a given cache layer: no platform, so v2 and the One 3 app share them. */
import { Data, Effect, type Layer, Stream } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { Offline, empty } from './cache';

export type Action = Data.TaggedEnum<{
  Open: { readonly number: number };
  All: {};
  Cancel: {};
  Delete: {};
}>;
export const Action = Data.taggedEnum<Action>();
/** The progress and player runtimes share this exact layer in one registry. */
export const downloadsOn = (layer: Layer.Layer<Offline>) => {
  const runtime = Atom.runtime(layer);
  const served = AsyncResult.success(empty);
  const progress = runtime
    .atom(Stream.unwrap(Effect.map(Offline, (cache) => cache.changes)), { initialValue: empty })
    .pipe(Atom.withServerValue(() => served));
  const send = runtime.fn(
    Effect.fn('Offline.command')(function* (action: Action) {
      const cache = yield* Offline;
      return yield* Action.$match(action, {
        Open: ({ number }) => cache.shown(number),
        All: () => cache.downloadAll,
        Cancel: () => cache.cancel,
        Delete: () => cache.deleteAll,
      });
    }),
    { concurrent: true },
  );
  return { progress, send };
};

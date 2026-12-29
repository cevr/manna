import { mark } from 'virtual:course-mark';

import { Effect } from 'effect';
import { Machine } from 'effect-machine';
import * as ActorAtom from 'effect-machine/atom';
import { FetchHttpClient } from 'effect/http';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';

import { fetchFile, FileEvent, fileMachine, FileState } from './file-machine.ts';

const runtime = Atom.runtime(FetchHttpClient.layer);

const spawned = Atom.family((name: string) =>
  Atom.keepAlive(
    runtime.atom(
      Machine.scoped(
        Machine.spawn(fileMachine(fetchFile(`/course/${name}-${mark}.json`))).pipe(
          Effect.tap((actor) => actor.start),
        ),
      ),
    ),
  ),
);

/** A served file by its name, asked for when first read and kept for the life of the page. Writing to it asks again. */
export const fileAtom = Atom.family((name: string) =>
  Atom.writable(
    (get): FileState => {
      const actor = get(spawned(name));
      if (!AsyncResult.isSuccess(actor)) return FileState.Loading;
      return get(ActorAtom.make(actor.value));
    },
    (ctx, _: 'again') => {
      const actor = ctx.get(spawned(name));
      if (AsyncResult.isSuccess(actor)) ctx.set(ActorAtom.make(actor.value), FileEvent.Again);
    },
  ),
);

/** Where the diagram of Haskell's Outline Study is served. */
export const DIAGRAM = `/course/diagram-${mark}.png`;

/* oxlint-disable effect/noNullish, effect/noTernary, effect/noGlobals -- JSX: `Show` narrows by undefined; asking again opens the page anew, which only the window can. */
import { useAtomValue } from '@manna/atom-solid';
import { type JSX, Show } from '@solidjs/web';
import { type Effect, Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';

/** Code of the site that only a page which needs it downloads: asked for when first read, and kept. */
export const fetched = <A, E>(code: Effect.Effect<A, E>) => Atom.keepAlive(Atom.make(code));

/** Fetched code, given to `children` once it is here, with the wait and the failure told in its place. */
export const Fetched = <A, E>(props: {
  readonly code: ReturnType<typeof fetched<A, E>>;
  readonly children: (code: A) => JSX.Element;
}) => {
  const loaded = useAtomValue(() => props.code);
  return (
    <Show
      when={Option.getOrUndefined(AsyncResult.value(loaded()))}
      keyed
      fallback={
        <Show when={AsyncResult.isFailure(loaded())} fallback={<p role="status">Loading…</p>}>
          <div role="alert" class="failed">
            <p>This page did not load. Check the connection, then try again.</p>
            <button type="button" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        </Show>
      }
    >
      {(code) => props.children(code)}
    </Show>
  );
};

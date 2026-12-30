/* oxlint-disable effect/noNullish, effect/noTernary, effect/noGlobals -- JSX: `Show` narrows by undefined; asking again opens the page anew, which only the window can. */
import { useAtomValue } from '@manna/atom-solid';
import { type JSX, Show } from '@solidjs/web';
import { Effect, Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';

/** The chart's view with its sheet and its records, which only a reader who opens the chart downloads: asked for when first read, and kept. */
const view = Atom.keepAlive(
  Atom.make(
    Effect.tryPromise(() => import('@manna/chart1844/page')).pipe(Effect.map(({ App }) => App)),
  ),
);

/** The chart, within what `children` puts about it once it is here, with the wait and the failure told in its place. */
export const ChartPage = (props: { readonly children: (chart: JSX.Element) => JSX.Element }) => {
  const loaded = useAtomValue(() => view);
  return (
    <Show
      when={Option.getOrUndefined(AsyncResult.value(loaded()))}
      keyed
      fallback={
        <Show when={AsyncResult.isFailure(loaded())} fallback={<p role="status">Loading…</p>}>
          <div role="alert" class="failed">
            <p>The chart did not load. Check the connection, then try again.</p>
            <button type="button" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        </Show>
      }
    >
      {(Chart) => props.children(<Chart />)}
    </Show>
  );
};

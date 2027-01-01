import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { StopId } from '@manna/reckonings/stop-ids';
import type { TourFile } from '../content/schema.ts';
import { Link } from './go.ts';
import { to } from './url.ts';

type Stop = TourFile['stops'][number];

/** Where a stop opens: its own page once it is written, and until then the chapter of the story that tells it. */
const opensAt = (stop: Stop) => {
  if (stop.isWritten) return to.stop({ stop: stop.id, to: '' });
  return to.told(stop.chapter);
};

/** The stops of the tour in the order they are read. */
export const TourPage = (props: { readonly tour: TourFile }) => (
  <article class="page text">
    <h1>The tour</h1>
    <p class="lead">
      The history on the chart in {props.tour.stops.length} stops, from before the earth was made
      until it is made new.
    </p>
    <p class="under">
      A stop marked “in the story” is not written yet. Its link opens the chapter of the story on
      the chart that tells it.
    </p>
    <ol class="contents">
      <For each={props.tour.stops}>
        {(stop) => (
          <li>
            <Link href={opensAt(stop)}>{stop.title}</Link>
            <Show when={!stop.isWritten}>
              {' '}
              <span class="fine nb">in the story</span>
            </Show>
          </li>
        )}
      </For>
    </ol>
  </article>
);

/** The page at the address of a stop that is not written yet. */
export const UnwrittenPage = (props: { readonly tour: TourFile; readonly stop: StopId }) => (
  <article class="page text">
    <For each={props.tour.stops.filter(({ id }) => id === props.stop)}>
      {(stop) => (
        <>
          <p class="kicker">
            <Link href={to.tour()}>The tour</Link>
          </p>
          <h1>{stop.title}</h1>
          <p>
            This stop is not written yet.{' '}
            <Link href={to.told(stop.chapter)}>Read its chapter of the story on the chart</Link>.
          </p>
        </>
      )}
    </For>
  </article>
);

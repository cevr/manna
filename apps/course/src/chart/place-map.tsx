import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createSignal, onCleanup } from 'solid-js';

import { Awaited, busyOf } from './arriving.tsx';
import { placesMap, type Places } from './bodies-browser.ts';
import { arrivalOf } from './loader.ts';
import { labelsOf } from './place-labels.ts';
import { Told } from './told.tsx';

/** The height of a name on the map, in its units: `.map-point text` sets it so. */
const SIZE = 24;

/** An event the map can light. */
interface Lit {
  readonly id: string;
  readonly name: string;
}

const Drawing = (props: { readonly map: Places; readonly events: ReadonlyArray<Lit> }) => {
  const lit = () =>
    props.events.flatMap((event) =>
      props.map.events
        .filter((each) => each.id === event.id)
        .map((each) => ({ ...each, name: event.name })),
    );
  const labels = () =>
    labelsOf(
      lit().flatMap((each) => each.points),
      props.map.width,
      SIZE,
    );
  const beyond = () => lit().some((each) => each.says.length > each.points.length);
  return (
    <>
      <svg
        viewBox={`0 0 ${String(props.map.width)} ${String(props.map.height)}`}
        aria-hidden="true"
      >
        <path class="map-land" d={props.map.land} />
        <rect class="map-edge" width={props.map.width} height={props.map.height} />
        <Show when={beyond()}>
          <rect
            class="map-abroad"
            x="4"
            y="4"
            width={props.map.width - 8}
            height={props.map.height - 8}
          />
        </Show>
        <For each={labels()}>
          {(point) => (
            <g class="map-point">
              <circle cx={point.x} cy={point.y} r={SIZE * 0.45} />
              <circle class="map-dot" cx={point.x} cy={point.y} r={SIZE * 0.16} />
              <text x={point.labelX} y={point.labelY} text-anchor={point.side}>
                {point.name}
              </text>
            </g>
          )}
        </For>
      </svg>
      <div class="map-words">
        <Show when={lit().length > 0} fallback={<p class="map-says">No place is named here.</p>}>
          <For each={lit()}>
            {(each) => (
              <div class="map-says" data-event={each.id}>
                <p class="map-event">{each.name}.</p>
                <For each={each.says}>
                  {(telling) => <Told by={telling.by} note={telling.note} />}
                </For>
              </div>
            )}
          </For>
        </Show>
      </div>
    </>
  );
};

const Fetched = (props: { readonly events: ReadonlyArray<Lit> }) => {
  const registry = useRegistry();
  const file = useAtomValue(() => placesMap);
  const arrival = () => arrivalOf(file(), Option.some);
  return (
    <div data-awaits aria-busy={busyOf(arrival())}>
      <Awaited what="the map" arrival={arrival()} again={() => registry.refresh(placesMap)}>
        {(map) => <Drawing map={map()} events={props.events} />}
      </Awaited>
    </div>
  );
};

/** The small map of the places the pioneers name for the events given, in their words. It is fetched when it is first on the screen. */
export const PlaceMap = (props: { readonly events: ReadonlyArray<Lit> }) => {
  const [seen, setSeen] = createSignal(false);
  const watch = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    setSeen(true);
    watch.disconnect();
  });
  onCleanup(() => watch.disconnect());
  return (
    <div class="place-map" ref={(el: HTMLElement) => watch.observe(el)}>
      <Show when={seen()}>
        <Fetched events={props.events} />
      </Show>
    </div>
  );
};

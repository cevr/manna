import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { Errored, Show, type JSX } from '@solidjs/web';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';
import { onSettled, untrack } from 'solid-js';
import unwritten from 'virtual:stops-unwritten';

import type { StopId } from '@manna/reckonings/stop-ids';
import { busyOf, Waiting } from '../chart/arriving.tsx';
import { announced, arrivalOf, sentenceOf, type Fetched } from '../chart/loader.ts';
import { whenMoved } from '../chart/moved.ts';
import { stopText } from './stop-text.ts';
import { stopView, undrawn } from './view-browser.ts';
import './look.css';
import './shell.css';

/** Whether the page has the stop `id`: one not written yet has no file. */
export const hasStop = (id: StopId): boolean => !unwritten.includes(id);

/** The stop's ground while there is no view of it to show, its words asked for along with it, and what became of it. */
const Shell = (props: {
  readonly stop: StopId;
  readonly from: Fetched<unknown>;
  readonly moved: () => void;
}) => {
  const registry = useRegistry();
  const from = untrack(() => props.from);
  const view = Atom.make((get) => arrivalOf(get(from), Option.some));
  const said = announced(sentenceOf('the stop', view));
  const arrival = useAtomValue(() => view);
  const heard = useAtomValue(() => said);
  useAtomValue(() => stopText(props.stop));
  onSettled(() => whenMoved(props.moved));
  return (
    <div class="look stop" data-stop={props.stop} data-awaits aria-busy={busyOf(arrival())}>
      <p class="stop-heard" role="status">
        {heard()}
      </p>
      <Waiting what="the stop" arrival={arrival()} again={() => registry.refresh(from)} />
    </div>
  );
};

/** What it holds, which throws once drawn if it shows neither a headline nor what became of the stop's words. */
const Drawn = (props: { readonly children: JSX.Element }) => {
  onSettled(() => {
    Option.getOrThrow(Option.fromNullishOr(document.querySelector('.stop h1, .source-note')));
  });
  return props.children;
};

/**
 * A stop of the tour: its view, its look and its words are fetched when the first one is opened. A
 * view that throws, as it is drawn or later, or that draws nothing, is one that did not load.
 */
export const StopOpening = (props: { readonly stop: StopId }) => {
  const view = useAtomValue(() => stopView);
  let moved = false;
  const move = () => {
    moved = true;
  };
  return (
    <Show
      when={Option.getOrUndefined(AsyncResult.value(view()))}
      keyed
      fallback={<Shell stop={props.stop} from={stopView} moved={move} />}
    >
      {({ Stop }) => (
        <Errored
          fallback={(error) => (
            <Shell stop={props.stop} from={undrawn(String(error()))} moved={move} />
          )}
        >
          <Drawn>
            <Stop stop={props.stop} moved={moved} />
          </Drawn>
        </Errored>
      )}
    </Show>
  );
};

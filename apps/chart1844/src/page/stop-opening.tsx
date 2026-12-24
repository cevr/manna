import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { Show } from '@solidjs/web';
import { Option } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import { createMemo, onSettled } from 'solid-js';
import unwritten from 'virtual:stops-unwritten';

import type { StopId } from '../data/stops/ids.ts';
import { busyOf, Waiting } from './arriving.tsx';
import { announced, arrivalOf, arrived, sentenceOf, stopView } from './loader.ts';
import { whenMoved } from './moved.ts';
import { stopText } from './stop-text.ts';
import '../stops/look.css';
import '../stops/shell.css';

/** Whether the page has the stop `id`: one not written yet has no file. */
export const hasStop = (id: StopId): boolean => !unwritten.includes(id);

const view = Atom.make((get) => arrivalOf(get(stopView), Option.some));
const announcement = announced(sentenceOf('the stop', view));

/** The stop's ground while its view is on its way, its words asked for along with it, and what became of it when it does not come. */
const Shell = (props: { readonly stop: StopId; readonly moved: () => void }) => {
  const registry = useRegistry();
  const arrival = useAtomValue(() => view);
  const heard = useAtomValue(() => announcement);
  useAtomValue(() => stopText(props.stop));
  onSettled(() => whenMoved(props.moved));
  return (
    <main class="look stop" data-stop={props.stop} data-awaits aria-busy={busyOf(arrival())}>
      <p class="stop-heard" role="status">
        {heard()}
      </p>
      <Waiting what="the stop" arrival={arrival()} again={() => registry.refresh(stopView)} />
    </main>
  );
};

/** A stop of the tour: its view, its look and its words are fetched when the first one is opened. */
export const StopOpening = (props: { readonly stop: StopId }) => {
  const arrival = useAtomValue(() => view);
  const here = createMemo(() => Option.getOrUndefined(arrived(arrival())));
  let moved = false;
  return (
    <Show
      when={here()}
      keyed
      fallback={
        <Shell
          stop={props.stop}
          moved={() => {
            moved = true;
          }}
        />
      }
    >
      {({ Stop }) => <Stop stop={props.stop} moved={moved} />}
    </Show>
  );
};

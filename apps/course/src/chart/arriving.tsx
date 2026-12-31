import { Show, type JSX } from '@solidjs/web';
import { Option } from 'effect';
import type { Accessor } from 'solid-js';

import { arrived, type Arrival } from './loader.ts';

/** Whether an arrival is still on its way, as `aria-busy` says it. */
export const busyOf = (arrival: Arrival<unknown>): 'true' | 'false' =>
  (['false', 'true'] as const)[Number(arrival._tag === 'loading')] ?? 'false';

/**
 * What stands in place of words that have not arrived: that they are on their way, or that they did
 * not load and a press of Try again. The press hands the focus to the nearest `data-awaits` box,
 * which stays when the button goes.
 */
export const Waiting = (props: {
  readonly what: string;
  readonly arrival: Arrival<unknown>;
  readonly again: () => void;
}) => {
  const again = (event: { readonly currentTarget: HTMLButtonElement }) => {
    const box = event.currentTarget.closest<HTMLElement>('[data-awaits]');
    for (const kept of Option.toArray(Option.fromNullishOr(box))) {
      kept.tabIndex = -1;
      kept.focus({ preventScroll: true });
    }
    props.again();
  };
  return (
    <Show
      when={props.arrival._tag === 'failed'}
      fallback={
        <p class="source-note" data-coming>
          Fetching {props.what}…
        </p>
      }
    >
      <p class="source-note">
        {props.what.charAt(0).toUpperCase()}
        {props.what.slice(1)} did not load.
      </p>
      <button type="button" class="source-again" onClick={again}>
        Try again
      </button>
    </Show>
  );
};

/** Words the page fetches: shown when they are here, and until then what `Waiting` says of them. */
export const Awaited = <A,>(props: {
  readonly what: string;
  readonly arrival: Arrival<A>;
  readonly again: () => void;
  readonly children: (value: Accessor<A>) => JSX.Element;
}) => (
  <Show
    when={Option.getOrUndefined(Option.map(arrived(props.arrival), (value) => ({ value })))}
    fallback={<Waiting what={props.what} arrival={props.arrival} again={props.again} />}
  >
    {(here) => props.children(() => here().value)}
  </Show>
);

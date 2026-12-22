import { For, Show } from '@solidjs/web';

import { drawn } from '../records/drawn.ts';
import type { DrawnEvent, DrawnGroup } from '../records/drawn-types.ts';
import { pastTheRule } from './records.ts';

/** One event to come: its name and who taught it, and the questions asked from it. */
const StationOf = (props: {
  readonly event: DrawnEvent;
  readonly open: string;
  readonly read: (id: string) => void;
}) => (
  <div class="station" data-open={String(props.open === props.event.id)}>
    <button
      type="button"
      class="station-btn"
      data-id={props.event.id}
      onClick={() => props.read(props.event.id)}
    >
      <span class="station-mark" aria-hidden="true" />
      <span class="station-title">{props.event.title}</span>
      <span class="station-who">{props.event.taught}</span>
    </button>
    <Show when={props.event.asked.length > 0}>
      <div class="asked">
        <p class="asked-head">What did they say about…</p>
        <For each={props.event.asked}>
          {(question) => (
            <button
              type="button"
              class="asked-btn"
              data-id={question.id}
              onClick={() => props.read(question.id)}
            >
              {question.question}
            </button>
          )}
        </For>
      </div>
    </Show>
  </div>
);

/** A step of a lane: its events one after another, or a marked group whose order no pioneer states or on which they differ. */
const StepOf = (props: {
  readonly step: DrawnGroup;
  readonly open: string;
  readonly read: (id: string) => void;
}) => (
  <Show
    when={props.step.chains.length > 1}
    fallback={
      <For each={props.step.chains.flat()}>
        {(event) => <StationOf event={event} open={props.open} read={props.read} />}
      </For>
    }
  >
    <div class="abreast">
      <p class="abreast-name">{props.step.name}</p>
      <For each={props.step.chains}>
        {(chain) => (
          <div class="strand">
            <For each={chain}>
              {(event) => <StationOf event={event} open={props.open} read={props.read} />}
            </For>
          </div>
        )}
      </For>
    </div>
  </Show>
);

/**
 * Past the rule, the events the pioneers taught were still to come, as an order and not a
 * timeline: no scale, no years, no lengths; equal steps in five phases, side by side or in a
 * marked group where the sources state no one order.
 */
export const Procession = (props: {
  readonly open: string;
  readonly read: (id: string) => void;
}) => (
  <section class="procession" aria-labelledby="to-come-head" data-cover>
    <header class="procession-head">
      <p class="procession-verse">
        “{pastTheRule.text}” <span class="ref">{pastTheRule.ref}</span>
      </p>
      <h2 id="to-come-head">What is to come</h2>
    </header>
    <For each={drawn.phases}>
      {(phase) => (
        <section class="phase" aria-label={phase.name}>
          <h3 class="phase-name">{phase.name}</h3>
          <ol class="rows">
            <For each={phase.rows}>
              {(row) => (
                <li class="row" data-unordered={String(row.unordered)}>
                  <Show when={row.above.length > 0}>
                    <p class="unordered">
                      <For each={row.above}>{(part) => part}</For>
                    </p>
                  </Show>
                  <div class="row-stations">
                    <For each={row.lanes}>
                      {(lane) => (
                        <div class="lane">
                          <For each={lane}>
                            {(step) => <StepOf step={step} open={props.open} read={props.read} />}
                          </For>
                        </div>
                      )}
                    </For>
                  </div>
                  <For each={row.below}>{(note) => <p class="open-order">{note}</p>}</For>
                </li>
              )}
            </For>
          </ol>
        </section>
      )}
    </For>
  </section>
);

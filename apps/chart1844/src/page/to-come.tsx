import { For, Show } from '@solidjs/web';
import { Option } from 'effect';

import { questions, toCome } from '../data/index.ts';
import { pastTheRule } from './tour.ts';
import {
  besideName,
  isDiffering,
  notesOf,
  procession,
  questionsAt,
  type Row,
  type Step,
} from './procession.ts';
import { shortName } from './records.ts';

const eventOf = (id: string) => Option.fromUndefinedOr(toCome.find((event) => event.id === id));
const questionOf = (id: string) =>
  Option.fromUndefinedOr(questions.find((question) => question.id === id));

const eventTitle = (id: string) =>
  Option.match(eventOf(id), { onNone: () => id, onSome: (event) => event.title });

/** Who taught an event, by name, once each: those quoted for it. */
const taughtBy = (id: string) =>
  Option.match(eventOf(id), {
    onNone: () => '',
    onSome: (event) => [...new Set(event.quotes.map((quote) => shortName(quote.by)))].join(', '),
  });

/** The bearing that says two events in a row have no order between them, where no other bearing gives them one. */
const unorderedNote = (row: Row) =>
  Option.fromUndefinedOr(
    toCome
      .filter((event) => row.ids.includes(event.id))
      .flatMap((event) => event.bearings.map((bearing) => ({ ...bearing, from: event.id })))
      .find(
        (bearing) =>
          bearing.relation === 'order not stated' &&
          row.ids.includes(bearing.event) &&
          !isDiffering(bearing.from, bearing.event),
      ),
  );

/** One event to come: its name and who taught it, and the questions asked from it. */
const StationOf = (props: {
  readonly id: string;
  readonly open: string;
  readonly read: (id: string) => void;
}) => (
  <Show when={Option.getOrUndefined(eventOf(props.id))}>
    {(event) => (
      <div class="station" data-open={String(props.open === props.id)}>
        <button
          type="button"
          class="station-btn"
          data-id={event().id}
          onClick={() => props.read(event().id)}
        >
          <span class="station-mark" aria-hidden="true" />
          <span class="station-title">{event().title}</span>
          <span class="station-who">{taughtBy(event().id)}</span>
        </button>
        <Show when={questionsAt(props.id).length > 0}>
          <div class="asked">
            <p class="asked-head">What did they say about…</p>
            <For each={questionsAt(props.id).flatMap((id) => Option.toArray(questionOf(id)))}>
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
    )}
  </Show>
);

/** A step of a lane: its events one after another, or a marked group whose order no pioneer states or on which they differ. */
const StepOf = (props: {
  readonly step: Step;
  readonly open: string;
  readonly read: (id: string) => void;
}) => (
  <Show
    when={props.step.length > 1}
    fallback={
      <For each={props.step.flat()}>
        {(id) => <StationOf id={id} open={props.open} read={props.read} />}
      </For>
    }
  >
    <div class="abreast">
      <p class="abreast-name">{besideName(props.step)}</p>
      <For each={props.step}>
        {(chain) => (
          <div class="strand">
            <For each={chain}>
              {(id) => <StationOf id={id} open={props.open} read={props.read} />}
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
    <For each={procession}>
      {(phase) => (
        <section class="phase" aria-label={phase.name}>
          <h3 class="phase-name">{phase.name}</h3>
          <ol class="rows">
            <For each={phase.rows}>
              {(row) => (
                <li class="row" data-unordered={String(row.unordered)}>
                  <Show
                    when={Option.getOrUndefined(unorderedNote(row))}
                    fallback={
                      <Show when={row.unordered}>
                        <p class="unordered">{besideName(row.lanes)}</p>
                      </Show>
                    }
                  >
                    {(bearing) => (
                      <p class="unordered">
                        {eventTitle(bearing().from)} and {eventTitle(bearing().event)}:{' '}
                        {bearing().relation} · {shortName(bearing().by)}
                      </p>
                    )}
                  </Show>
                  <div class="row-stations">
                    <For each={row.steps}>
                      {(lane) => (
                        <div class="lane">
                          <For each={lane}>
                            {(step) => <StepOf step={step} open={props.open} read={props.read} />}
                          </For>
                        </div>
                      )}
                    </For>
                  </div>
                  <For each={notesOf(row)}>{(note) => <p class="open-order">{note}</p>}</For>
                </li>
              )}
            </For>
          </ol>
        </section>
      )}
    </For>
  </section>
);

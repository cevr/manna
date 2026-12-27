/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { Show } from '@solidjs/web';
import { Option } from 'effect';
import { For } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { Decision } from '../content/schema.ts';
import { File, Filters, Line } from './parts.tsx';
import { ANSWERED, to } from './url.ts';

const WORDS = { all: 'All', open: 'Not yet answered', answered: 'Answered' } as const;

const DecisionCard = (props: { readonly decision: Decision }) => {
  const answer = () => Option.getOrUndefined(props.decision.answer);
  return (
    <li id={`decision-${String(props.decision.n)}`}>
      <h2>
        {props.decision.n}. <Line html={props.decision.title} />
      </h2>
      <Show when={answer()} keyed fallback={<p class="state">Not yet answered</p>}>
        {(given) => (
          <p class="given">
            <strong>Your answer: ({given.choice})</strong> {given.words}{' '}
            <span class="note">{given.on}</span>
          </p>
        )}
      </Show>
      <ul class="options">
        <For each={props.decision.options}>
          {(option) => (
            <li data-recommended={option.recommended ? '' : undefined}>
              <span class="n">({option.letter})</span>
              <span>
                <Line html={option.text} />
                <Show when={option.recommended}>
                  {' '}
                  <span class="tag">recommended</span>
                </Show>
              </span>
            </li>
          )}
        </For>
      </ul>
      <p>
        <strong>I recommend</strong> <Line html={props.decision.recommendation} />
      </p>
      <p class="note">
        Evidence: <Line html={props.decision.evidence} />
      </p>
    </li>
  );
};

/** What only the owner can decide, most blocking first. */
export const DecisionsPage = (props: { readonly show: (typeof ANSWERED)[number] }) => (
  <>
    <h1>Decisions</h1>
    <Filters
      label="Which decisions"
      choices={ANSWERED.map((show) => ({
        text: WORDS[show],
        href: to.decisions(show),
        on: props.show === show,
      }))}
    />
    <File name={fileName.decisions} kind="Decisions">
      {(file) => {
        const shown = () =>
          file.decisions.filter(
            (each) =>
              props.show === 'all' || Option.isSome(each.answer) === (props.show === 'answered'),
          );
        return (
          <>
            <p>
              <Line html={file.intro} />
            </p>
            <Show when={shown().length > 0} fallback={<p>None yet.</p>}>
              <ol class="decisions">
                <For each={shown()}>{(decision) => <DecisionCard decision={decision} />}</For>
              </ol>
            </Show>
          </>
        );
      }}
    </File>
  </>
);

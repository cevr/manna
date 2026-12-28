/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { Show } from '@solidjs/web';
import { Option } from 'effect';
import { For } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { Decision } from '../content/schema.ts';
import { Turn } from './lessons.tsx';
import { File } from '../parts/file.tsx';
import { Filters, Line, Link, Prose } from './parts.tsx';
import { ANSWERED, to } from './url.ts';

const WORDS = { all: 'All', open: 'Not yet answered', answered: 'Answered' } as const;

/** The owner's answer: his choice, his words as he said them, and what they changed in the course. */
const Answer = (props: { readonly decision: Decision }) => (
  <Show
    when={Option.getOrUndefined(props.decision.answer)}
    keyed
    fallback={<p class="state">Not yet answered</p>}
  >
    {(given) => (
      <div class="given">
        <p>
          <strong>Your answer: ({given.choice})</strong>{' '}
          <Line
            html={
              props.decision.options.find((option) => option.letter === given.choice)?.text ?? ''
            }
          />
          <span class="note"> · {given.on}</span>
        </p>
        <Show when={given.words !== ''}>
          <blockquote>“{given.words}”</blockquote>
        </Show>
        <p class="note">
          What it changed: <Line html={given.changed} />
        </p>
      </div>
    )}
  </Show>
);

const DecisionCard = (props: { readonly decision: Decision }) => {
  const isChosen = (letter: string) =>
    Option.exists(props.decision.answer, (given) => given.choice === letter);
  return (
    <li id={`decision-${String(props.decision.n)}`}>
      <h2>
        {props.decision.n}. <Line html={props.decision.title} />
      </h2>
      <Answer decision={props.decision} />
      <ul class="options">
        <For each={props.decision.options}>
          {(option) => (
            <li data-chosen={isChosen(option.letter) ? '' : undefined}>
              <span class="n">({option.letter})</span>
              <span>
                <Line html={option.text} />
                <Show when={option.recommended}>
                  {' '}
                  <span class="tag">recommended</span>
                </Show>
                <Show when={isChosen(option.letter)}>
                  {' '}
                  <span class="tag">your choice</span>
                </Show>
              </span>
            </li>
          )}
        </For>
      </ul>
      <p>
        <strong>I recommended</strong> <Line html={props.decision.recommendation} />
      </p>
      <p class="note">
        Evidence: <Line html={props.decision.evidence} />
      </p>
      <p>
        <Link href={to.decision(props.decision.n)}>Read question {props.decision.n} in full</Link>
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
              {file.decisions.filter((each) => Option.isSome(each.answer)).length} of{' '}
              {file.decisions.length} answered. Each opens on the question in full, as it was put to
              you.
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

/** One decision: the owner's answer, then the question with all it rested on, as it was put to him. */
export const QuestionPage = (props: { readonly decision: number; readonly last: number }) => (
  <>
    <Turn
      label="Decisions"
      back={props.decision > 1 ? to.decision(props.decision - 1) : undefined}
      up={{ text: 'All decisions', href: to.decisions() }}
      on={props.decision < props.last ? to.decision(props.decision + 1) : undefined}
    />
    <File name={fileName.decision(props.decision)} kind="Question">
      {(file) => (
        <article>
          <h1>
            {file.decision.n}. {file.document.title}
          </h1>
          <Answer decision={file.decision} />
          <p class="aside">The question as it was put to you, before you answered:</p>
          <Prose html={file.document.intro} />
          <For each={file.document.sections}>
            {(section) => (
              <section>
                <h2>{section.title}</h2>
                <Prose html={section.html} />
              </section>
            )}
          </For>
        </article>
      )}
    </File>
  </>
);

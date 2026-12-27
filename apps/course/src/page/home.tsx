import { For, Show } from 'solid-js';

import type { Home, Stage } from '../content/schema.ts';
import { Line, Link } from './parts.tsx';
import { to } from './url.ts';

const lessonsOf = (stage: Stage) => {
  if (stage.last === 0) return 'Before the first lesson';
  return `Lessons ${String(stage.first)} to ${String(stage.last)}`;
};

/** The course in one screen: what it is for, its ladder, and where the work stands. */
export const HomePage = (props: { readonly home: Home }) => (
  <>
    <h1>From nothing to the whole of prophecy</h1>
    <figure class="goal">
      <For each={props.home.goal.words}>{(words) => <blockquote>“{words}”</blockquote>}</For>
      <figcaption>Your words for it, {props.home.goal.on}</figcaption>
    </figure>

    <section aria-labelledby="ladder">
      <h2 id="ladder">From 0 to 100</h2>
      <ol class="ladder">
        <For each={props.home.ladder}>
          {(stage) => (
            <li>
              <Link href={to.lessons(stage.at)} class="rung">
                <span class="at">{stage.at}</span>
                <span class="does">
                  <Line html={stage.can} />
                  <small>{lessonsOf(stage)}</small>
                </span>
              </Link>
            </li>
          )}
        </For>
      </ol>
    </section>

    <section aria-labelledby="work">
      <h2 id="work">The work so far</h2>
      <p class="aside">As of {props.home.updated}</p>
      <ul class="work">
        <For each={props.home.work}>
          {(row) => (
            <li>
              <Link href={to[row.to]()}>{row.title}</Link>
              <span class="state" data-state={row.state}>
                {row.state}
              </span>
              <strong>{row.figures}</strong>
              <Show when={row.note !== ''}>
                <span class="note">{row.note}</span>
              </Show>
            </li>
          )}
        </For>
      </ul>
    </section>
  </>
);

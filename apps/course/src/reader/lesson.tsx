import { Match, Show, Switch } from '@solidjs/web';
import { Option } from 'effect';
import { For } from 'solid-js';

import type { LessonRef, ReadLesson } from '../content/schema.ts';
import { Link } from './go.ts';
import { Name } from './row.tsx';
import { Article, Piece, Ties } from './text.tsx';
import { to } from './url.ts';

const Step = (props: { readonly says: string; readonly lesson: Option.Option<LessonRef> }) => (
  <p>
    <Show when={Option.getOrUndefined(props.lesson)}>
      {(lesson) => (
        <>
          <span>{props.says}</span>
          <Link href={to.lesson(lesson().n)}>
            {lesson().n}. {lesson().title}
          </Link>
        </>
      )}
    </Show>
  </p>
);

/** A lesson: its written text, or its plan alone, then what it needs and everything that links to it. */
export const LessonPage = (props: { readonly lesson: ReadLesson }) => (
  <Article>
    <p class="kicker">
      Lesson {props.lesson.n} · Part {props.lesson.part.n}, {props.lesson.part.title}
    </p>
    <h1>
      <Name runs={props.lesson.heading} />
    </h1>
    <p class="lead">{props.lesson.lead}</p>
    <Show when={Option.getOrUndefined(props.lesson.painting)}>
      {(painting) => (
        <figure class="paint">
          <img
            src={painting().address}
            width={painting().width}
            height={painting().height}
            alt={painting().alt}
          />
          <figcaption>{painting().caption}</figcaption>
        </figure>
      )}
    </Show>
    <Switch>
      <Match when={props.lesson.text.length > 0}>
        <For each={props.lesson.text}>
          {(block) => <Piece block={block} opens={props.lesson.opens} />}
        </For>
      </Match>
      <Match when={props.lesson.text.length === 0}>
        <section>
          <h2>The plan of this lesson</h2>
          <p class="fine">It is not written yet. This is what it will teach from.</p>
          <Piece block={props.lesson.plan} opens={props.lesson.opens} />
        </section>
      </Match>
    </Switch>
    <Show when={props.lesson.deeper.length > 0}>
      <section class="end">
        <h2>Go deeper</h2>
        <For each={props.lesson.deeper}>
          {(book) => (
            <details class="deep">
              <summary>
                <span class="d-b">{book.title}</span>
                <span class="d-c">{book.where}</span>
              </summary>
              <blockquote class="old">
                <p>{book.text}</p>
                <footer>{book.ref}</footer>
              </blockquote>
            </details>
          )}
        </For>
      </section>
    </Show>
    <Ties title="Needs first" ties={props.lesson.needs} />
    <Ties title="Linked from" ties={props.lesson.linkedFrom} />
    <nav class="step" aria-label="Lessons">
      <Step says="Before this" lesson={props.lesson.before} />
      <Step says="After this" lesson={props.lesson.after} />
    </nav>
  </Article>
);

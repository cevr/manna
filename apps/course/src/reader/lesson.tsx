import { Match, Show, Switch } from '@solidjs/web';
import { Option } from 'effect';
import { For } from 'solid-js';

import type { Block, LessonRef, ReadLesson } from '../content/schema.ts';
import { Name } from './row.tsx';
import { Article, Code, Piece, Step, Ties } from './text.tsx';
import { to } from './url.ts';

const placeOf = (lesson: Option.Option<LessonRef>) =>
  Option.map(lesson, ({ n, title }) => ({ href: to.lesson(n), text: `${String(n)}. ${title}` }));

/** Whether a block of named rows has any. */
const hasRows = (block: Block) => block._tag === 'Named' && block.rows.length > 0;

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
    <Show
      when={
        props.lesson.text.length > 0 &&
        (props.lesson.deeper.length > 0 || hasRows(props.lesson.books))
      }
    >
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
                <footer>
                  <Code text={book.ref} cites={book.cites} />
                </footer>
              </blockquote>
            </details>
          )}
        </For>
        <Piece block={props.lesson.books} opens={props.lesson.opens} />
      </section>
    </Show>
    <Ties title="Needs first" ties={props.lesson.needs} />
    <Ties title="Linked from" ties={props.lesson.linkedFrom} />
    <nav class="step" aria-label="Lessons">
      <Step says="Before this" to={placeOf(props.lesson.before)} />
      <Step says="After this" to={placeOf(props.lesson.after)} />
    </nav>
  </Article>
);

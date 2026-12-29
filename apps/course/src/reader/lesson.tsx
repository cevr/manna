import { Match, Show, Switch } from '@solidjs/web';
import { Option } from 'effect';
import { For } from 'solid-js';

import type { Deeper, LessonRef, ReadLesson } from '../content/schema.ts';
import { Name } from './row.tsx';
import { Link } from './go.ts';
import { Article, Piece, Step, Ties } from './text.tsx';
import { hrefOf, to } from './url.ts';

const placeOf = (lesson: Option.Option<LessonRef>) =>
  Option.map(lesson, ({ n, title }) => ({ href: to.lesson(n), text: `${String(n)}. ${title}` }));

/** A source of the lesson by name, its title led to its chapter where nothing of it is quoted here. */
const Source = (props: { readonly source: Deeper }) => {
  const href = () => Option.flatMap(Option.fromUndefinedOr(props.source.to), hrefOf);
  return (
    <>
      <span class="d-b">
        <Show when={Option.getOrUndefined(href())} fallback={props.source.title}>
          {(at) => <Link href={at()}>{props.source.title}</Link>}
        </Show>
      </span>
      <span class="d-c">{props.source.where}</span>
    </>
  );
};

/** A source with words of it folded away, and the way on from them into their chapter. */
const Quoted = (props: {
  readonly source: Deeper;
  readonly excerpt: NonNullable<Deeper['excerpt']>;
}) => {
  const href = () =>
    Option.flatMap(Option.fromUndefinedOr(props.source.to), (chapter) =>
      hrefOf(chapter, props.excerpt.at),
    );
  return (
    <details class="deep">
      <summary>
        <span class="d-b">{props.source.title}</span>
        <span class="d-c">{props.source.where}</span>
      </summary>
      <blockquote class="old">
        <p>{props.excerpt.text}</p>
        <footer>{props.excerpt.ref}</footer>
        <Link class="on" href={Option.getOrElse(href(), () => '')}>
          Read on in the chapter
        </Link>
      </blockquote>
    </details>
  );
};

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
          <p class="fine">
            This lesson is not written yet. We will write it from these verses and books.
          </p>
          <Piece block={props.lesson.plan} opens={props.lesson.opens} />
        </section>
      </Match>
    </Switch>
    <Show when={props.lesson.deeper.length > 0}>
      <section class="end">
        <h2 class="label">Go deeper</h2>
        <For each={props.lesson.deeper}>
          {(source) => (
            <Show
              when={source.excerpt}
              fallback={
                <div class="deep">
                  <Source source={source} />
                </div>
              }
            >
              {(excerpt) => <Quoted source={source} excerpt={excerpt()} />}
            </Show>
          )}
        </For>
      </section>
    </Show>
    <Ties title="Learn first" ties={props.lesson.needs} />
    <Ties title="Linked from" ties={props.lesson.linkedFrom} />
    <nav class="step" aria-label="Lessons">
      <Step says="Before this" to={placeOf(props.lesson.before)} />
      <Step says="After this" to={placeOf(props.lesson.after)} />
    </nav>
  </Article>
);

import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { Front } from '../content/schema.ts';
import { Link } from './go.ts';
import { Runs } from './row.tsx';
import { to } from './url.ts';

type Entry = Front['index'][number]['entries'][number];

/** An index entry's name, a link to its note where it has one. */
const Named = (props: { readonly entry: Entry }) => (
  <For each={props.entry.name}>
    {(run) => (
      <Show when={run.link} fallback={run.text}>
        {(note) => <Link href={to.note(note().id)}>{run.text}</Link>}
      </Show>
    )}
  </For>
);

/** The front page: what the site is for, the lesson to open first, the path, the books and the index. */
export const FrontPage = (props: { readonly front: Front }) => {
  const isWritten = (n: number) => props.front.written.includes(n);
  const parts = () => props.front.stages.reduce((sum, stage) => sum + stage.parts.length, 0);
  return (
    <div class="page">
      <h1 class="display">From nothing to the whole of prophecy</h1>
      <p class="lead">
        How does someone go from no understanding of prophecy to the whole of it? In six stages.
        Each stage is a place where he can stop and already have something whole.
      </p>
      <p>
        Nothing is assumed: not where Daniel is, not what B.C. means. Begin with a Bible in your
        hand and no other book. The first lesson is{' '}
        <Link href={to.lesson(1)}>
          <em>What the Bible is</em>
        </Link>
        .
      </p>

      <article class="feature">
        <img
          src={props.front.feature.painting.address}
          width={props.front.feature.painting.width}
          height={props.front.feature.painting.height}
          alt={props.front.feature.painting.alt}
        />
        <div>
          <p class="kicker">Lesson {props.front.feature.lesson.n}</p>
          <h2>
            <Link href={to.lesson(props.front.feature.lesson.n)}>
              {props.front.feature.lesson.title}
            </Link>
          </h2>
          <p>{props.front.feature.opening}</p>
        </div>
      </article>

      <section id="path" aria-labelledby="path-h">
        <h2 id="path-h">The path</h2>
        <p class="under">
          {props.front.last} lessons in {parts()} parts. Learn one thing; lay it beside the last
          thing; say it back. A green line marks a lesson that is written; the others open as plans.
        </p>
        <For each={props.front.stages}>
          {(stage) => (
            <div class="stage">
              <p class="num" aria-label={`Stage ${String(stage.at)}`}>
                {stage.at}
              </p>
              <div>
                <For each={stage.parts}>
                  {(part) => (
                    <details class="part">
                      <summary>
                        <span class="p-t">{part.title}</span>{' '}
                        <span class="p-n">
                          {part.lessons[0]?.n}–{part.lessons.at(-1)?.n}
                        </span>
                      </summary>
                      <ol start={part.lessons[0]?.n}>
                        <For each={part.lessons}>
                          {(lesson) => (
                            <li value={lesson.n}>
                              <Link
                                href={to.lesson(lesson.n)}
                                class={['plan', 'written'][Number(isWritten(lesson.n))]}
                              >
                                {lesson.title}
                              </Link>
                            </li>
                          )}
                        </For>
                      </ol>
                    </details>
                  )}
                </For>
                <p class="cando">{stage.can}</p>
              </div>
            </div>
          )}
        </For>
      </section>

      <section id="books" aria-labelledby="books-h">
        <h2 id="books-h">Books to read and answer</h2>
        <p class="under">
          The old books themselves, chapter by chapter, with questions beside the page.
        </p>
        <ul class="books">
          <For each={props.front.books}>
            {(book) => (
              <li>
                <span class="b-t">{book.title}</span>
                <span class="b-a">
                  {book.author}, {book.chapters} chapters
                </span>
                <For each={book.here}>
                  {(chapter) => (
                    <Link href={to.chapter(book.id, chapter.n)}>
                      Read chapter {chapter.n}, {chapter.title}
                    </Link>
                  )}
                </For>
              </li>
            )}
          </For>
        </ul>
      </section>

      <section id="index" aria-labelledby="index-h">
        <h2 id="index-h">Index</h2>
        <p class="under">Numbers are lessons.</p>
        <div class="index">
          <For each={props.front.index}>
            {(list) => (
              <div>
                <h3>{list.title}</h3>
                <dl>
                  <For each={list.entries}>
                    {(entry) => (
                      <div>
                        <dt>
                          <Named entry={entry} />
                          <span>{entry.more}</span>
                        </dt>
                        <dd>
                          <Runs runs={entry.at} />
                        </dd>
                      </div>
                    )}
                  </For>
                </dl>
              </div>
            )}
          </For>
        </div>
      </section>
    </div>
  );
};

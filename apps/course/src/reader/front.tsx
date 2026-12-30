import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { Front } from '../content/schema.ts';
import { Link } from './go.ts';
import { Name, Runs } from './row.tsx';
import { to } from './url.ts';
import { YearsDrawn } from './years.tsx';

/** Some books by their titles in a sentence: "a", "a and b", "a, b and c". */
const titlesOf = (books: Front['books']) =>
  [
    books
      .slice(0, -1)
      .map(({ title }) => title)
      .join(', '),
    ...books.slice(-1).map(({ title }) => title),
  ]
    .filter((each) => each !== '')
    .join(' and ');

/** The front page: what the site is for, the lesson to open first, the path, the books, the years and the index. */
export const FrontPage = (props: { readonly front: Front }) => {
  const isWritten = (n: number) => props.front.written.includes(n);
  const parts = () => props.front.stages.reduce((sum, stage) => sum + stage.parts.length, 0);
  const whole = () => props.front.books.filter(({ chapters, studied }) => studied === chapters);
  const begun = () =>
    props.front.books.filter(({ chapters, studied }) => studied > 0 && studied < chapters);
  return (
    <div class="page">
      <h1 class="display">Learn prophecy from the beginning</h1>
      <p class="lead">
        You can begin with no understanding of prophecy and learn the whole of it here, in six
        stages. You can stop after any stage and still have learned something complete.
      </p>
      <p>
        You do not need to know where to find Daniel, or what B.C. means. Begin with a Bible and no
        other book. The first lesson is{' '}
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
          {props.front.last} lessons in {parts()} parts. In each lesson you learn one thing and
          compare it with what you know already, and at the end you say it back from memory. The
          lessons with a green line are written. You can read the plan of each of the others.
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
          You can read the old books here, chapter by chapter, and open each verse they cite beside
          its line. At the end of each chapter of {titlesOf(whole())} you will find{' '}
          <Link href={to.chapter('cis', 1)}>questions to answer from memory</Link>.
          <Show when={begun().length > 0}>
            {' '}
            Some chapters of {titlesOf(begun())} have them too.
          </Show>
        </p>
        <ul class="books">
          <For each={props.front.books}>
            {(book) => (
              <li>
                <Link class="b-t" href={to.book(book.id)}>
                  {book.title}
                </Link>
                <span class="b-a">
                  {book.author}, {book.chapters} chapters
                </span>
              </li>
            )}
          </For>
        </ul>
      </section>

      <section id="years" aria-labelledby="years-h">
        <h2 id="years-h">The years, drawn to scale</h2>
        <p class="under">
          The longer the bar, the more years it stands for. Press a bar to open its lesson.
        </p>
        <YearsDrawn years={props.front.years} />
      </section>

      <section id="index" aria-labelledby="index-h">
        <h2 id="index-h">Index</h2>
        <p class="under">The numbers are lesson numbers.</p>
        <div class="index">
          <For each={props.front.index}>
            {(list) => (
              <div>
                <h3 class="label">{list.title}</h3>
                <dl>
                  <For each={list.entries}>
                    {(entry) => (
                      <div>
                        <dt>
                          <Name runs={entry.name} />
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

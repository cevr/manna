import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { BookFile, ChapterRef } from '../content/schema.ts';
import { Link } from './go.ts';
import { to } from './url.ts';

/** A book's contents: its chapters by their printed numbers, under its sections where it has them. */
export const BookPage = (props: { readonly book: BookFile }) => {
  const list = (chapters: ReadonlyArray<ChapterRef>) => (
    <ol class="contents">
      <For each={chapters}>
        {(chapter) => (
          <li value={chapter.printed}>
            <Link href={to.chapter(props.book.id, chapter.n)}>{chapter.title}</Link>
          </li>
        )}
      </For>
    </ol>
  );
  return (
    <article class="page text">
      <p class="kicker">
        <Link href={to.front('books')}>Books</Link> · {props.book.author}
      </p>
      <h1>{props.book.title}</h1>
      <p class="fine">{props.book.edition}</p>
      <For each={props.book.sections}>
        {(section) => (
          <Show when={section.title !== ''} fallback={list(section.chapters)}>
            <section>
              <h2>{section.title}</h2>
              {list(section.chapters)}
            </section>
          </Show>
        )}
      </For>
    </article>
  );
};

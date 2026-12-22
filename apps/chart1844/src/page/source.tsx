import { useAtomRefresh, useAtomValue } from '@manna/atom-solid';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';

import { paragraphNamed } from '../sources.ts';
import { quotesFrom, workOf, type Cited, type Entry } from './records.ts';
import { paragraphUrl, sourceOf } from './sources-browser.ts';

/** A work's title, author and year, or its id where the data holds no such work. */
const nameOf = (id: string) =>
  Option.match(workOf(id), {
    onNone: () => id,
    onSome: (work) =>
      [work.title, work.author, ...Option.toArray(Option.fromUndefinedOr(work.year))].join(', '),
  });

/**
 * A source paragraph a record cites. The record's own quotations from it stand at once; the
 * paragraph takes their place when its work arrives, and a work that does not arrive says so and
 * offers another try.
 */
export const Source = (props: { readonly entry: Entry; readonly cited: Cited }) => {
  const source = () => sourceOf(props.cited.work);
  const result = useAtomValue(source);
  const refresh = useAtomRefresh(source);
  const paragraph = () =>
    Option.flatMap(AsyncResult.value(result()), (paragraphs) =>
      paragraphNamed(paragraphs, props.cited.ref),
    );
  const state = () => {
    if (Option.isSome(paragraph())) return 'loaded';
    if (result().waiting || AsyncResult.isInitial(result())) return 'loading';
    return 'failed';
  };
  let article: Option.Option<HTMLElement> = Option.none();
  const again = () => {
    for (const element of Option.toArray(article)) element.focus({ preventScroll: true });
    refresh();
  };
  return (
    <article
      class="source"
      data-state={state()}
      aria-busy={(['false', 'true'] as const)[Number(state() === 'loading')]}
      tabindex={-1}
      ref={(element) => {
        article = Option.some(element);
      }}
    >
      <header>
        <span class="ref">{props.cited.ref}</span>
        <span class="work">{nameOf(props.cited.work)}</span>
      </header>
      <Show
        when={Option.getOrUndefined(paragraph())}
        fallback={
          <>
            <For each={quotesFrom(props.entry, props.cited)}>
              {(quote) => <blockquote>{quote.text}</blockquote>}
            </For>
            <Show
              when={state() === 'failed'}
              fallback={<p class="source-note">Fetching the whole paragraph…</p>}
            >
              <p class="source-note" role="status">
                The whole paragraph did not load.
              </p>
              <button type="button" class="source-again" onClick={again}>
                Try again
              </button>
            </Show>
          </>
        }
      >
        {(found) => (
          <>
            <p>{found().text}</p>
            <a href={paragraphUrl(found())} target="_blank" rel="noreferrer">
              Read it on egwwritings.org
            </a>
          </>
        )}
      </Show>
    </article>
  );
};

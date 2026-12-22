import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createEffect } from 'solid-js';

import { holdPlace, placeIn } from './held-place.ts';
import { quotesFrom, workOf, type Cited, type Entry } from './records.ts';
import {
  announcementOf,
  arrivingOf,
  paragraphUrl,
  sourceOf,
  type Arrival,
} from './sources-browser.ts';

/** A work's title, author and year, or its id where the data holds no such work. */
const nameOf = (id: string) =>
  Option.match(workOf(id), {
    onNone: () => id,
    onSome: (work) =>
      [work.title, work.author, ...Option.toArray(Option.fromUndefinedOr(work.year))].join(', '),
  });

/**
 * The reader's one live region for its sources: it stands empty from the reader's opening, and
 * its words change as the paragraphs of the record `id` are fetched, arrive or fail.
 */
export const SourcesStatus = (props: { readonly id: string }) => {
  const words = useAtomValue(() => announcementOf(props.id));
  return (
    <p class="sources-status" role="status">
      {words()}
    </p>
  );
};

/**
 * A source paragraph a record cites. The record's own quotations from it stand at once; the
 * paragraph takes their place when its work arrives, and a work that does not arrive says so and
 * offers another try.
 */
const Source = (props: {
  readonly entry: Entry;
  readonly cited: Cited;
  readonly arrival: Arrival;
  readonly again: () => void;
}) => {
  let article: Option.Option<HTMLElement> = Option.none();
  const paragraph = () => {
    if (props.arrival._tag === 'loaded') return Option.some(props.arrival.paragraph);
    return Option.none();
  };
  const again = () => {
    for (const element of Option.toArray(article)) element.focus({ preventScroll: true });
    props.again();
  };
  return (
    <article
      class="source"
      data-state={props.arrival._tag}
      aria-busy={(['false', 'true'] as const)[Number(props.arrival._tag === 'loading')]}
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
              when={props.arrival._tag === 'failed'}
              fallback={<p class="source-note">Fetching the whole paragraph…</p>}
            >
              <p class="source-note">The whole paragraph did not load.</p>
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

/**
 * Every source paragraph a record cites. One press of Try again asks for every work that did not
 * arrive, and the reader's place is held as paragraphs above it arrive: the browser's own
 * anchoring is off for the list, so one hand holds it, in browsers with none too.
 */
export const Sources = (props: { readonly entry: Entry }) => {
  const registry = useRegistry();
  const arriving = useAtomValue(() => arrivingOf(props.entry.id));
  let list: Option.Option<HTMLElement> = Option.none();
  const again = () => {
    const failed = arriving().filter((each) => each.arrival._tag === 'failed');
    for (const work of new Set(failed.map((each) => each.cited.work)))
      registry.refresh(sourceOf(work));
  };
  const arrivalOf = (cited: Cited): Arrival =>
    arriving().find((each) => each.cited === cited)?.arrival ?? { _tag: 'loading' };
  createEffect(
    () => {
      arriving();
      return Option.flatMap(list, placeIn);
    },
    (place) => {
      for (const held of Option.toArray(place)) holdPlace(held);
    },
  );
  return (
    <section
      class="sources"
      aria-label="The source paragraphs"
      ref={(element) => {
        list = Option.some(element);
      }}
    >
      <For each={props.entry.cited}>
        {(cited) => (
          <Source entry={props.entry} cited={cited} arrival={arrivalOf(cited)} again={again} />
        )}
      </For>
    </section>
  );
};

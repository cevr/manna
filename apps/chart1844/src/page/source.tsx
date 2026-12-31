import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createEffect } from 'solid-js';

import { quotesFrom } from '@manna/reckonings/words';
import type { Paragraph } from '@manna/reckonings/paragraphs';
import { busyOf, Waiting } from './arriving.tsx';
import type { Body } from './bodies-browser.ts';
import { holdPlace, placeIn } from './held-place.ts';
import { arrived, type Arrival } from './loader.ts';
import { arrivingOf, paragraphUrl, sourceOf, type Cited } from './sources-browser.ts';

/**
 * A source paragraph a record cites. The record's own quotations from it stand at once; the
 * paragraph takes their place when its work arrives, and a work that does not arrive says so and
 * offers another try.
 */
const Source = (props: {
  readonly body: Body;
  readonly cited: Cited;
  readonly arrival: Arrival<Paragraph>;
  readonly again: () => void;
}) => (
  <article
    class="source"
    data-state={props.arrival._tag}
    data-awaits
    aria-busy={busyOf(props.arrival)}
  >
    <header>
      <span class="ref">{props.cited.ref}</span>
      <span class="work">{props.cited.name}</span>
    </header>
    <Show
      when={Option.getOrUndefined(arrived(props.arrival))}
      fallback={
        <>
          <For each={quotesFrom(props.body, props.cited)}>
            {(quote) => <blockquote>{quote.text}</blockquote>}
          </For>
          <Waiting what="the whole paragraph" arrival={props.arrival} again={props.again} />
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

/**
 * Every source paragraph a record cites. One press of Try again asks for every work that did not
 * arrive, and the reader's place is held as paragraphs above it arrive: the browser's own
 * anchoring is off for the list, so one hand holds it, in browsers with none too.
 */
export const Sources = (props: { readonly body: Body }) => {
  const registry = useRegistry();
  const arriving = useAtomValue(() => arrivingOf(props.body.id));
  let list: Option.Option<HTMLElement> = Option.none();
  const again = () => {
    const failed = arriving().filter((each) => each.arrival._tag === 'failed');
    for (const work of new Set(failed.map((each) => each.cited.work)))
      registry.refresh(sourceOf(work));
  };
  const arrivalOf = (cited: Cited): Arrival<Paragraph> =>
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
      <For each={props.body.cited}>
        {(cited) => (
          <Source body={props.body} cited={cited} arrival={arrivalOf(cited)} again={again} />
        )}
      </For>
    </section>
  );
};

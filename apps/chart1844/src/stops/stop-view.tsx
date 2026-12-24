import { useAtomSet, useAtomValue, useRegistry } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { For, Show, type JSX } from '@solidjs/web';
import { Array as Arr, Effect, Layer, Option, Result, Schema } from 'effect';
import { Machine } from 'effect-machine';
import * as ActorAtom from 'effect-machine/atom';
import * as Atom from 'effect/reactivity/Atom';
import { createEffect, createMemo, createSignal, onSettled, untrack } from 'solid-js';

import { STOP_IDS, WORDS_QUOTED, type StopId } from '../data/stops/ids.ts';
import { Actor } from '../page/actor.tsx';
import { Awaited, busyOf } from '../page/arriving.tsx';
import { stopAnnouncement, stopWords } from '../page/bodies-browser.ts';
import { arrivalOf, arrived } from '../page/loader.ts';
import { Chart, chartHref, START, stopAt, stopHref, StopPlace } from '../page/url.ts';
import { ArriveEvent, arriveMachine } from './arrive.ts';
import './look.css';
import './stop.css';
import {
  notesOf,
  quotedAt,
  sourcesOf,
  type Block,
  type Neighbour,
  type Numbered,
  type Passage,
  type Quoted,
  type Section,
  type StopWords,
} from './words.ts';

const runtime = Atom.runtime(Layer.empty);
const chart = UrlAtom.place(Chart);
const stopPlace = UrlAtom.place(StopPlace);
const spawnArriving = Machine.spawn(arriveMachine).pipe(Effect.tap((actor) => actor.start));
type ArriveActor = Effect.Success<typeof spawnArriving>;

/**
 * Where a reader is on a stop: the block of it at the top of the screen, counted down the article, and
 * how far that block's own top is below the screen's. A block and not a scroll position, since what
 * was opened above it is shut again by a reload.
 */
const Kept = Schema.Struct({ block: Schema.Int, top: Schema.Finite });
type Kept = typeof Kept.Type;

/** The tab's session storage: the last places kept, by the key of their history entry, oldest first. */
const STORED = 'chart1844:kept';
const MOST = 100;
const Places = Schema.fromJsonString(Schema.Array(Schema.Tuple([Schema.String, Kept])));

const places = new Map(
  Option.getOrElse(
    Option.flatMap(
      // oxlint-disable-next-line effect/noGlobals -- the tab's own storage, read as the page opens and written as it is left, which can wait for no effect.
      Result.getSuccess(Result.try(() => window.sessionStorage.getItem(STORED))),
      Schema.decodeUnknownOption(Places),
    ),
    () => [],
  ),
);

const BLOCKS = [
  '.stop-head',
  '.stop-facts',
  'h2',
  '.stop-row',
  '.stop-pull',
  '.stop-verse',
  '.stop-quoted li',
  '.stop-see',
  '.stop-ours',
  '.stop-onward',
].join(', ');

const blocksOf = (article: Element) => Arr.fromIterable(article.querySelectorAll(BLOCKS));

/** The place the history entry of this key was left at, if it was left at one. */
const keptAt = (key: string): Option.Option<Kept> => Option.fromUndefinedOr(places.get(key));

/** Keeps the place the reader is at, for Back and Forward to find. */
const keep = (key: string, article: Element) => {
  const at = Arr.findLast(
    blocksOf(article).map((el, block) => ({ el, block, top: el.getBoundingClientRect().top })),
    ({ el, block, top }) => block === 0 || (top <= 1 && el.checkVisibility()),
  );
  places.delete(key);
  for (const { block, top } of Option.toArray(at)) places.set(key, { block, top });
};

/** Stores the places kept, for a reload to find; a tab that may store none keeps them until then. */
const store = () =>
  void Result.try(() =>
    // oxlint-disable-next-line effect/noGlobals -- the tab's own storage, read as the page opens and written as it is left, which can wait for no effect.
    window.sessionStorage.setItem(STORED, Schema.encodeSync(Places)([...places].slice(-MOST))),
  );

/** Has the history entry on screen hold its key, which one the browser made for a fragment lacks. */
const holdKey = (key: string) => {
  if (Option.isNone(Option.fromNullishOr(window.history.state)))
    window.history.replaceState({ key }, '');
};

/** Puts the reader back at a place kept, opening what he had open there. */
const restore = ({ block, top }: Kept, article: Element) => {
  for (const el of Option.toArray(Arr.get(blocksOf(article), block))) {
    for (const closed of Option.toArray(Option.fromNullishOr(el.closest('li')?.closest('details'))))
      closed.open = true;
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: 'instant' });
  }
};

/** Keys that move the page, or the place a reader is at on it. */
const MOVING = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Tab']);

/** A press that follows a link in this page, and not into another tab or a download. */
const plain = (event: MouseEvent) =>
  event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

/** A yes or no as an attribute states it. */
const said = (on: boolean): 'true' | 'false' => (['false', 'true'] as const)[Number(on)] ?? 'false';

const minutes = (count: number) => {
  if (count === 1) return '1 minute';
  return `${String(count)} minutes`;
};

/** The year of a quotation, where its reference does not give it already. */
const dated = ({ ref, year }: Quoted) =>
  Option.toArray(Option.fromUndefinedOr(year)).filter((own) => !ref.includes(String(own)));

/** Runs `then` in the frame after the next, when the next one's layout has been observed. */
const afterLayout = (then: () => void) => requestAnimationFrame(() => requestAnimationFrame(then));

/** A writer without what stands in brackets after his name. */
const shortly = (by: string) => by.replace(/ \(.*$/, '');

/** A link to another stop. */
const ToStop = (props: {
  readonly to: string;
  readonly rel: 'next' | 'prev';
  readonly class: string;
  readonly children: JSX.Element;
}) => {
  const go = useAtomSet(() => stopPlace);
  return (
    <For each={STOP_IDS.filter((id) => id === props.to)}>
      {(stop) => (
        <a
          class={props.class}
          rel={props.rel}
          href={stopHref({ stop, to: '' })}
          onClick={(event) => {
            if (!plain(event)) return;
            event.preventDefault();
            go({ path: { stop }, query: {}, hash: {} });
          }}
        >
          {props.children}
        </a>
      )}
    </For>
  );
};

/** A link to a record, opened on the chart. */
const ToChart = (props: { readonly record: string; readonly children: JSX.Element }) => {
  const go = useAtomSet(() => chart);
  const query = () => ({ ...START, at: props.record });
  return (
    <a
      href={chartHref(query())}
      onClick={(event) => {
        if (!plain(event)) return;
        event.preventDefault();
        go({ path: {}, query: query(), hash: {} });
      }}
    >
      {props.children}
    </a>
  );
};

/** A quotation's number, a link to the quotation at the stop's foot. */
const Note = (props: Numbered) => (
  <a
    class="stop-note"
    href={`#${props.quote.id}`}
    data-note={props.quote.id}
    aria-label={`Note ${String(props.number)}, ${shortly(props.quote.by)}`}
  >
    {props.number}
  </a>
);

/** Who is quoted in a paragraph and where: in the margin, or under the paragraph where there is none. */
const Sources = (props: { readonly notes: ReadonlyArray<Numbered> }) => {
  const [open, setOpen] = createSignal(false);
  const count = () => {
    if (props.notes.length === 1) return '1 source';
    return `${String(props.notes.length)} sources`;
  };
  return (
    <Show when={props.notes.length > 0}>
      <aside class="stop-sources" aria-label="Sources of this paragraph">
        <button type="button" aria-expanded={said(open())} onClick={() => setOpen(!open())}>
          {count()}
        </button>
        <ul data-open={said(open())}>
          <For each={sourcesOf(props.notes)}>
            {(source) => (
              <li>
                {shortly(source.by)}
                <For each={source.pages}>
                  {(page) => (
                    <span>
                      <span>
                        <For each={page.notes}>{(note) => <Note {...note} />}</For>
                      </span>{' '}
                      <span>{page.ref}</span>
                    </span>
                  )}
                </For>
              </li>
            )}
          </For>
        </ul>
      </aside>
    </Show>
  );
};

const Words = (props: { readonly stop: StopWords; readonly passage: Passage }) => {
  const behind = () => quotedAt(props.stop, props.passage.behind);
  const lead = () => {
    if (props.passage.runs.some((run) => Option.isSome(run.note))) return 'Also';
    return 'In their words';
  };
  return (
    <div class="stop-row">
      <p>
        <For each={props.passage.runs}>
          {(run) => (
            <>
              {run.text}
              <For each={quotedAt(props.stop, Option.toArray(run.note))}>
                {(note) => <Note {...note} />}
              </For>
            </>
          )}
        </For>
        <Show when={behind().length > 0}>
          <span class="stop-behind">
            {' '}
            {lead()}
            <For each={behind()}>
              {(note) => (
                <>
                  {' '}
                  <Note {...note} />
                </>
              )}
            </For>
          </span>
        </Show>
        <Show when={props.passage.refs.length > 0}>
          <span class="stop-behind"> {props.passage.refs.join('; ')}</span>
        </Show>
      </p>
      <Sources notes={quotedAt(props.stop, notesOf(props.passage))} />
    </div>
  );
};

const Pulled = (props: Numbered) => (
  <figure class="stop-pull">
    <blockquote>“{props.quote.text}”</blockquote>
    <figcaption>
      <b>{shortly(props.quote.by)}</b>, {props.quote.ref} <Note {...props} />
    </figcaption>
  </figure>
);

const Setting = (props: { readonly stop: StopWords; readonly block: Block }) => {
  const { block } = props;
  if (block._tag === 'Passage') return <Words stop={props.stop} passage={block} />;
  if (block._tag === 'Pull')
    return <For each={quotedAt(props.stop, [block.note])}>{(note) => <Pulled {...note} />}</For>;
  return (
    <blockquote class="stop-verse">
      <p>{block.text}</p>
      <footer>{block.ref}</footer>
    </blockquote>
  );
};

const Part = (props: { readonly stop: StopWords; readonly section: Section }) => (
  <section id={props.section.id} aria-labelledby={`${props.section.id}-heading`}>
    <h2 id={`${props.section.id}-heading`}>
      {props.section.heading}
      <a
        class="stop-link"
        href={`#${props.section.id}`}
        aria-label={`Link to ${props.section.heading}`}
      >
        §
      </a>
    </h2>
    <For each={props.section.blocks}>{(block) => <Setting stop={props.stop} block={block} />}</For>
  </section>
);

const Head = (props: { readonly stop: StopWords }) => (
  <header class="stop-head">
    <p class="stop-kick">
      <b>
        Stop {props.stop.number} of {props.stop.of}
      </b>{' '}
      <For each={Option.toArray(props.stop.when)}>{(when) => <span>{when}</span>}</For>
    </p>
    <h1 tabindex="-1">{props.stop.headline}</h1>
    <Show when={props.stop.headline !== props.stop.title}>
      <p class="stop-name">{props.stop.title}</p>
    </Show>
    <For each={Option.toArray(props.stop.standfirst)}>
      {(standfirst) => <p class="stop-stand">{standfirst}</p>}
    </For>
    <p class="stop-minutes">{minutes(props.stop.minutes)}</p>
  </header>
);

const Facts = (props: { readonly stop: StopWords }) => (
  <aside class="stop-facts" aria-labelledby="at-a-glance">
    <h2 id="at-a-glance">At a glance</h2>
    <dl>
      <For each={props.stop.facts}>
        {(fact) => (
          <div>
            <dt>{fact.name}</dt>
            <dd>
              <For each={Option.toArray(fact.opens)} fallback={fact.value}>
                {(record) => <ToChart record={record}>{fact.value}</ToChart>}
              </For>
            </dd>
          </div>
        )}
      </For>
    </dl>
  </aside>
);

const Quotation = (props: {
  readonly stop: StopWords;
  readonly quote: Quoted;
  readonly marked: boolean;
  readonly back: (id: string) => void;
}) => {
  const [copied, setCopied] = createSignal('Copy link');
  const copy = () => {
    const href = new URL(`#${props.quote.id}`, window.location.href).href;
    void navigator.clipboard.writeText(href).then(
      () => setCopied('Link copied'),
      () => setCopied('The link was not copied'),
    );
  };
  return (
    <li id={props.quote.id} tabindex="-1" data-marked={said(props.marked)}>
      <q>{props.quote.text}</q>
      <p>
        {props.quote.by}, {props.quote.ref}
        <For each={dated(props.quote)}>{(year) => <>, {year}</>}</For>
      </p>
      <p class="stop-ways">
        <a
          href={`#${props.quote.section}`}
          aria-label="Back to the text"
          onClick={(event) => {
            if (!plain(event)) return;
            event.preventDefault();
            props.back(props.quote.id);
          }}
        >
          Back to the text
        </a>
        <button type="button" onClick={copy}>
          <span role="status">{copied()}</span>
        </button>
      </p>
    </li>
  );
};

const Quotations = (props: {
  readonly stop: StopWords;
  readonly to: string;
  readonly back: (id: string) => void;
}) => (
  <section id={WORDS_QUOTED} class="stop-quoted" aria-labelledby="the-words-quoted-heading">
    <details>
      <summary>
        <h2 id="the-words-quoted-heading">The words quoted</h2>{' '}
        <span>{props.stop.quotations.length} quotations, each with its writer and page</span>
      </summary>
      <ol>
        <For each={props.stop.quotations}>
          {(quote) => (
            <Quotation
              stop={props.stop}
              quote={quote}
              marked={props.to === quote.id}
              back={props.back}
            />
          )}
        </For>
      </ol>
    </details>
  </section>
);

const NextStop = (props: { readonly stop: StopWords; readonly next: Neighbour }) => (
  <ToStop to={props.next.id} rel="next" class="stop-next">
    <small>
      Next: stop {props.next.number} of {props.stop.of}
    </small>
    <b>{props.next.title}</b>
    <span>
      <For each={Option.toArray(props.next.line)}>{(line) => <>{line} </>}</For>
      {minutes(props.next.minutes)}.
    </span>
  </ToStop>
);

const Foot = (props: { readonly stop: StopWords }) => (
  <>
    <section class="stop-see" aria-labelledby="see-also">
      <h2 id="see-also">See also</h2>
      <ul>
        <For each={props.stop.see}>
          {(record) => (
            <li>
              <ToChart record={record.id}>{record.title}</ToChart>
            </li>
          )}
        </For>
      </ul>
    </section>
    <div class="stop-ours">
      <p>
        The headings, the opening and the joining lines are ours. The rest is the page’s own account
        of its sources, and the words in quotation marks are the writers’.
      </p>
    </div>
    <nav class="stop-onward" aria-label="The tour">
      <For each={Option.toArray(props.stop.next)}>
        {(next) => <NextStop stop={props.stop} next={next} />}
      </For>
      <For each={Option.toArray(props.stop.previous)}>
        {(previous) => (
          <ToStop to={previous.id} rel="prev" class="stop-previous">
            Previous: {previous.number}. {previous.title}
          </ToStop>
        )}
      </For>
    </nav>
  </>
);

/** Has the words of the next stop fetched, so that it opens at once. */
const Ahead = (props: { readonly id: string }) => {
  useAtomValue(() => stopWords(props.id));
  return <></>;
};

const describing = () =>
  Option.fromNullishOr(document.querySelector<HTMLMetaElement>('meta[name="description"]'));

/** Names the document for a stop while it is open, and gives the page its own name back after. */
const named = (stop: StopWords) => {
  const { title } = document;
  const kept = Option.map(describing(), (meta) => ({ meta, content: meta.content }));
  document.title = `${stop.title}, stop ${String(stop.number)} of ${String(stop.of)}`;
  for (const { meta } of Option.toArray(kept)) meta.content = stop.description;
  return () => {
    document.title = title;
    for (const { meta, content } of Option.toArray(kept)) meta.content = content;
  };
};

const Reading = (props: { readonly stop: StopId; readonly actor: ArriveActor }) => {
  const registry = useRegistry();
  const machine = ActorAtom.make(props.actor);
  const state = useAtomValue(() => machine);
  const send = useAtomSet(() => machine);
  const href = useAtomValue(() => UrlAtom.href);
  const entry = useAtomValue(() => UrlAtom.entry);
  const file = useAtomValue(() => stopWords(props.stop));
  const heard = useAtomValue(() => stopAnnouncement(props.stop));
  const arrival = createMemo(() => arrivalOf(file(), Option.some));
  const words = createMemo(() => arrived(arrival()));
  let article = Option.none<HTMLElement>();
  let gone = false;

  /** The section or quotation the address asks for, by the id it goes by now. */
  const to = createMemo(() => {
    const asked = Option.match(stopAt(href()), { onNone: () => '', onSome: (at) => at.to });
    const moved = Option.toArray(words()).flatMap((stop) => stop.moved);
    return Option.match(
      Arr.findFirst(moved, ({ from }) => from === asked),
      { onNone: () => asked, onSome: (at) => at.to },
    );
  });
  const known = (id: string) =>
    id === WORDS_QUOTED ||
    Option.exists(words(), ({ sections, quotations }) =>
      [...sections, ...quotations].some((target) => target.id === id),
    );
  const target = () =>
    Option.filter(Option.fromNullishOr(document.getElementById(untrack(to))), ({ id }) =>
      untrack(() => known(id)),
    );

  const place = (kept: boolean) => {
    const at = target();
    const head = Option.flatMap(article, (el) => Option.fromNullishOr(el.querySelector('h1')));
    for (const el of Option.toArray(at))
      for (const closed of [
        ...Option.toArray(Option.fromNullishOr(el.closest('details'))),
        ...el.querySelectorAll('details'),
      ])
        closed.open = true;
    const left = Option.filter(keptAt(untrack(entry).key), () => kept);
    Option.match(Option.all([left, article]), {
      onSome: ([was, el]) => restore(was, el),
      onNone: () =>
        Option.match(at, {
          onNone: () => window.scrollTo({ top: 0, behavior: 'instant' }),
          onSome: (el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }),
        }),
    });
    for (const el of Option.toArray(Option.orElse(at, () => head))) {
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
    }
  };

  /** Back where he was, when this history entry was left at a place; else to the one it names. */
  const arriving = (key: string) =>
    Option.match(keptAt(key), {
      onNone: () => ArriveEvent.Asked,
      onSome: () => ArriveEvent.Returned,
    });
  let last = '';
  createEffect(
    () => entry().key,
    (key) => {
      if (key === last) return;
      last = key;
      holdKey(key);
      send(arriving(key));
    },
  );
  createEffect(
    () => Option.isSome(words()),
    (here) => {
      if (here) send(ArriveEvent.Arrived);
    },
  );
  createEffect(words, (stop) =>
    Option.match(stop, { onNone: () => () => {}, onSome: (here) => named(here) }),
  );
  createEffect(
    () => {
      const now = state();
      if (now._tag === 'Placing') return now;
      return { time: 0, kept: false };
    },
    ({ time, kept }) => {
      if (time === 0) return;
      place(kept);
      const settled = () => {
        if (!gone) send(ArriveEvent.Settled({ time }));
      };
      requestAnimationFrame(() => {
        void document.fonts.ready.then(() => afterLayout(settled));
      });
    },
  );

  onSettled(() => {
    const moved = () => send(ArriveEvent.Moved);
    const keeping = () => {
      if (untrack(state)._tag !== 'Reading') return;
      for (const el of Option.toArray(article)) keep(untrack(entry).key, el);
    };
    const leaving = () => {
      keeping();
      store();
    };
    const onKey = (event: KeyboardEvent) => {
      if (MOVING.has(event.key)) moved();
    };
    const sized = new ResizeObserver(() => send(ArriveEvent.Shifted));
    for (const el of Option.toArray(article)) sized.observe(el);
    window.addEventListener('scroll', keeping, { passive: true });
    window.addEventListener('pagehide', leaving);
    window.addEventListener('click', keeping, { capture: true });
    window.addEventListener('wheel', moved, { passive: true });
    window.addEventListener('touchmove', moved, { passive: true });
    window.addEventListener('pointerdown', moved, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      gone = true;
      sized.disconnect();
      window.removeEventListener('scroll', keeping);
      window.removeEventListener('pagehide', leaving);
      window.removeEventListener('click', keeping, { capture: true });
      window.removeEventListener('wheel', moved);
      window.removeEventListener('touchmove', moved);
      window.removeEventListener('pointerdown', moved);
      window.removeEventListener('keydown', onKey);
    };
  });

  /** Back at the number in the text a quotation was met by. */
  const back = (id: string) => {
    const number = Option.flatMap(article, (el) =>
      Option.fromNullishOr(el.querySelector<HTMLElement>(`.stop-note[data-note="${id}"]`)),
    );
    for (const el of Option.toArray(number)) {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      el.focus({ preventScroll: true });
    }
  };
  const ahead = () => {
    if (state()._tag !== 'Reading') return [];
    return Option.toArray(Option.flatMap(words(), (stop) => stop.next)).map((next) => next.id);
  };

  return (
    <main
      class="look stop"
      data-stop={props.stop}
      data-arriving={state()._tag}
      data-awaits
      aria-busy={busyOf(arrival())}
      ref={(el) => {
        article = Option.some(el);
      }}
    >
      <p class="stop-heard" role="status">
        {heard()}
      </p>
      <Awaited
        what="the stop"
        arrival={arrival()}
        again={() => registry.refresh(stopWords(props.stop))}
      >
        {(stop) => (
          <article>
            <Head stop={stop()} />
            <div class="stop-body">
              <Facts stop={stop()} />
              <For each={stop().sections}>
                {(section) => <Part stop={stop()} section={section} />}
              </For>
              <Quotations stop={stop()} to={to()} back={back} />
            </div>
            <Foot stop={stop()} />
          </article>
        )}
      </Awaited>
      <For each={ahead()}>{(id) => <Ahead id={id} />}</For>
    </main>
  );
};

/** One stop of the tour, read down the page. */
export const Stop = (props: { readonly stop: StopId }) => (
  <Actor runtime={runtime} spawn={spawnArriving}>
    {(actor) => <Reading stop={props.stop} actor={actor} />}
  </Actor>
);

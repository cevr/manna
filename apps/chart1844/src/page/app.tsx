import { useAtomSet, useAtomValue } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { For, Show } from '@solidjs/web';
import { Array as Arr, Layer, Option } from 'effect';
import * as ActorAtom from 'effect-machine/atom';
import * as Atom from 'effect/reactivity/Atom';
import { createEffect, createMemo, createSignal, onSettled, untrack } from 'solid-js';

import { witnesses } from '../data/index.ts';
import { Actor } from './actor.tsx';
import type { View } from './layout.ts';
import { spawnView, ViewEvent, viewOf, type ViewActor, type ViewState } from './machine.ts';
import { Cite, Reader, Verse } from './reader.tsx';
import {
  elementsAreDraft,
  entries,
  entryById,
  HANDS,
  type Depth,
  type Entry,
  type Hand,
} from './records.ts';
import { mountStage, type Focus, type Stage } from './stage.ts';
import { CREATION, END } from './time.ts';
import { answer, epilogue, pastTheRule, tour, type Block, type Calc, type Step } from './tour.ts';
import { Chart, START, type ChartState } from './url.ts';

const place = UrlAtom.place(Chart);
const runtime = Atom.runtime(Layer.empty);

const WIDE = 760;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => window.innerWidth < WIDE;
const resolve = (view: ChartState['view']): View => {
  if (view !== 'auto') return view;
  if (narrow()) return 'plumb';
  return 'scroll';
};

/** A yes or no as a data attribute states it. */
const yesNo = (on: boolean) => {
  if (on) return 'yes';
  return 'no';
};

const trueFalse = (on: boolean): 'true' | 'false' => {
  if (on) return 'true';
  return 'false';
};

const DRAWN = new Map([
  ['webgpu', 'WebGPU'],
  ['webgl2', 'WebGL2'],
]);
const drawnWith = (kind: string) =>
  Option.getOrElse(Option.fromUndefinedOr(DRAWN.get(kind)), () => 'the 2D canvas');

const WHOLE: Focus = { from: CREATION, to: END, highlight: [] };
const focusOf = (step: Option.Option<Step>): Focus =>
  Option.match(step, {
    onNone: () => WHOLE,
    onSome: (each) => ({ from: each.from, to: each.to, highlight: each.highlight }),
  });
const stepAt = (index: number) => Arr.get(tour, index);
const touringStep = (now: ViewState) => {
  if (now._tag === 'Touring') return now.step;
  return 0;
};
const smooth = (k: number) => k * k * (3 - 2 * k);

/** The page, with its view machine spawned. */
export const App = () => {
  const url = useAtomValue(() => place);
  const first = Option.match(untrack(url), { onNone: () => START, onSome: (value) => value.query });
  const spawn = spawnView({ steps: tour.length, view: resolve(first.view), step: first.step });
  return (
    <Actor runtime={runtime} spawn={spawn}>
      {(actor) => <Page actor={actor} />}
    </Actor>
  );
};

const Page = (props: { readonly actor: ViewActor }) => {
  const machine = ActorAtom.make(props.actor);
  const state = useAtomValue(() => machine);
  const send = useAtomSet(() => machine);
  const url = useAtomValue(() => place);
  const setUrl = useAtomSet(() => place);
  const query = createMemo(() =>
    Option.match(url(), { onNone: () => START, onSome: (value) => value.query }),
  );
  const write = (patch: Partial<ChartState>) =>
    setUrl({ path: {}, query: { ...untrack(query), ...patch }, hash: {} });

  const [stage, setStage] = createSignal<Option.Option<Stage>>(Option.none());
  const [indexOpen, setIndexOpen] = createSignal(false);
  const [drawn, setDrawn] = createSignal('');
  let host = Option.none<HTMLDivElement>();
  let scroller = Option.none<HTMLDivElement>();
  let card = Option.none<HTMLElement>();
  const scrollTop = () => Option.match(scroller, { onNone: () => 0, onSome: (el) => el.scrollTop });
  let height = 1;
  let fromScroll = 0;

  const mode = createMemo(() => {
    const now = state();
    if (now._tag === 'Turning') return now.mode;
    return now._tag;
  });
  const stepNo = createMemo(() => {
    const now = state();
    if (now._tag === 'Touring') return now.step;
    if (now._tag === 'Turning' && now.mode === 'Touring') return now.step;
    return 0;
  });
  const current = createMemo(() => stepAt(stepNo() - 1));
  const shownView = () => {
    const now = state();
    if (now._tag === 'Turning') return 'turning';
    return viewOf(now);
  };
  const motion = (): ScrollBehavior => {
    if (reduced()) return 'auto';
    return 'smooth';
  };
  const depthOnOpening = (id: string): Depth => {
    if (untrack(query).at === id) return untrack(query).depth;
    return 'line';
  };
  const keptView = (asked: ChartState['view'], now: View): ChartState['view'] => {
    if (resolve(asked) === now) return asked;
    return now;
  };
  const open = createMemo(() => entryById(query().at));

  onSettled(() => {
    if (Option.isNone(host)) return;
    const into = host.value;
    if (untrack(query).at !== '' && untrack(state)._tag === 'Opening') send(ViewEvent.Explore);
    let gone = false;
    void mountStage(
      into,
      {
        draw: untrack(query).draw,
        reduced: reduced(),
        view: viewOf(untrack(state)),
        past: pastTheRule.text,
        pastRef: pastTheRule.ref,
      },
      {
        select: (id) => write({ at: id, depth: depthOnOpening(id) }),
        turned: () => send(ViewEvent.Turned),
      },
    ).then((made) => {
      if (gone) {
        made.destroy();
        return;
      }
      setStage(Option.some(made));
      setDrawn(made.kind);
      Object.assign(window, {
        __chart1844: { kind: made.kind, reach: () => made.reach(), still: () => made.still() },
      });
    });
    const onScroll = () => tourScroll();
    const measure = new ResizeObserver(() => {
      height = Option.match(scroller, { onNone: () => 1, onSome: (el) => el.clientHeight });
      tourScroll();
    });
    for (const el of Option.toArray(scroller)) {
      height = el.clientHeight;
      measure.observe(el);
      el.addEventListener('scroll', onScroll, { passive: true });
    }
    return () => {
      gone = true;
      measure.disconnect();
      for (const el of Option.toArray(scroller)) el.removeEventListener('scroll', onScroll);
      for (const made of Option.toArray(untrack(stage))) made.destroy();
    };
  });

  let turnedFrom = '';
  createEffect(
    () => ({ shown: stage(), now: state() }),
    ({ shown, now }) => {
      if (Option.isNone(shown)) return;
      const made = shown.value;
      if (now._tag === 'Turning') {
        const key = `${now.from}>${now.to}`;
        if (key !== turnedFrom) made.turn(now.from, now.to);
        turnedFrom = key;
        return;
      }
      turnedFrom = '';
      if (made.reach().view !== now.view) made.show(now.view);
      made.interactive(now._tag === 'Exploring');
    },
  );

  createEffect(
    () => ({ shown: stage(), now: mode(), step: stepNo() }),
    ({ shown, now, step }) => {
      if (Option.isNone(shown)) return;
      const made = shown.value;
      if (now !== 'Touring') {
        made.focus(WHOLE);
        return;
      }
      if (fromScroll === step) return;
      const top = (step - 1) * height;
      requestAnimationFrame(() => {
        for (const el of Option.toArray(scroller)) el.scrollTo({ top, behavior: motion() });
      });
      made.focus(focusOf(stepAt(step - 1)));
    },
  );

  createEffect(
    () => ({ made: stage(), entry: open() }),
    ({ made, entry }) => {
      for (const each of Option.toArray(made))
        each.select(Option.match(entry, { onNone: () => '', onSome: (e) => e.id }));
    },
  );

  const insets = () => {
    const shown = untrack(stage);
    if (Option.isNone(shown)) return;
    const wide = window.innerWidth >= WIDE;
    const right = Number(Option.isSome(untrack(open)) && wide) * 440;
    const touring = untrack(mode) === 'Touring';
    const bottom = Option.match(
      Option.filter(card, () => touring),
      {
        onNone: () => 0,
        onSome: (el) => el.getBoundingClientRect().height + 24,
      },
    );
    const under =
      (wide && untrack(state)._tag !== 'Turning' && viewOf(untrack(state)) === 'scroll') ||
      narrow();
    shown.value.inset(right, Number(under) * bottom);
  };
  createEffect(
    () => ({ made: stage(), entry: open(), now: mode(), step: stepNo() }),
    () => {
      requestAnimationFrame(insets);
    },
  );

  const tourScroll = () => {
    const shown = untrack(stage);
    if (untrack(mode) !== 'Touring' || Option.isNone(shown)) return;
    const p = Math.min(tour.length - 1, Math.max(0, scrollTop() / Math.max(1, height)));
    const index = Math.floor(p);
    const k = smooth(p - index);
    shown.value.focus(
      focusOf(stepAt(index)),
      focusOf(Option.orElse(stepAt(index + 1), () => stepAt(index))),
      k,
    );
    const step = Math.round(p) + 1;
    if (step !== untrack(stepNo)) {
      fromScroll = step;
      send(ViewEvent.Goto({ step }));
    }
  };

  createEffect(
    () => state(),
    (now) => {
      if (now._tag === 'Turning') return;
      const step = touringStep(now);
      const q = untrack(query);
      const view = keptView(q.view, now.view);
      if (q.step !== step || q.view !== view) write({ step, view });
    },
  );

  createEffect(
    () => query(),
    (q) => {
      const now = untrack(state);
      if (now._tag === 'Turning') return;
      const view = resolve(q.view);
      if (view !== now.view) send(ViewEvent.Show({ view }));
      if (q.step > 0 && (now._tag !== 'Touring' || now.step !== q.step))
        send(ViewEvent.Goto({ step: q.step }));
      if (q.step === 0 && now._tag === 'Touring') send(ViewEvent.Explore);
    },
  );

  const toggle = (next: View) => {
    if (next !== viewOf(untrack(state)) || untrack(state)._tag === 'Turning')
      send(ViewEvent.Toggle);
  };
  const go = (event: ViewEvent) => {
    fromScroll = 0;
    send(event);
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      if (untrack(indexOpen)) setIndexOpen(false);
      else if (Option.isSome(untrack(open))) write({ at: '', depth: 'line' });
    }
  };

  return (
    <div
      class="chart"
      data-mode={mode()}
      data-view={shownView()}
      data-reading={yesNo(Option.isSome(open()))}
      data-end={yesNo(Option.exists(current(), (step) => step.end))}
      onKeyDown={onKey}
    >
      <header class="masthead">
        <h1 class="title">
          <span class="title-q">How long?</span>
          <span class="title-sub">The prophetic periods to 1844</span>
        </h1>
        <nav class="controls" aria-label="The chart">
          <ToggleGroup<View>
            class="views"
            aria-label="View"
            value={[viewOf(state())]}
            onValueChange={(values) => {
              for (const next of values.slice(0, 1)) toggle(next);
            }}
          >
            <Toggle<View> class="view-btn" value="scroll" data-view="scroll" aria-label="Scroll">
              <span class="glyph glyph-scroll" aria-hidden="true" />
              <span class="long">Scroll</span>
            </Toggle>
            <Toggle<View> class="view-btn" value="plumb" data-view="plumb" aria-label="Plumb lines">
              <span class="glyph glyph-plumb" aria-hidden="true" />
              <span class="long">Plumb lines</span>
            </Toggle>
          </ToggleGroup>
          <button
            type="button"
            class="ctl"
            aria-expanded={trueFalse(indexOpen())}
            onClick={() => setIndexOpen(!indexOpen())}
          >
            Index
          </button>
          <Show
            when={mode() === 'Exploring'}
            fallback={
              <button type="button" class="ctl" onClick={() => go(ViewEvent.Explore)}>
                Explore<span class="long"> freely</span>
              </button>
            }
          >
            <button type="button" class="ctl ctl-strong" onClick={() => go(ViewEvent.Begin)}>
              Follow<span class="long"> the reckoning</span>
            </button>
          </Show>
        </nav>
      </header>

      <div class="scroller" ref={(el) => (scroller = Option.some(el))}>
        <div
          class="stage"
          ref={(el) => (host = Option.some(el))}
          role="group"
          aria-label="The chart of the prophetic periods, creation to 1844"
        />
        <Show when={mode() === 'Touring'}>
          <div
            class="track"
            style={{ height: `calc(${String(tour.length - 1)} * var(--room))` }}
            aria-hidden="true"
          />
        </Show>
      </div>

      <Show when={mode() === 'Opening'}>
        <Opening begin={() => go(ViewEvent.Begin)} explore={() => go(ViewEvent.Explore)} />
      </Show>

      <Show when={Option.getOrUndefined(Option.filter(current(), () => mode() === 'Touring'))}>
        {(step) => (
          <section
            class="card"
            ref={(el) => (card = Option.some(el))}
            aria-live="polite"
            data-end={yesNo(step().end)}
          >
            <p class="card-count">
              {String(stepNo())} of {String(tour.length)}
            </p>
            <h2 class="card-heading">{step().heading}</h2>
            <For each={step().blocks}>{(block) => <BlockView block={block} />}</For>
            <Show when={step().end}>
              <Epilogue />
            </Show>
            <div class="card-actions">
              <button type="button" class="ctl" onClick={() => go(ViewEvent.Back)}>
                Back
              </button>
              <button
                type="button"
                class="ctl"
                onClick={() => write({ at: step().record, depth: 'paragraph' })}
              >
                Read the record
              </button>
              <Show
                when={!step().end}
                fallback={
                  <button
                    type="button"
                    class="ctl ctl-strong"
                    onClick={() => go(ViewEvent.Explore)}
                  >
                    Explore the chart
                  </button>
                }
              >
                <button type="button" class="ctl ctl-strong" onClick={() => go(ViewEvent.Next)}>
                  Next
                </button>
              </Show>
            </div>
          </section>
        )}
      </Show>

      <Show when={Option.getOrUndefined(open())}>
        {(entry) => (
          <aside class="reader-panel">
            <Reader
              entry={entry}
              depth={() => query().depth}
              setDepth={(depth: Depth) => write({ depth })}
              close={() => write({ at: '', depth: 'line' })}
            />
          </aside>
        )}
      </Show>

      <Show when={indexOpen()}>
        <Index
          drawn={drawn()}
          pick={(id) => {
            setIndexOpen(false);
            if (untrack(mode) === 'Opening') go(ViewEvent.Explore);
            write({ at: id, depth: 'line' });
          }}
          close={() => setIndexOpen(false)}
        />
      </Show>
    </div>
  );
};

const chart1843 = witnesses.find((witness) => witness.id === 'chart-1843');

const Opening = (props: { readonly begin: () => void; readonly explore: () => void }) => {
  const onWheel = (event: WheelEvent) => {
    if (event.deltaY > 20) props.begin();
  };
  return (
    <section class="opening" aria-labelledby="opening-q" onWheel={onWheel}>
      <h2 id="opening-q" class="opening-q">
        How long?
      </h2>
      <Verse scripture={answer} />
      <Show when={chart1843}>{(chart) => <p class="opening-chart">{chart().depth.line}</p>}</Show>
      <div class="opening-actions">
        <button type="button" class="ctl ctl-strong" onClick={() => props.begin()}>
          Follow the reckoning
        </button>
        <button type="button" class="ctl" onClick={() => props.explore()}>
          Explore the chart
        </button>
      </div>
    </section>
  );
};

const CalcView = (props: { readonly calc: Calc }) => (
  <table class="calc">
    <tbody>
      <For each={props.calc.rows}>
        {(row, index) => (
          <tr style={{ '--i': String(index()) }}>
            <td class="fig">{row.figure}</td>
            <td class="says">{row.says}</td>
          </tr>
        )}
      </For>
      <tr class="result" style={{ '--i': String(props.calc.rows.length) }}>
        <td class="fig">{props.calc.result.figure}</td>
        <td class="says">{props.calc.result.says}</td>
      </tr>
    </tbody>
  </table>
);

const Ends = (props: { readonly ids: ReadonlyArray<string> }) => (
  <ul class="ends">
    <For each={props.ids.flatMap((id) => Option.toArray(entryById(id)))}>
      {(entry) => (
        <li data-hand={entry.hand}>
          <span class="hand-mark" data-hand={entry.hand} aria-hidden="true" />
          {entry.familyLabel}: {entry.from} to {entry.to}
        </li>
      )}
    </For>
  </ul>
);

const BlockView = (props: { readonly block: Block }) => {
  const block = props.block;
  if (block.kind === 'text') return <p class="card-text">{block.text}</p>;
  if (block.kind === 'quote') return <Cite quote={block.quote} />;
  if (block.kind === 'scripture') return <Verse scripture={block.scripture} />;
  if (block.kind === 'calc') return <CalcView calc={block.calc} />;
  return <Ends ids={block.ids} />;
};

const Epilogue = () => (
  <ol class="epilogue">
    <For each={epilogue}>
      {(quote, index) => (
        <li style={{ '--i': String(index()) }}>
          <Cite quote={quote} />
        </li>
      )}
    </For>
  </ol>
);

const GROUP_ORDER: ReadonlyArray<{
  readonly name: string;
  readonly of: (entry: Entry) => boolean;
}> = [
  { name: 'Miller, 1843', of: (entry) => entry.kind === 'period' && entry.hand === 'miller' },
  { name: 'Snow, 1844', of: (entry) => entry.kind === 'period' && entry.hand === 'snow' },
  { name: 'A later hand', of: (entry) => entry.kind === 'period' && entry.hand === 'later' },
  { name: 'Turns, charts and testimonies', of: (entry) => entry.kind === 'witness' },
  { name: 'On the charts', of: (entry) => entry.kind === 'element' },
];

const Legend = () => (
  <ul class="legend">
    <For each={['miller', 'snow', 'later'] as const satisfies ReadonlyArray<Hand>}>
      {(hand) => (
        <li data-hand={hand}>
          <span class="hand-line" data-hand={hand} aria-hidden="true" />
          <span class="legend-name">{HANDS[hand].name}</span>
          <span class="legend-note">{HANDS[hand].note}</span>
        </li>
      )}
    </For>
  </ul>
);

const Index = (props: {
  readonly drawn: string;
  readonly pick: (id: string) => void;
  readonly close: () => void;
}) => (
  <aside class="index" aria-label="Index of the chart">
    <header class="index-head">
      <h2>Index</h2>
      <button
        type="button"
        class="close"
        aria-label="Close the index"
        onClick={() => props.close()}
      >
        ×
      </button>
    </header>
    <Legend />
    <For each={GROUP_ORDER}>
      {(group) => (
        <section class="index-group">
          <h3>
            {group.name}
            <Show when={group.name === 'On the charts' && elementsAreDraft}>
              <span class="draft-stamp">draft placeholders</span>
            </Show>
          </h3>
          <ul>
            <For each={entries.filter(group.of)}>
              {(entry) => (
                <li>
                  <button
                    type="button"
                    class="index-item"
                    data-id={entry.id}
                    data-hand={entry.hand}
                    onClick={() => props.pick(entry.id)}
                  >
                    <span class="hand-mark" data-hand={entry.hand} aria-hidden="true" />
                    <span class="index-title">{entry.title}</span>
                  </button>
                </li>
              )}
            </For>
          </ul>
        </section>
      )}
    </For>
    <p class="drawn">Drawn with {drawnWith(props.drawn)}</p>
  </aside>
);

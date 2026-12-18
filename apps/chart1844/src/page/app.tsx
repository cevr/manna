import { useAtomSet, useAtomValue } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { For, Show } from '@solidjs/web';
import { Array as Arr, Layer, Option } from 'effect';
import * as ActorAtom from 'effect-machine/atom';
import * as Atom from 'effect/reactivity/Atom';
import { createEffect, createMemo, createSignal, onSettled, untrack } from 'solid-js';

import scanUrl from '../../sources/charts/1843.jpg?url';
import { chartElements } from '../data/charts/index.ts';
import { witnesses } from '../data/index.ts';
import type { Box, ChartElement } from '../schema.ts';
import { Actor } from './actor.tsx';
import type { View as Axis } from './layout.ts';
import { drawThread, mountLeaders, type Leaders } from './leaders.ts';
import { spawnView, ViewEvent, viewOf, type ViewActor } from './machine.ts';
import { mountPlate, type Plate } from './plate.ts';
import { Cite, Reader, Verse } from './reader.tsx';
import { entries, entryById, HANDS, type Depth, type Entry, type Hand } from './records.ts';
import { Redrawn1850 } from './redrawn.tsx';
import { placesOf, shareOut, sheetRects, tapOrder, type Rect, type Sheets } from './sheet.ts';
import { mountStage, type Focus, type Stage } from './stage.ts';
import { roam } from './table.ts';
import { CREATION, END } from './time.ts';
import {
  answer,
  detailOf,
  epilogue,
  pastTheRule,
  tour,
  type Block,
  type Calc,
  type Step,
} from './tour.ts';
import { Chart, SHEETS, START, type ChartState } from './url.ts';

const place = UrlAtom.place(Chart);
const runtime = Atom.runtime(Layer.empty);

/** A view of the page: the scroll, the plumb lines, or the chart's own sheets. */
type View = Axis | 'chart';

const WIDE = 760;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => window.innerWidth < WIDE;

/** One of two values: the first when `on`, else the second. */
const choose = <A,>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

const resolve = (view: ChartState['view']): View => {
  if (view !== 'auto') return view;
  return choose<View>(narrow(), 'plumb', 'scroll');
};
const axisFor = (view: ChartState['view']): Axis => {
  const shown = resolve(view);
  if (shown === 'chart') return choose<Axis>(narrow(), 'plumb', 'scroll');
  return shown;
};

/** A yes or no as a data attribute states it. */
const yesNo = (on: boolean) => choose(on, 'yes', 'no');
const trueFalse = (on: boolean): 'true' | 'false' => choose(on, 'true', 'false');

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
const smooth = (k: number) => k * k * (3 - 2 * k);
const isLast = (index: number) => index === tour.length - 1;

/** The record a scene's leaders run to: its own record when the axis draws it, else the first it lights. */
const leaderOf = (step: Step): string => {
  const drawn = (id: string) => Option.exists(entryById(id), (entry) => Option.isSome(entry.span));
  return Option.getOrElse(Arr.findFirst([step.record, ...step.highlight], drawn), () => '');
};

/** The page, with its view machine spawned. */
export const App = () => {
  const url = useAtomValue(() => place);
  const first = Option.match(untrack(url), { onNone: () => START, onSome: (value) => value.query });
  const spawn = spawnView({
    steps: tour.length,
    view: resolve(first.view),
    step: first.step,
    axis: axisFor(first.view),
  });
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
  const [plate, setPlate] = createSignal<Option.Option<Plate>>(Option.none());
  const [scanLost, setScanLost] = createSignal(false);
  const [indexOpen, setIndexOpen] = createSignal(false);
  const [drawn, setDrawn] = createSignal('');
  const [scene, setScene] = createSignal(0);
  const [axis, setAxis] = createSignal<Axis>(axisFor(untrack(query).view));
  let host = Option.none<HTMLDivElement>();
  let scroller = Option.none<HTMLDivElement>();
  let table = Option.none<HTMLDivElement>();
  let world = Option.none<HTMLDivElement>();
  let leaderLayer = Option.none<SVGSVGElement>();
  let threadLayer = Option.none<SVGSVGElement>();
  let leaders = Option.none<Leaders>();
  const scenes: HTMLElement[] = [];
  const bodies = new ResizeObserver(() => requestAnimationFrame(insets));
  let dragged = () => false;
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
  const view = createMemo((): View => viewOf(state()));
  const shownView = () => {
    const now = state();
    if (now._tag === 'Turning') return 'turning';
    return viewOf(now);
  };
  const onTable = () => !scanLost() && (mode() === 'Opening' || view() === 'chart');
  const sheet = (): Sheets => choose<Sheets>(mode() === 'Opening', '1843', query().sheet);
  const motion = (): ScrollBehavior => choose<ScrollBehavior>(reduced(), 'auto', 'smooth');
  const depthOnOpening = (id: string): Depth => {
    if (untrack(query).at === id) return untrack(query).depth;
    return 'line';
  };
  const keptView = (asked: ChartState['view'], now: View): ChartState['view'] => {
    if (resolve(asked) === now) return asked;
    return now;
  };
  const open = createMemo(() => entryById(query().at));
  const atEnd = () => mode() === 'Touring' && isLast(scene());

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
        view: untrack(axis),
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
      for (const svg of Option.toArray(leaderLayer))
        leaders = Option.some(mountLeaders(svg, into, () => made.locate));
      Object.assign(window, {
        __chart1844: {
          kind: made.kind,
          reach: () => made.reach(),
          still: () =>
            (untrack(view) === 'chart' || made.still()) &&
            Option.match(untrack(plate), {
              onNone: () => untrack(scanLost),
              onSome: (shown) => shown.still(),
            }),
          plate: () =>
            Option.match(untrack(plate), { onNone: () => '', onSome: (shown) => shown.kind }),
        },
      });
    });
    for (const [tableHost, layer] of Option.toArray(
      Option.zipWith(table, world, (a, b) => [a, b] as const),
    )) {
      const roaming = roam(
        tableHost,
        () => Option.getOrUndefined(untrack(plate)),
        () => untrack(view) === 'chart' && untrack(mode) !== 'Opening',
      );
      dragged = roaming.moved;
      void mountPlate(tableHost, layer, {
        draw: untrack(query).draw,
        reduced: reduced(),
        sheets: untrack(sheet),
      }).then(
        (made) => {
          if (gone) {
            made.destroy();
            return;
          }
          setPlate(Option.some(made));
        },
        () => {
          setScanLost(true);
          if (untrack(view) === 'chart') send(ViewEvent.Show({ view: untrack(axis) }));
        },
      );
    }
    const onScroll = () => tourScroll();
    const measure = new ResizeObserver(() => {
      height = Option.match(scroller, { onNone: () => 1, onSome: (el) => el.clientHeight });
      tourScroll();
      requestAnimationFrame(insets);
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
      for (const made of Option.toArray(untrack(plate))) made.destroy();
      for (const each of Option.toArray(leaders)) each.destroy();
    };
  });

  createEffect(
    () => view(),
    (now) => {
      if (now !== 'chart') setAxis(now);
    },
  );

  let turnedFrom = '';
  createEffect(
    () => ({ shown: stage(), now: state(), on: axis() }),
    ({ shown, now, on }) => {
      if (Option.isNone(shown)) return;
      const made = shown.value;
      if (now._tag === 'Turning' && now.from !== 'chart' && now.to !== 'chart') {
        const key = `${now.from}>${now.to}`;
        if (key !== turnedFrom) made.turn(now.from, now.to);
        turnedFrom = key;
        return;
      }
      turnedFrom = '';
      if (made.reach().view !== on) made.show(on);
      made.interactive(now._tag === 'Exploring' && viewOf(now) !== 'chart');
    },
  );

  let laidOut = '';
  createEffect(
    () => ({
      shown: plate(),
      opening: mode() === 'Opening',
      chart: view() === 'chart',
      laid: sheet(),
    }),
    ({ shown, opening, chart, laid }) => {
      for (const made of Option.toArray(shown)) {
        made.drift(opening);
        if ((opening || chart) && laid !== laidOut) {
          made.sheets(laid);
          laidOut = laid;
        }
      }
    },
  );

  createEffect(
    () => ({ shown: stage(), now: mode(), step: stepNo() }),
    ({ shown, now, step }) => {
      if (Option.isNone(shown)) return;
      const made = shown.value;
      if (now !== 'Touring') {
        if (untrack(query).at === '') made.focus(WHOLE);
        return;
      }
      if (fromScroll === step) return;
      const top = (step - 1) * height;
      setScene(step - 1);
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

  createEffect(
    () => ({ made: stage(), now: mode(), index: scene() }),
    ({ now, index }) => {
      for (const each of Option.toArray(leaders)) {
        const step = Option.filter(stepAt(index), () => now === 'Touring');
        each.tie(
          Option.getOrUndefined(Option.flatMap(step, () => Arr.get(scenes, index))),
          Option.match(step, { onNone: () => '', onSome: leaderOf }),
        );
      }
    },
  );

  const insets = () => {
    const wide = window.innerWidth >= WIDE;
    const reading = Option.isSome(untrack(open)) && wide;
    for (const made of Option.toArray(untrack(plate))) made.inset(Number(reading) * 440, 0);
    const shown = untrack(stage);
    if (Option.isNone(shown)) return;
    const touring = untrack(mode) === 'Touring';
    const end = touring && isLast(untrack(scene));
    const scrollAxis = untrack(axis) === 'scroll';
    const room = Option.match(host, { onNone: () => 0, onSome: (el) => el.clientHeight });
    const roomW = Option.match(host, { onNone: () => 0, onSome: (el) => el.clientWidth });
    const body = Option.match(
      Option.flatMap(Arr.get(scenes, untrack(scene)), (el) =>
        Option.fromNullishOr(el.querySelector<HTMLElement>('.scene-body')),
      ),
      { onNone: () => 0, onSome: (el) => el.offsetHeight },
    );
    const top = Number(touring && !end) * (body + choose(wide, 30, 22));
    const aside = end && scrollAxis && wide;
    const right = Math.max(Number(reading) * 440, Number(aside) * roomW * 0.42);
    const bottom = Number(end && !aside) * room * 0.46;
    shown.value.inset(right, bottom, top);
  };
  createEffect(
    () => ({
      made: stage(),
      shown: plate(),
      entry: open(),
      now: mode(),
      index: scene(),
      on: axis(),
    }),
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
    const nearest = Math.round(p);
    if (nearest !== untrack(scene)) setScene(nearest);
    const step = nearest + 1;
    if (step !== untrack(stepNo)) {
      fromScroll = step;
      send(ViewEvent.Goto({ step }));
    }
  };

  createEffect(
    () => state(),
    (now) => {
      if (now._tag === 'Turning') return;
      const step = choose(now._tag === 'Touring', stepNo(), 0);
      const q = untrack(query);
      const shown = keptView(q.view, now.view);
      if (q.step !== step || q.view !== shown) write({ step, view: shown });
    },
  );

  createEffect(
    () => query(),
    (q) => {
      const now = untrack(state);
      if (now._tag === 'Turning') return;
      const shown = choose<View>(
        resolve(q.view) === 'chart' && untrack(scanLost),
        untrack(axis),
        resolve(q.view),
      );
      if (shown !== now.view) send(ViewEvent.Show({ view: shown }));
      if (q.step > 0 && (now._tag !== 'Touring' || now.step !== q.step))
        send(ViewEvent.Goto({ step: q.step }));
      if (q.step === 0 && now._tag === 'Touring') send(ViewEvent.Explore);
    },
  );

  const choosing = (next: View) => {
    if (next === 'chart' && untrack(scanLost)) return;
    const now = untrack(state);
    if (next === viewOf(now) && now._tag !== 'Turning') return;
    if (next === 'chart' || viewOf(now) === 'chart') {
      send(ViewEvent.Show({ view: next }));
      return;
    }
    send(ViewEvent.Toggle);
  };
  const go = (event: ViewEvent) => {
    fromScroll = 0;
    send(event);
  };

  /** A thread drawn from a point on the chart to where its element's span begins on the axis. */
  const thread = (from: { readonly x: number; readonly y: number }, id: string, t: number) => {
    for (const svg of Option.toArray(threadLayer))
      drawThread(
        svg,
        from,
        () => {
          const to = Option.match(untrack(stage), {
            onNone: () => from,
            onSome: (shown) => shown.locate(t, id),
          });
          const origin = Option.match(host, {
            onNone: () => ({ left: 0, top: 0 }),
            onSome: (el) => el.getBoundingClientRect(),
          });
          return { x: origin.left + to.x, y: origin.top + to.y };
        },
        420,
      );
  };

  /** From a box on the chart into its element: the camera flies to the box, then out to the axis, where its span draws itself. */
  const flyInto = (element: ChartElement, rect: Rect) => {
    if (dragged()) return;
    const id = element.id;
    const made = untrack(plate);
    const span = Option.flatMap(entryById(id), (entry) => entry.span);
    if (Option.isNone(made) || Option.isNone(span)) {
      write({ at: id, depth: depthOnOpening(id) });
      for (const shown of Option.toArray(made)) void shown.flyTo(rect);
      return;
    }
    void made.value.flyTo(rect).then(() => {
      const box = made.value.screenOf(rect);
      const origin = Option.match(table, {
        onNone: () => ({ left: 0, top: 0 }),
        onSome: (el) => el.getBoundingClientRect(),
      });
      const from = { x: origin.left + box.x + box.w / 2, y: origin.top + box.y + box.h / 2 };
      write({ view: untrack(axis), at: id, depth: 'line' });
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          for (const shown of Option.toArray(untrack(stage))) {
            const pad = Math.max(20 * 365.25, (span.value.end - span.value.start) * 0.08);
            shown.focus({
              from: span.value.start - pad,
              to: Math.min(END, span.value.end + pad),
              highlight: [id],
            });
            shown.trace(id);
            thread(from, id, span.value.start);
          }
        }),
      );
    });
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
      data-table={yesNo(onTable())}
      data-reading={yesNo(Option.isSome(open()))}
      data-end={yesNo(atEnd())}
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
            value={[view()]}
            onValueChange={(values) => {
              for (const next of values.slice(0, 1)) choosing(next);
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
            <Toggle<View>
              class="view-btn"
              value="chart"
              data-view="chart"
              aria-label="The chart"
              aria-disabled={trueFalse(scanLost())}
            >
              <span class="glyph glyph-chart" aria-hidden="true" />
              <span class="long">The chart</span>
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
          <div class="track">
            <For each={tour}>
              {(step, index) => (
                <SceneView
                  step={step}
                  index={index()}
                  active={() => index() === scene()}
                  ref={(el) => {
                    scenes[index()] = el;
                    for (const body of Option.toArray(
                      Option.fromNullishOr(el.querySelector('.scene-body')),
                    ))
                      bodies.observe(body);
                  }}
                  back={() => go(ViewEvent.Back)}
                  next={() => go(ViewEvent.Next)}
                  explore={() => go(ViewEvent.Explore)}
                  read={() => write({ at: step.record, depth: 'paragraph' })}
                />
              )}
            </For>
          </div>
        </Show>
      </div>

      <div
        class="plate"
        data-shown={yesNo(onTable())}
        data-drawn={Option.match(plate(), { onNone: () => '', onSome: (shown) => shown.kind })}
        ref={(el) => (table = Option.some(el))}
        tabindex={choose(view() === 'chart' && mode() !== 'Opening', 0, -1)}
        role="group"
        aria-label="The 1843 chart, and the 1850 chart redrawn"
      >
        <div class="plate-world" ref={(el) => (world = Option.some(el))}>
          <For each={Option.toArray(sheetRects(sheet())['1850'])}>
            {(rect) => <Redrawn1850 sheet={rect} />}
          </For>
          <Show when={view() === 'chart' && mode() !== 'Opening'}>
            <Hotspots sheets={sheet()} open={query().at} pick={flyInto} />
          </Show>
        </div>
        <Show when={view() === 'chart' && mode() !== 'Opening'}>
          <TableTools
            sheets={query().sheet}
            lay={(next) => write({ sheet: next })}
            whole={() => {
              for (const shown of Option.toArray(plate())) shown.fitAll();
            }}
          />
        </Show>
      </div>

      <svg class="leaders" aria-hidden="true" ref={(el) => (leaderLayer = Option.some(el))} />
      <svg class="threads" aria-hidden="true" ref={(el) => (threadLayer = Option.some(el))} />

      <Show when={atEnd()}>
        <EndMargin />
      </Show>

      <Show when={mode() === 'Opening'}>
        <Opening
          begin={() => go(ViewEvent.Begin)}
          explore={() => go(ViewEvent.Explore)}
          scan={!scanLost()}
          roam={() => {
            go(ViewEvent.Explore);
            write({ view: 'chart', step: 0 });
          }}
        />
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

/**
 * Every box of every element on the sheets laid out, in reading order for the keyboard, each
 * stacked so a tap goes to the smallest box under it (a box two elements share cut between them).
 */
const hotspotsOf = (sheets: Sheets) => {
  const boxes = shareOut(
    chartElements.flatMap((element) =>
      placesOf(element, sheets).map((place, index) => ({
        element,
        place,
        index,
        rect: place.rect,
      })),
    ),
  );
  const order = tapOrder(boxes);
  return boxes.map((box) => ({
    ...box,
    place: { ...box.place, rect: box.rect },
    z: boxes.length - order.indexOf(box),
  }));
};

/** Every box of every element on the sheets laid out, each a button that flies into its element. */
const Hotspots = (props: {
  readonly sheets: Sheets;
  readonly open: string;
  readonly pick: (element: ChartElement, rect: Rect) => void;
}) => (
  <For each={hotspotsOf(props.sheets)}>
    {(each) => (
      <button
        type="button"
        class="hotspot"
        data-id={each.element.id}
        data-chart={each.place.chart}
        data-open={yesNo(props.open === each.element.id)}
        aria-label={`${each.element.title}, on the ${each.place.chart} chart`}
        style={{
          'z-index': String(each.z),
          left: `${String(each.place.rect.x * 1000)}px`,
          top: `${String(each.place.rect.y * 1000)}px`,
          width: `${String(each.place.rect.w * 1000)}px`,
          height: `${String(each.place.rect.h * 1000)}px`,
        }}
        onClick={() => props.pick(each.element, each.place.rect)}
      />
    )}
  </For>
);

const SHEET_NAME: Record<Sheets, string> = { '1843': '1843', '1850': '1850 redrawn', both: 'Both' };

const TableTools = (props: {
  readonly sheets: Sheets;
  readonly lay: (next: Sheets) => void;
  readonly whole: () => void;
}) => (
  <div class="table-tools">
    <ToggleGroup<Sheets>
      class="sheets"
      aria-label="Which chart"
      value={[props.sheets]}
      onValueChange={(values) => {
        for (const next of values.slice(0, 1)) props.lay(next);
      }}
    >
      <For each={SHEETS}>
        {(each) => (
          <Toggle<Sheets> class="sheet-btn" value={each}>
            {SHEET_NAME[each]}
          </Toggle>
        )}
      </For>
    </ToggleGroup>
    <button type="button" class="ctl" onClick={() => props.whole()}>
      Whole chart
    </button>
  </div>
);

/** The 1843 chart's figure for a scene, cropped from the scan. */
const Detail = (props: { readonly box: Box; readonly title: string }) => {
  const { box } = props;
  return (
    <figure class="scene-detail">
      <div
        class="scene-detail-crop"
        role="img"
        aria-label={`${props.title}, on the 1843 chart`}
        style={{
          'background-image': `url(${scanUrl})`,
          'background-size': `${String(100 / box.w)}% ${String(100 / box.h)}%`,
          'background-position': `${String((box.x / Math.max(1e-6, 1 - box.w)) * 100)}% ${String((box.y / Math.max(1e-6, 1 - box.h)) * 100)}%`,
          'aspect-ratio': `${String(box.w * 1788)} / ${String(box.h * 2400)}`,
        }}
      />
      <figcaption>On the 1843 chart</figcaption>
    </figure>
  );
};

/** One scene of the guided reckoning: one idea, its sum set large, tied to the axis and the chart. */
const SceneView = (props: {
  readonly step: Step;
  readonly index: number;
  readonly active: () => boolean;
  readonly ref: (el: HTMLElement) => void;
  readonly back: () => void;
  readonly next: () => void;
  readonly explore: () => void;
  readonly read: () => void;
}) => {
  const step = props.step;
  const detail = detailOf(step);
  return (
    <section
      class="scene"
      ref={props.ref}
      data-active={yesNo(props.active())}
      data-end={yesNo(step.end)}
      aria-labelledby={`scene-${step.id}`}
    >
      <div class="scene-body" aria-live="polite">
        <div class="scene-words">
          <p class="scene-count">
            {String(props.index + 1)} of {String(tour.length)}
          </p>
          <h2 class="scene-heading" id={`scene-${step.id}`}>
            {step.heading}
          </h2>
          <For each={step.blocks.filter((block) => block.kind !== 'calc')}>
            {(block) => <BlockView block={block} />}
          </For>
        </div>
        <div class="scene-sum">
          <For each={step.blocks.filter((block) => block.kind === 'calc')}>
            {(block) => <BlockView block={block} />}
          </For>
          <Show when={Option.getOrUndefined(detail)}>
            {(found) => <Detail box={found().box} title={found().title} />}
          </Show>
        </div>
        <div class="scene-actions">
          <button type="button" class="ctl" onClick={() => props.back()}>
            Back
          </button>
          <button type="button" class="ctl" onClick={() => props.read()}>
            Read the record
          </button>
          <Show
            when={!step.end}
            fallback={
              <button type="button" class="ctl ctl-strong" onClick={() => props.explore()}>
                Explore the chart
              </button>
            }
          >
            <button type="button" class="ctl ctl-strong" onClick={() => props.next()}>
              Next
            </button>
          </Show>
        </div>
      </div>
    </section>
  );
};

/** The stop: past the rule, in the blank margin, the witnesses after 1844 and nothing else. */
const EndMargin = () => (
  <aside class="end-margin" aria-label="After 1844">
    <div class="end-verse">
      <Verse scripture={pastTheRule} />
    </div>
    <Epilogue />
  </aside>
);

const chart1843 = witnesses.find((witness) => witness.id === 'chart-1843');

const Opening = (props: {
  readonly begin: () => void;
  readonly explore: () => void;
  readonly roam: () => void;
  /** Whether the 1843 scan is in hand to roam. */
  readonly scan: boolean;
}) => {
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
        <Show when={props.scan}>
          <button type="button" class="ctl" onClick={() => props.roam()}>
            Roam the 1843 chart
          </button>
        </Show>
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
            <td
              class="fig"
              data-at={Option.getOrUndefined(Option.map(row.at, String))}
              data-zero={yesNo(row.figure === '0')}
              data-long={yesNo(row.figure.length > 7)}
            >
              {row.figure}
            </td>
            <td class="says">{row.says}</td>
          </tr>
        )}
      </For>
      <tr class="result" style={{ '--i': String(props.calc.rows.length) }}>
        <td
          class="fig"
          data-at={Option.getOrUndefined(Option.map(props.calc.result.at, String))}
          data-to-chart=""
          data-long={yesNo(props.calc.result.figure.length > 7)}
        >
          {props.calc.result.figure}
        </td>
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
  {
    name: 'On the charts',
    of: (entry) => Option.exists(entry.element, (element) => element.charts.length > 0),
  },
  {
    name: 'On neither chart',
    of: (entry) => Option.exists(entry.element, (element) => element.charts.length === 0),
  },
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
          <h3>{group.name}</h3>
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

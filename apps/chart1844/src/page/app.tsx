/* oxlint-disable typescript/triple-slash-reference -- a package's view brings the names its build plugin gives with it: they are ambient, so there is nothing to import. */
/// <reference path="./vite-env.d.ts" />
import { useAtomSet, useAtomValue, useRegistry } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { For, Show } from '@solidjs/web';
import { Array as Arr, Layer, Option } from 'effect';
import * as ActorAtom from 'effect-machine/atom';
import * as Atom from 'effect/reactivity/Atom';
import { createEffect, createMemo, createSignal, onSettled, untrack } from 'solid-js';

import { scanUrl } from '@manna/reckonings/served';
import type { DrawnStep } from '@manna/reckonings/drawn-types';
import type { Box } from '@manna/reckonings';
import { Actor } from './actor.tsx';
import { Awaited, busyOf } from './arriving.tsx';
import { journeyWords, type Block, type Calc, type Words } from './bodies-browser.ts';
import type { View as Axis } from './layout.ts';
import { arrivalOf, arrived, type Arrival } from './loader.ts';
import { drawThread, mountLeaders, type Leaders } from './leaders.ts';
import { spawnView, ViewEvent, viewOf, type ViewActor } from './machine.ts';
import { mountPlate, type Plate } from './plate.ts';
import { EndMargin } from './epilogue.tsx';
import { Cite, Reader, Verse } from './reader.tsx';
import {
  entries,
  entryById,
  HANDS,
  pastTheRule,
  type Depth,
  type Entry,
  type Hand,
} from './records.ts';
import { Awaiting1850, Redrawn1850 } from './redrawn.tsx';
import { placesOf, shareOut, sheetRects, tapOrder, type Rect, type Sheets } from './sheet.ts';
import { mountStage, type Focus, type Stage } from './stage.ts';
import { hasStop, StopOpening } from './stop-opening.tsx';
import { roam } from './table.ts';
import { CREATION, END } from '@manna/reckonings/time';
import {
  eraAt,
  journey,
  nowAt,
  placeAt,
  readout,
  stationAt,
  TO_COME,
  type Station,
} from './journey.ts';
import { Procession } from './to-come.tsx';
import { lightsOf, NAV } from './story.ts';
import { Story } from './story-view.tsx';
import { Chart, opensStory, SHEETS, START, stopAt, type ChartState } from './url.ts';
import './styles.css';

const place = UrlAtom.place(Chart);
const runtime = Atom.runtime(Layer.empty);

/** A view of the page: the scroll, the plumb lines, or the chart's own sheets. */
type View = Axis | 'chart';

const WIDE = 760;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One of two values: the first when `on`, else the second. */
const choose = <A,>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

/** The view a link names, or Across, which every width opens on: its names read left to right. */
const resolve = (view: ChartState['view']): View => {
  if (view !== 'auto') return view;
  return 'scroll';
};
const axisFor = (view: ChartState['view']): Axis => {
  const shown = resolve(view);
  if (shown === 'chart') return 'scroll';
  return shown;
};

/** Keys that travel the journey station by station, and to its ends. */
const TRAVEL_KEYS = new Map([
  ['ArrowDown', 1],
  ['ArrowRight', 1],
  ['PageDown', 1],
  [' ', 1],
  ['ArrowUp', -1],
  ['ArrowLeft', -1],
  ['PageUp', -1],
  ['Home', -Infinity],
  ['End', Infinity],
]);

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
const stations = journey.stations;
const LAST = stations.length - 1;
const stationOf = (index: number): Station =>
  Option.getOrThrow(Arr.get(stations, Math.min(LAST, Math.max(0, index))));
const focusOf = (station: Station): Focus => ({
  from: station.frame.from,
  to: station.frame.to,
  highlight: station.highlight,
});
const isEnd = (index: number) => Option.exists(stationOf(index).step, (step) => step.end);
const isBeyond = (index: number) => stationOf(index).kind === TO_COME;
/** Where a station lies on the scroll, in screens: the events to come once their procession has risen over the axis. */
const offsetOf = (index: number) => stationOf(index).at + Number(isBeyond(index));
/** The stations a reader can skip to: the whole, each step of the reckoning, and the events to come. */
const SKIPS = stations.flatMap((station, index) =>
  [
    {
      index,
      name: Option.match(station.step, { onNone: () => '', onSome: (step) => step.heading }),
    },
  ]
    .filter(() => station.kind !== 'begins')
    .map((each) => {
      if (station.kind === 'whole') return { ...each, name: 'The whole span' };
      if (station.kind === TO_COME) return { ...each, name: 'What is to come' };
      return each;
    }),
);

/** The record a scene's leaders run to: its own record when the axis draws it, else the first it lights. */
const leaderOf = (step: DrawnStep): string => {
  const drawn = (id: string) => Option.exists(entryById(id), (entry) => Option.isSome(entry.span));
  return Option.getOrElse(Arr.findFirst([step.record, ...step.highlight], drawn), () => '');
};

/** A part of the page that stands at rest with words that are on their way: the page does not stand still until they are here. */
const ARRIVING = ':is(.scene, .end-margin, .awaiting-1850)[aria-busy="true"]';

/** The page: the story unless a link asks for the chart, a record or a step of the tour. Its root is what its sheet is scoped to, and all but a stop fill the height they are given. */
export const App = () => {
  const url = useAtomValue(() => place);
  const setUrl = useAtomSet(() => place);
  const query = createMemo(() =>
    Option.match(url(), { onNone: () => START, onSome: (value) => value.query }),
  );
  const write = (patch: Partial<ChartState>) =>
    setUrl({ path: {}, query: { ...untrack(query), ...patch }, hash: {} });
  const href = useAtomValue(() => UrlAtom.href);
  const stop = createMemo(() =>
    Option.getOrUndefined(
      Option.map(
        Option.filter(stopAt(href()), (at) => hasStop(at.stop)),
        (at) => at.stop,
      ),
    ),
  );
  return (
    <div class="chart1844" data-fills={yesNo(!stop())}>
      <Show
        when={stop()}
        keyed
        fallback={
          <Show when={opensStory(query())} fallback={<ChartPage />}>
            <Story query={query} write={write} />
          </Show>
        }
      >
        {(id) => <StopOpening stop={id} />}
      </Show>
    </div>
  );
};

/** The chart, with its view machine spawned anew at each arrival: exploring unless a link names a step. */
const ChartPage = () => {
  const url = useAtomValue(() => place);
  const first = Option.match(untrack(url), { onNone: () => START, onSome: (value) => value.query });
  const spawn = spawnView({
    steps: LAST,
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
  const write = (patch: Partial<ChartState>) => {
    const next = { ...untrack(query), ...patch };
    setUrl({ path: {}, query: { ...next, view: explicit(next.view) }, hash: {} });
  };
  const toStory = () =>
    setUrl({
      path: {},
      query: { ...untrack(query), view: 'auto', at: '', depth: 'line', step: 0 },
      hash: {},
    });

  const [stage, setStage] = createSignal<Option.Option<Stage>>(Option.none());
  const [plate, setPlate] = createSignal<Option.Option<Plate>>(Option.none());
  const [scanLost, setScanLost] = createSignal(false);
  const [indexOpen, setIndexOpen] = createSignal(false);
  const [drawn, setDrawn] = createSignal('');
  const [scene, setScene] = createSignal(0);
  const [arrived, setArrived] = createSignal(0);
  const [now, setNow] = createSignal(CREATION);
  const [skipOpen, setSkipOpen] = createSignal(false);
  const [resting, setResting] = createSignal(true);
  const [hushed, setHushed] = createSignal(false);
  const [axis, setAxis] = createSignal<Axis>(axisFor(untrack(query).view));
  let host = Option.none<HTMLDivElement>();
  let scroller = Option.none<HTMLDivElement>();
  let table = Option.none<HTMLDivElement>();
  let world = Option.none<HTMLDivElement>();
  let leaderLayer = Option.none<SVGSVGElement>();
  let threadLayer = Option.none<SVGSVGElement>();
  let leaders = Option.none<Leaders>();
  let card = Option.none<HTMLElement>();
  /** Gives the drawn threads the window's own measures, wherever in it the chart stands. */
  const layLayers = () => {
    for (const layer of [leaderLayer, threadLayer].flatMap((each) => Option.toArray(each))) {
      const { left, top, width, height: tall } = layer.getBoundingClientRect();
      if (width > 0 && tall > 0) layer.setAttribute('viewBox', [left, top, width, tall].join(' '));
    }
  };
  const bodies = new ResizeObserver(() => requestAnimationFrame(insets));
  let dragged = () => false;
  const scrollTop = () => Option.match(scroller, { onNone: () => 0, onSome: (el) => el.scrollTop });
  let height = 1;
  let fromScroll = 0;
  const echoes = new Set<number>();
  let bound = -1;
  const loose = () => {
    bound = -1;
  };
  const rest = () => {
    if (bound < 0) return;
    bound = -1;
    tourScroll();
  };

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
  /** The view a write names: the one shown when the link named none, so the chart never falls back into the story. */
  const explicit = (asked: ChartState['view']): ChartState['view'] => {
    if (asked !== 'auto') return asked;
    if (untrack(view) === 'chart') return 'chart';
    return untrack(axis);
  };
  const shownView = () => {
    const now = state();
    if (now._tag === 'Turning') return 'turning';
    return viewOf(now);
  };
  const onTable = () => !scanLost() && view() === 'chart';
  const sheet = (): Sheets => query().sheet;
  const journeying = () => mode() !== 'Exploring' && view() !== 'chart';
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
  let opener = Option.none<HTMLElement>();
  const focused = () =>
    Option.liftPredicate(
      document.activeElement,
      (el): el is HTMLElement => el instanceof HTMLElement && el !== document.body,
    );
  createEffect(
    () => Option.isSome(open()),
    (reading) => {
      if (reading) {
        opener = focused();
        return;
      }
      if (Option.isSome(focused())) return;
      for (const el of Option.toArray(opener)) el.focus({ preventScroll: true });
    },
  );
  const atEnd = () => mode() === 'Touring' && isEnd(scene());
  const beyond = () => mode() === 'Touring' && isBeyond(scene());

  onSettled(() => {
    if (Option.isNone(host)) return;
    const into = host.value;
    if (untrack(view) === 'chart' && untrack(state)._tag === 'Opening') send(ViewEvent.Explore);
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
          ground: () => made.ground(),
          at: (t: number, id: string) => made.locate(t, id),
          still: () =>
            Option.isNone(Option.fromNullishOr(document.querySelector(ARRIVING))) &&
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
        () => untrack(view) === 'chart',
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
    window.addEventListener('keydown', onTravelKey);
    window.addEventListener('keydown', onEscape);
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      for (const el of Option.toArray(scroller)) el.scrollTop += event.deltaX;
    };
    const measure = new ResizeObserver(() => {
      layLayers();
      height = Option.match(scroller, { onNone: () => 1, onSome: (el) => el.clientHeight });
      tourScroll();
      requestAnimationFrame(insets);
    });
    for (const el of Option.toArray(scroller)) {
      height = el.clientHeight;
      measure.observe(el);
      el.addEventListener('scroll', onScroll, { passive: true });
      el.addEventListener('wheel', onWheel, { passive: true });
      el.addEventListener('wheel', loose, { passive: true });
      el.addEventListener('touchmove', loose, { passive: true });
      el.addEventListener('pointerdown', loose, { passive: true });
      el.addEventListener('keydown', loose, { passive: true });
      el.addEventListener('scrollend', rest, { passive: true });
    }
    return () => {
      gone = true;
      window.removeEventListener('keydown', onTravelKey);
      window.removeEventListener('keydown', onEscape);
      measure.disconnect();
      for (const el of Option.toArray(scroller)) {
        el.removeEventListener('scroll', onScroll);
        el.removeEventListener('wheel', onWheel);
        el.removeEventListener('wheel', loose);
        el.removeEventListener('touchmove', loose);
        el.removeEventListener('pointerdown', loose);
        el.removeEventListener('keydown', loose);
        el.removeEventListener('scrollend', rest);
      }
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
      chart: view() === 'chart',
      laid: sheet(),
    }),
    ({ shown, chart, laid }) => {
      for (const made of Option.toArray(shown)) {
        made.drift(false);
        if (chart && laid !== laidOut) {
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
      if (now === 'Exploring') {
        if (untrack(query).at === '')
          made.focus({ ...WHOLE, highlight: lightsOf(untrack(query).chapter) });
        return;
      }
      if (fromScroll === step) return;
      fromScroll = step;
      const top = offsetOf(step) * height;
      setScene(step);
      setNow(stationOf(step).t);
      bound = step;
      requestAnimationFrame(() => {
        for (const el of Option.toArray(scroller)) {
          if (Math.abs(el.scrollTop - top) < 1) {
            setArrived(step);
            bound = -1;
          }
          el.scrollTo({ top, behavior: motion() });
        }
      });
      made.focus(focusOf(stationOf(step)));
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
    () => ({ made: stage(), now: mode(), index: scene(), still: resting() }),
    ({ now, index, still }) => {
      for (const each of Option.toArray(leaders)) {
        const step = Option.filter(stationOf(index).step, () => now === 'Touring' && still);
        each.tie(
          Option.getOrUndefined(Option.flatMap(step, () => card)),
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
    const touring = untrack(mode) !== 'Exploring' && untrack(view) !== 'chart';
    const end = touring && (isEnd(untrack(scene)) || isBeyond(untrack(scene)));
    const scrollAxis = untrack(axis) === 'scroll';
    const room = Option.match(host, { onNone: () => 0, onSome: (el) => el.clientHeight });
    const roomW = Option.match(host, { onNone: () => 0, onSome: (el) => el.clientWidth });
    const body = Option.match(
      Option.flatMap(card, (el) =>
        Option.fromNullishOr(el.querySelector<HTMLElement>('.scene-body')),
      ),
      { onNone: () => 0, onSome: (el) => el.offsetHeight },
    );
    const top = Number(touring && !end) * (body + choose(wide, 30, 22));
    const aside = end && scrollAxis && wide;
    const right = Math.max(Number(reading) * 440, Number(aside) * roomW * 0.42);
    const bottom = choose(
      end && !aside,
      room * choose(wide, 0.56, 0.46),
      Number(end) * (body + 30),
    );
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
    if (untrack(mode) === 'Exploring' || untrack(view) === 'chart' || Option.isNone(shown)) return;
    const p = Math.max(0, scrollTop() / Math.max(1, height));
    const calm = reduced();
    const place = placeAt(p, calm);
    shown.value.focus(focusOf(stationOf(place.index)), focusOf(stationOf(place.next)), place.k);
    setResting(place.k === 0 || place.k === 1);
    setHushed(
      place.k > 0 && Option.exists(stationOf(place.next).step, (step) => step.id === '1844'),
    );
    const nearest = stationAt(p, calm);
    if (bound >= 0 && nearest !== bound) return;
    bound = -1;
    setArrived(nearest);
    setNow(nowAt(p, calm));
    if (nearest !== untrack(scene)) setScene(nearest);
    if (nearest === untrack(stepNo)) return;
    fromScroll = nearest;
    if (nearest === 0) send(ViewEvent.Whole);
    else send(ViewEvent.Goto({ step: nearest }));
  };

  createEffect(
    () => state(),
    (now) => {
      if (now._tag === 'Turning') return;
      const step = choose(now._tag === 'Touring', stepNo(), 0);
      const q = untrack(query);
      const shown = keptView(q.view, now.view);
      if (q.step !== step || q.view !== shown) {
        echoes.add(step);
        write({ step, view: shown });
      }
    },
  );

  createEffect(
    () => query(),
    (q) => {
      const now = untrack(state);
      if (now._tag === 'Turning') return;
      const shown = choose<View>(
        resolve(q.view) === 'chart' && (untrack(scanLost) || q.step > 0),
        untrack(axis),
        resolve(q.view),
      );
      if (shown !== now.view) send(ViewEvent.Show({ view: shown }));
      if (echoes.delete(q.step)) return;
      if (q.step > 0 && (now._tag !== 'Touring' || now.step !== q.step))
        send(ViewEvent.Goto({ step: q.step }));
      if (q.step === 0 && now._tag === 'Touring') send(ViewEvent.Whole);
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
    fromScroll = -1;
    send(event);
  };
  const skip = (index: number) => {
    setSkipOpen(false);
    if (index === 0) go(ViewEvent.Whole);
    else go(ViewEvent.Goto({ step: index }));
  };
  const travel = (by: number) => skip(Math.min(LAST, Math.max(0, untrack(scene) + by)));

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
  const flyInto = (element: { readonly id: string }, rect: Rect) => {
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

  /**
   * Closes what lies uppermost over the chart. The window hears the key: a record opened by its
   * address, from the index, or from a line a phone's panel then hides leaves the focus on the body.
   */
  const onEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (untrack(indexOpen)) setIndexOpen(false);
    else if (untrack(skipOpen)) setSkipOpen(false);
    else if (Option.isSome(untrack(open))) write({ at: '', depth: 'line' });
  };

  const onTravelKey = (event: KeyboardEvent) => {
    const target = event.target;
    const free =
      target instanceof Element &&
      Option.isNone(
        Option.fromNullishOr(
          target.closest(
            '.masthead, .reader-panel, .index, .end-margin, .procession, input, textarea',
          ),
        ),
      );
    if (!free || !untrack(journeying) || event.altKey || event.metaKey) return;
    for (const by of Option.toArray(Option.fromUndefinedOr(TRAVEL_KEYS.get(event.key)))) {
      event.preventDefault();
      if (by === -Infinity) skip(0);
      else if (by === Infinity) skip(LAST);
      else travel(by);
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
      data-beyond={yesNo(beyond())}
      data-hush={yesNo(hushed())}
      data-station={stationOf(scene()).kind}
      data-at={stationOf(arrived()).id}
    >
      <header class="masthead">
        <h1 class="title">
          <button
            type="button"
            class="title-back story-back"
            aria-label={NAV.backLabel}
            onClick={toStory}
          >
            <span class="title-q">How long?</span>
            <span class="title-sub">The prophetic periods to 1844</span>
          </button>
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
            <Toggle<View>
              class="view-btn"
              value="scroll"
              data-view="scroll"
              aria-label="Years across"
            >
              <span class="glyph glyph-scroll" aria-hidden="true" />
              <span class="long">Across</span>
            </Toggle>
            <Toggle<View> class="view-btn" value="plumb" data-view="plumb" aria-label="Years down">
              <span class="glyph glyph-plumb" aria-hidden="true" />
              <span class="long">Down</span>
            </Toggle>
            <Toggle<View>
              class="view-btn"
              value="chart"
              data-view="chart"
              aria-label="The 1843 chart"
              aria-disabled={trueFalse(scanLost())}
            >
              <span class="glyph glyph-chart" aria-hidden="true" />
              <span class="long">The 1843 chart</span>
            </Toggle>
          </ToggleGroup>
          <button
            type="button"
            class="ctl"
            aria-expanded={trueFalse(skipOpen())}
            onClick={() => {
              setIndexOpen(false);
              setSkipOpen(!skipOpen());
            }}
          >
            Skip<span class="long"> to</span>
          </button>
          <button
            type="button"
            class="ctl"
            aria-expanded={trueFalse(indexOpen())}
            onClick={() => {
              setSkipOpen(false);
              setIndexOpen(!indexOpen());
            }}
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
            <button type="button" class="ctl ctl-strong" onClick={() => go(ViewEvent.Whole)}>
              Travel<span class="long"> the years</span>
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
        <Show when={journeying() && !beyond()}>
          <div class="journey">
            <Show when={scene() + 1} keyed>
              {(at) => (
                <StationView
                  station={stationOf(at - 1)}
                  index={at - 1}
                  now={now}
                  ref={(el) => {
                    card = Option.some(el);
                    for (const body of Option.toArray(
                      Option.fromNullishOr(el.querySelector('.scene-body')),
                    ))
                      bodies.observe(body);
                    requestAnimationFrame(insets);
                  }}
                  read={(id) => write({ at: id, depth: 'line' })}
                  back={() => travel(-1)}
                  next={() => travel(1)}
                  explore={() => go(ViewEvent.Explore)}
                />
              )}
            </Show>
          </div>
        </Show>

        <Show when={journeying()}>
          <div
            class="track"
            aria-hidden="true"
            style={{ height: `calc(var(--room) * ${String(offsetOf(LAST))})` }}
          >
            <For each={stations}>
              {(station, index) => (
                <span
                  class="stop"
                  style={{ top: `calc(var(--room) * ${String(offsetOf(index()))})` }}
                  data-kind={station.kind}
                />
              )}
            </For>
          </div>
          <Procession open={query().at} read={(id) => write({ at: id, depth: 'line' })} />
        </Show>
      </div>

      <div
        class="plate"
        data-shown={yesNo(onTable())}
        data-drawn={Option.match(plate(), { onNone: () => '', onSome: (shown) => shown.kind })}
        ref={(el) => (table = Option.some(el))}
        tabindex={choose(view() === 'chart', 0, -1)}
        role="group"
        aria-label="The 1843 chart, and the 1850 chart redrawn"
      >
        <div class="plate-world" ref={(el) => (world = Option.some(el))}>
          <For each={Option.toArray(sheetRects(sheet())['1850'])}>
            {(rect) => <Redrawn1850 sheet={rect} />}
          </For>
          <Show when={view() === 'chart'}>
            <Hotspots sheets={sheet()} open={query().at} pick={flyInto} />
          </Show>
        </div>
        <Show when={view() === 'chart'}>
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

      <Show when={skipOpen()}>
        <aside class="index skip" aria-label="Skip to">
          <header class="index-head">
            <h2>Skip to</h2>
            <button
              type="button"
              class="close"
              aria-label="Close the list"
              onClick={() => setSkipOpen(false)}
            >
              ×
            </button>
          </header>
          <ol class="skips">
            <For each={SKIPS}>
              {(each) => (
                <li>
                  <button
                    type="button"
                    class="index-item"
                    data-station={String(each.index)}
                    onClick={() => skip(each.index)}
                  >
                    <span class="skip-year">
                      {choose(isBeyond(each.index), '', readout(stationOf(each.index).t))}
                    </span>
                    <span class="index-title">{each.name}</span>
                  </button>
                </li>
              )}
            </For>
          </ol>
        </aside>
      </Show>

      <Show when={Option.getOrUndefined(open())}>
        {(entry) => (
          <aside class="reader-panel">
            <Reader
              entry={entry}
              depth={() => query().depth}
              setDepth={(depth: Depth) => write({ depth })}
              open={(id) => write({ at: id })}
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
    entries.flatMap((entry) =>
      Option.toArray(entry.element).flatMap((element) =>
        placesOf(element, sheets).map((place, index) => ({
          element: { id: entry.id, title: entry.title, periods: element.periods },
          place,
          index,
          rect: place.rect,
        })),
      ),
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
  readonly pick: (element: { readonly id: string }, rect: Rect) => void;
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
    <Show when={props.sheets !== '1843'}>
      <Awaiting1850 />
    </Show>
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

/** The 1843 chart's box for the first record a station names that the chart prints. */
const cropOf = (ids: ReadonlyArray<string>) =>
  Arr.findFirst(ids, (id) => Option.isSome(boxOn1843(id))).pipe(
    Option.flatMap((id) =>
      Option.zipWith(boxOn1843(id), entryById(id), (box, entry) => ({ box, title: entry.title })),
    ),
  );
const boxOn1843 = (id: string): Option.Option<Box> =>
  Option.flatMap(
    Option.flatMap(entryById(id), (entry) => entry.element),
    (element) =>
      Option.map(
        Arr.findFirst(element.placements, (placement) => placement.chart === '1843'),
        (placement) => placement.box,
      ),
  );

/** Where time stands: the year, and the kingdom of the charts it lies in. */
const Readout = (props: { readonly now: () => number; readonly whole: boolean }) => (
  <p class="readout" aria-live="off">
    <span class="readout-year">
      {choose(props.whole, `${readout(CREATION)} to ${readout(END)}`, readout(props.now()))}
    </span>
    <Show when={Option.getOrUndefined(eraAt(props.now()))}>
      {(era) => <span class="readout-era">{era()}</span>}
    </Show>
  </p>
);

/** The records a station announces as their start passes: each by name, whose reckoning, and its scripture. */
const Begins = (props: {
  readonly ids: ReadonlyArray<string>;
  readonly verses: () => Arrival<Words['verses']>;
  readonly again: () => void;
  readonly read: (id: string) => void;
}) => {
  const shown = props.ids.flatMap((id) => Option.toArray(entryById(id)));
  const versed = Arr.findFirst(shown, (entry) => Option.isSome(entry.scripture)).pipe(
    Option.filter(() => shown.length <= 3),
  );
  return (
    <>
      <ul class="begins" data-many={yesNo(shown.length > 3)}>
        <For each={shown}>
          {(entry, index) => (
            <li style={{ '--i': String(index()) }}>
              <button
                type="button"
                class="begin"
                data-id={entry.id}
                data-hand={entry.hand}
                onClick={() => props.read(entry.id)}
              >
                <span class="hand-mark" data-hand={entry.hand} aria-hidden="true" />
                <span class="begin-title">{entry.title}</span>
                <span class="begin-who">
                  {entry.whose}
                  <Show when={Option.getOrUndefined(entry.scripture)}>
                    {(ref) => <span class="begin-ref"> · {ref()}</span>}
                  </Show>
                </span>
              </button>
            </li>
          )}
        </For>
      </ul>
      <Show when={Option.getOrUndefined(versed)}>
        {(entry) => (
          <Awaited what="the verse" arrival={props.verses()} again={props.again}>
            {(verses) => (
              <Show when={verses()[entry().id]}>{(verse) => <Verse scripture={verse()} />}</Show>
            )}
          </Awaited>
        )}
      </Show>
    </>
  );
};

/** One station of the journey, held at the top of the stage while time stands there. */
const StationView = (props: {
  readonly station: Station;
  readonly index: number;
  readonly now: () => number;
  readonly ref: (el: HTMLElement) => void;
  readonly read: (id: string) => void;
  readonly back: () => void;
  readonly next: () => void;
  readonly explore: () => void;
}) => {
  const station = props.station;
  const step = Option.getOrUndefined(station.step);
  const registry = useRegistry();
  const words = useAtomValue(() => journeyWords);
  const arrival = createMemo(() => arrivalOf(words(), Option.some));
  const again = () => registry.refresh(journeyWords);
  const blocksOf = (id: string) =>
    arrivalOf(words(), (all) => Option.fromUndefinedOr(all.steps[id]));
  const crop = Option.orElse(
    Option.flatMap(station.step, (found) => Option.fromUndefinedOr(found.detail)),
    () => Option.map(cropOf(station.ids), (found) => ({ ...found, element: '' })),
  );
  return (
    <section
      class="scene"
      ref={props.ref}
      data-active="yes"
      data-kind={station.kind}
      data-station={station.id}
      data-end={yesNo(step?.end === true)}
      data-awaits
      aria-busy={busyOf(arrival())}
      aria-label={readout(station.t)}
    >
      <div class="scene-body" aria-live="polite">
        <div class="scene-words">
          <Readout now={props.now} whole={station.kind === 'whole'} />
          <Show when={station.kind === 'whole'}>
            <h2 class="scene-heading opening-q">How long?</h2>
            <Awaited what="the answer" arrival={arrival()} again={again}>
              {(all) => <Verse scripture={all().answer} />}
            </Awaited>
          </Show>
          <Show when={station.kind === 'begins'}>
            <Begins
              ids={station.ids}
              verses={() => arrivalOf(words(), (all) => Option.some(all.verses))}
              again={again}
              read={props.read}
            />
          </Show>
          <Show when={step}>
            {(shown) => (
              <>
                <h2 class="scene-heading">{shown().heading}</h2>
                <Awaited what="the words" arrival={blocksOf(shown().id)} again={again}>
                  {(blocks) => (
                    <For each={blocks().filter((block) => block.kind !== 'calc')}>
                      {(block) => <BlockView block={block} />}
                    </For>
                  )}
                </Awaited>
              </>
            )}
          </Show>
        </div>
        <div class="scene-sum">
          <Show when={step}>
            {(shown) => (
              <For
                each={Option.getOrElse(arrived(blocksOf(shown().id)), () => []).filter(
                  (block) => block.kind === 'calc',
                )}
              >
                {(block) => <BlockView block={block} />}
              </For>
            )}
          </Show>
          <Show when={Option.getOrUndefined(crop)}>
            {(found) => <Detail box={found().box} title={found().title} />}
          </Show>
        </div>
        <div class="scene-actions">
          <Show when={props.index > 0}>
            <button type="button" class="ctl" onClick={() => props.back()}>
              Back
            </button>
          </Show>
          <Show when={step}>
            {(shown) => (
              <button type="button" class="ctl" onClick={() => props.read(shown().record)}>
                Read the record
              </button>
            )}
          </Show>
          <Show
            when={step?.end !== true}
            fallback={
              <button type="button" class="ctl ctl-strong" onClick={() => props.next()}>
                What is to come
              </button>
            }
          >
            <button type="button" class="ctl ctl-strong" onClick={() => props.next()}>
              Onward
            </button>
          </Show>
        </div>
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

const GROUP_ORDER: ReadonlyArray<{
  readonly name: string;
  readonly of: (entry: Entry) => boolean;
}> = [
  { name: 'Miller, 1843', of: (entry) => entry.kind === 'period' && entry.hand === 'miller' },
  { name: 'Snow, 1844', of: (entry) => entry.kind === 'period' && entry.hand === 'snow' },
  { name: 'After 1844', of: (entry) => entry.kind === 'period' && entry.hand === 'later' },
  { name: 'Turns, charts and testimonies', of: (entry) => entry.kind === 'witness' },
  {
    name: 'On the charts',
    of: (entry) => Option.exists(entry.element, (element) => element.charts.length > 0),
  },
  {
    name: 'On neither chart',
    of: (entry) => Option.exists(entry.element, (element) => element.charts.length === 0),
  },
  { name: 'Still to come', of: (entry) => entry.kind === 'event' },
  { name: 'Questions', of: (entry) => entry.kind === 'question' },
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

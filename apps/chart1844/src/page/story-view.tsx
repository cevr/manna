import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { For, Show } from '@solidjs/web';
import { Array as Arr, Option } from 'effect';
import { constVoid } from 'effect/Function';
import {
  createEffect,
  createMemo,
  createSignal,
  flush,
  onSettled,
  untrack,
  type Accessor,
} from 'solid-js';

import { Awaited, busyOf } from './arriving.tsx';
import { proofsAnnouncement, storyProofs, type Proof } from './bodies-browser.ts';
import { journey } from './journey.ts';
import { arrivalOf } from './loader.ts';
import { entryById, pastTheRule } from './records.ts';
import { mountStage, type Stage } from './stage.ts';
import {
  BAND,
  chapterModel,
  inkOf,
  NAV,
  offAxis,
  dragOf,
  restsOf,
  RESTING,
  stationAtScroll,
  stripTop,
  sweepOf,
  stationIndex,
  stationOf,
  stations,
  storyLayout,
  storyMotion,
  type ChapterModel,
  type StoryRect,
} from './story.ts';
import { yearLabel } from '@manna/reckonings/time';
import { Procession } from './to-come.tsx';
import type { ChartState } from './url.ts';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Keys that move the story one station, or to its ends. */
const KEYS = new Map([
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

const LAST = stations.length - 1;

/** One of two values: the first when `on`, else the second. */
const pick = <A,>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};
const yesNo = (on: boolean) => pick(on, 'yes', 'no');
const trueFalse = (on: boolean): 'true' | 'false' => pick(on, 'true', 'false');

const boxStyle = (rect: StoryRect) => ({
  left: `${String(rect.x)}px`,
  top: `${String(rect.y)}px`,
  width: `${String(rect.w)}px`,
  height: `${String(rect.h)}px`,
});

/** One proof as the page shows it: a quotation with its author, reference and year, or Scripture with its reference. */
const ProofView = (props: { readonly proof: Proof }) => {
  const proof = props.proof;
  if (proof.kind === 'scripture')
    return (
      <figure class="verse proof-scripture">
        <blockquote>{proof.scripture.text}</blockquote>
        <figcaption>
          <span class="ref">{proof.scripture.ref}</span>
        </figcaption>
      </figure>
    );
  return (
    <figure class="cite proof-quote">
      <blockquote>{proof.quote.text}</blockquote>
      <figcaption>
        <span class="proof-by">{proof.quote.by}</span>
        <span class="ref">{proof.quote.ref}</span>
        <Show when={proof.quote.year}>
          {(year) => <span class="proof-year">{String(year())}</span>}
        </Show>
      </figcaption>
    </figure>
  );
};

/** The proofs of one sentence, fetched with the rest of the story's when the first is opened. */
const Proofs = (props: { readonly chapter: string; readonly line: number }) => {
  const registry = useRegistry();
  const file = useAtomValue(() => storyProofs);
  const arrival = () =>
    arrivalOf(file(), (proofs) => Option.fromUndefinedOr(proofs[props.chapter]?.[props.line]));
  return (
    <div class="proofs" data-awaits aria-busy={busyOf(arrival())}>
      <Awaited what="the proof" arrival={arrival()} again={() => registry.refresh(storyProofs)}>
        {(proofs) => <For each={proofs()}>{(proof) => <ProofView proof={proof} />}</For>}
      </Awaited>
    </div>
  );
};

/** The mark a sentence's proofs open under. */
const ProofTap = (props: {
  readonly chapter: string;
  readonly line: number;
  readonly asked: () => void;
}) => {
  const [opened, setOpened] = createSignal(false);
  return (
    <details
      class="proof"
      onToggle={(event) => {
        if (!event.currentTarget.open) return;
        setOpened(true);
        props.asked();
      }}
    >
      <summary class="proof-tap">{NAV.proof}</summary>
      <Show when={opened()}>
        <Proofs chapter={props.chapter} line={props.line} />
      </Show>
    </details>
  );
};

const ProofsSaid = () => {
  const words = useAtomValue(() => proofsAnnouncement);
  return <>{words()}</>;
};

/** A chapter of the story: its years (or before the earth), its title, and each sentence with its proof a tap away. */
const ChapterView = (props: {
  readonly model: ChapterModel;
  readonly asked: () => void;
  readonly ref: (el: HTMLElement) => void;
}) => (
  <section
    class="story-station chapter"
    data-station={props.model.id}
    data-before={yesNo(props.model.before)}
    aria-labelledby={`chapter-${props.model.id}`}
    ref={props.ref}
  >
    <div class="chapter-body">
      <p class="chapter-when">{props.model.when}</p>
      <h2 class="chapter-title" id={`chapter-${props.model.id}`}>
        {props.model.title}
      </h2>
      <ol class="said">
        <For each={props.model.said}>
          {(said, line) => (
            <li class="said-line" data-why={yesNo(said.why)}>
              <Show when={said.why}>
                <span class="why-mark">{NAV.why}</span>
              </Show>
              <p class="said-text">{said.text}</p>
              <Show when={said.proved}>
                <ProofTap chapter={props.model.id} line={line()} asked={props.asked} />
              </Show>
            </li>
          )}
        </For>
      </ol>
    </div>
  </section>
);

/**
 * The story the page opens on: a title screen, then one chapter a station as the reader scrolls, oldest first,
 * the chart beside it (a strip above it on a narrow screen) lighting what the chapter lights and marking its
 * year, and at its end the events to come. Each station is its own link.
 */
export const Story = (props: {
  readonly query: Accessor<ChartState>;
  readonly write: (patch: Partial<ChartState>) => void;
}) => {
  const motion = storyMotion(reduced());
  const [size, setSize] = createSignal({ w: window.innerWidth, h: window.innerHeight });
  const [open, setOpen] = createSignal(false);
  const laid = createMemo(() => storyLayout(size().w, size().h, open()));
  const [current, setCurrent] = createSignal(stationIndex(untrack(props.query).chapter));
  const [contentsOpen, setContentsOpen] = createSignal(false);
  const [asked, setAsked] = createSignal(false);
  const [stage, setStage] = createSignal<Option.Option<Stage>>(Option.none());
  const station = createMemo(() => stationOf(current()));
  const [shift, setShift] = createSignal(Option.none<number>());
  const stageBox = createMemo(() => {
    const box = laid().stage;
    if (laid().kind === 'beside') return box;
    return { ...box, y: Option.getOrElse(shift(), () => box.y) };
  });
  let host = Option.none<HTMLDivElement>();
  let root = Option.none<HTMLDivElement>();
  let scroller = Option.none<HTMLDivElement>();
  let mark = Option.none<HTMLDivElement>();
  const sections: Array<HTMLElement> = [];
  let aimed = -1;
  let follower = 0;
  let pending = 0;

  const topOf = (index: number) =>
    Option.match(Arr.get(sections, index), { onNone: () => 0, onSome: (el) => el.offsetTop });

  const record = (index: number) => {
    const id = stationOf(index).id;
    if (untrack(props.query).chapter !== id) props.write({ chapter: id });
  };

  let sweep = RESTING;
  let turning = false;
  let press = Option.none<{
    readonly y: number;
    readonly from: number;
    readonly drag: boolean;
  }>();

  const goTo = (index: number, behavior: ScrollBehavior = motion.scroll) => {
    const to = Math.min(LAST, Math.max(0, index));
    aimed = to;
    turning = behavior === 'smooth' && to !== untrack(current);
    setCurrent(to);
    record(to);
    for (const el of Option.toArray(scroller)) {
      if (Math.abs(el.scrollTop - topOf(to)) < 1) aimed = -1;
      el.scrollTo({ top: topOf(to), behavior });
    }
  };

  const lit = (made: Stage) =>
    untrack(station).lights.flatMap((id) =>
      Option.toArray(Option.flatMap(entryById(id), (entry) => entry.span)).map(
        (span) => made.locate(span.start, id).y,
      ),
    );

  const placeMark = (made: Stage) => {
    const now = untrack(laid);
    if (now.kind === 'strip')
      setShift(Option.some(stripTop(now.chart.h - BAND, now.stage.h, lit(made))));
    for (const el of Option.toArray(mark)) {
      const t = untrack(station).t;
      el.dataset['shown'] = yesNo(Option.isSome(t));
      for (const at of Option.toArray(t)) {
        const x = Math.round(made.locate(at).x);
        el.style.transform = `translateX(${String(x)}px)`;
        for (const year of Option.toArray(
          Option.fromNullishOr(el.querySelector<HTMLElement>('.story-mark-year')),
        )) {
          year.textContent = yearLabel(at);
          const w = year.offsetWidth;
          const room = untrack(laid).chart.w;
          year.style.left = `${String(Math.round(Math.min(room - 4 - x - w, Math.max(4 - x, -w / 2))))}px`;
        }
      }
    }
  };

  const follow = (made: Stage) => {
    cancelAnimationFrame(follower);
    const step = () => {
      placeMark(made);
      follower = 0;
      if (!made.still()) follower = requestAnimationFrame(step);
    };
    follower = requestAnimationFrame(step);
  };

  const onScroll = () => {
    if (pending !== 0) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      for (const el of Option.toArray(scroller)) {
        const at = stationAtScroll(
          sections.map((section) => section.offsetTop),
          el.scrollTop,
          el.clientHeight,
        );
        if (aimed >= 0 && at !== aimed) return;
        aimed = -1;
        if (at !== untrack(current)) setCurrent(at);
        record(at);
      }
    });
  };

  /** Where the current chapter may rest: from its top to where its last line meets the window's foot. */
  const restOf = (el: HTMLElement) =>
    Option.getOrElse(
      Arr.get(
        restsOf(
          sections.map((section) => section.offsetTop),
          sections.map((section) => section.offsetHeight),
          el.clientHeight,
        ),
        untrack(current),
      ),
      () => ({ top: 0, bottom: 0 }),
    );

  /** Whether an event belongs to a part that scrolls on its own: the contents. */
  const ownScroll = (event: Event) =>
    event.target instanceof Element &&
    Option.isSome(Option.fromNullishOr(event.target.closest('.contents')));

  /** The one finger of a touch event, if one alone is down. */
  const oneFinger = (touches: TouchList) =>
    Option.fromNullishOr(touches.item(0)).pipe(Option.filter(() => touches.length === 1));

  const onWheel = (event: WheelEvent) => {
    if (ownScroll(event) || event.ctrlKey || event.metaKey) return;
    for (const el of Option.toArray(scroller)) {
      event.preventDefault();
      const scale = Option.getOrElse(Arr.get([1, 16, el.clientHeight], event.deltaMode), () => 1);
      const delta =
        pick(Math.abs(event.deltaY) >= Math.abs(event.deltaX), event.deltaY, event.deltaX) * scale;
      const rest = restOf(el);
      const room = Number(!turning) * (pick(delta > 0, rest.bottom, rest.top) - el.scrollTop);
      const next = sweepOf(sweep, event.timeStamp, delta, room);
      sweep = next.sweep;
      if (next.scroll !== 0) {
        aimed = -1;
        el.scrollTop += next.scroll;
      }
      if (next.turn !== 0) goTo(untrack(current) + next.turn);
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    press = Option.none();
    if (ownScroll(event)) return;
    for (const touch of Option.toArray(oneFinger(event.touches)))
      for (const el of Option.toArray(scroller))
        press = Option.some({ y: touch.clientY, from: el.scrollTop, drag: false });
  };

  const onTouchMove = (event: TouchEvent) => {
    for (const from of Option.toArray(press)) {
      const finger = oneFinger(event.touches);
      if (Option.isNone(finger)) press = Option.none();
      for (const touch of Option.toArray(finger)) {
        event.preventDefault();
        const dy = from.y - touch.clientY;
        if (!from.drag && Math.abs(dy) < 6) return;
        press = Option.some({ ...from, drag: true });
        for (const el of Option.toArray(scroller).filter(() => !turning)) {
          const rest = restOf(el);
          aimed = -1;
          el.scrollTop = dragOf(from.from, dy, rest.top, rest.bottom).scroll;
        }
      }
    }
  };

  const onTouchEnd = (event: TouchEvent) => {
    for (const from of Option.toArray(press)) {
      press = Option.none();
      if (!from.drag || turning) return;
      for (const touch of Option.toArray(Option.fromNullishOr(event.changedTouches.item(0))))
        for (const el of Option.toArray(scroller)) {
          const rest = restOf(el);
          const turn = dragOf(from.from, from.y - touch.clientY, rest.top, rest.bottom).turn;
          if (turn !== 0) goTo(untrack(current) + turn);
        }
    }
  };

  /** A scroll that comes to rest between two chapters (a dragged scrollbar) settles on the nearer. */
  const onScrollEnd = () => {
    turning = false;
    for (const el of Option.toArray(scroller)) {
      if (aimed >= 0) return;
      const rest = restOf(el);
      if (el.scrollTop >= rest.top - 2 && el.scrollTop <= rest.bottom + 2) return;
      goTo(untrack(current));
    }
  };

  const onKey = (event: KeyboardEvent) => {
    const target = event.target;
    const busy =
      target instanceof Element &&
      Option.isSome(
        Option.fromNullishOr(target.closest('summary, button, a, input, textarea, .contents')),
      );
    if (busy || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'Escape') {
      setContentsOpen(false);
      return;
    }
    for (const by of Option.toArray(Option.fromUndefinedOr(KEYS.get(event.key)))) {
      event.preventDefault();
      if (by === -Infinity) goTo(0);
      else if (by === Infinity) goTo(LAST);
      else goTo(untrack(current) + by);
    }
  };

  const explore = () => props.write({ view: 'scroll', chapter: stationOf(untrack(current)).id });

  onSettled(() => {
    let gone = false;
    const onResize = () => {
      for (const el of Option.toArray(root)) setSize({ w: el.clientWidth, h: el.clientHeight });
    };
    onResize();
    flush();
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    for (const el of Option.toArray(scroller)) {
      el.scrollTop = topOf(untrack(current));
      el.addEventListener('scroll', onScroll, { passive: true });
      el.addEventListener('scrollend', onScrollEnd);
    }
    for (const el of Option.toArray(root)) {
      el.addEventListener('wheel', onWheel, { passive: false, capture: true });
      el.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
      el.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
      el.addEventListener('touchend', onTouchEnd, { capture: true });
      el.addEventListener('touchcancel', onTouchEnd, { capture: true });
    }
    const watch = new ResizeObserver(() => {
      for (const made of Option.toArray(untrack(stage))) follow(made);
    });
    for (const into of Option.toArray(host)) {
      watch.observe(into);
      void mountStage(
        into,
        {
          draw: untrack(props.query).draw,
          reduced: reduced(),
          view: 'scroll',
          past: pastTheRule.text,
          pastRef: pastTheRule.ref,
        },
        {
          select: (id) => props.write({ view: 'scroll', at: id, depth: 'line' }),
          turned: constVoid,
        },
      ).then((made) => {
        if (gone) {
          made.destroy();
          return;
        }
        made.interactive(false);
        setStage(Option.some(made));
        Object.assign(window, {
          __chart1844: {
            kind: made.kind,
            reach: () => made.reach(),
            ground: () => made.ground(),
            still: () => made.still(),
            plate: () => '',
          },
        });
      });
    }
    return () => {
      gone = true;
      cancelAnimationFrame(follower);
      cancelAnimationFrame(pending);
      watch.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKey);
      for (const el of Option.toArray(scroller)) {
        el.removeEventListener('scroll', onScroll);
        el.removeEventListener('scrollend', onScrollEnd);
      }
      for (const el of Option.toArray(root)) {
        el.removeEventListener('wheel', onWheel, { capture: true });
        el.removeEventListener('touchstart', onTouchStart, { capture: true });
        el.removeEventListener('touchmove', onTouchMove, { capture: true });
        el.removeEventListener('touchend', onTouchEnd, { capture: true });
        el.removeEventListener('touchcancel', onTouchEnd, { capture: true });
      }
      for (const made of Option.toArray(untrack(stage))) made.destroy();
    };
  });

  createEffect(
    () => props.query().chapter,
    (id) => {
      const at = stationIndex(id);
      if (at !== untrack(current)) goTo(at);
    },
  );

  createEffect(
    () => ({ made: stage(), at: station() }),
    ({ made, at }) => {
      for (const shown of Option.toArray(made)) {
        shown.focus(at.focus);
        if (motion.inkIn) for (const id of Option.toArray(inkOf(at))) shown.trace(id);
        follow(shown);
      }
    },
  );

  return (
    <div
      class="story"
      ref={(el) => (root = Option.some(el))}
      data-station={station().id || 'title'}
      data-kind={station().kind}
      data-layout={laid().kind}
      data-off-axis={yesNo(offAxis(station()))}
      data-open={yesNo(open())}
      data-motion={yesNo(motion.fade)}
    >
      <header class="masthead story-head">
        <h1 class="title">
          <span class="title-q">How long?</span>
          <span class="title-sub">The prophetic periods to 1844</span>
        </h1>
        <nav class="controls" aria-label="The story">
          <button
            type="button"
            class="ctl"
            aria-expanded={trueFalse(contentsOpen())}
            onClick={() => setContentsOpen(!contentsOpen())}
          >
            {NAV.contents}
          </button>
          <button type="button" class="ctl ctl-strong story-explore" onClick={explore}>
            {NAV.explore}
          </button>
        </nav>
      </header>

      <div
        class="story-chart"
        style={boxStyle(laid().chart)}
        role="group"
        aria-label="The chart of the prophetic periods, creation to 1844"
      >
        <div class="story-window">
          <div
            class="stage story-stage"
            style={boxStyle(stageBox())}
            ref={(el) => (host = Option.some(el))}
          />
        </div>
        <div
          class="story-mark"
          aria-hidden="true"
          data-shown="no"
          ref={(el) => (mark = Option.some(el))}
        >
          <span class="story-mark-year" />
        </div>
      </div>

      <div class="story-words" style={boxStyle(laid().text)}>
        <Show when={laid().kind === 'strip'}>
          <button
            type="button"
            class="ctl strip-toggle"
            aria-expanded={trueFalse(open())}
            onClick={() => {
              setOpen(!open());
              for (const made of Option.toArray(untrack(stage))) follow(made);
            }}
          >
            {pick(open(), NAV.shut, NAV.open)}
          </button>
        </Show>
        <div
          class="story-text"
          tabindex="0"
          style={{ '--read': `${String(laid().font)}px`, '--column': `${String(laid().column)}px` }}
          ref={(el) => (scroller = Option.some(el))}
        >
          <section
            class="story-station story-title"
            data-station="title"
            ref={(el) => (sections[0] = el)}
          >
            <div class="story-title-body">
              <h2 class="story-name">How long?</h2>
              <p class="story-sub">The prophetic periods to 1844</p>
              <p class="story-begin">{NAV.begin}</p>
            </div>
          </section>
          <For each={stations.slice(1, -1)}>
            {(each, index) => (
              <Show when={Option.getOrUndefined(each.chapter)}>
                {(chapter) => (
                  <ChapterView
                    model={chapterModel(chapter())}
                    asked={() => setAsked(true)}
                    ref={(el) => (sections[index() + 1] = el)}
                  />
                )}
              </Show>
            )}
          </For>
          <section
            class="story-station story-to-come"
            data-station="to-come"
            ref={(el) => (sections[LAST] = el)}
          >
            <Procession
              open=""
              read={(id) =>
                props.write({
                  view: 'scroll',
                  step: journey.stations.length - 1,
                  at: id,
                  depth: 'line',
                })
              }
            />
          </section>
        </div>
      </div>

      <p class="sources-status" role="status">
        <Show when={asked()}>
          <ProofsSaid />
        </Show>
      </p>

      <Show when={contentsOpen()}>
        <aside class="index contents" aria-label={NAV.contents}>
          <header class="index-head">
            <h2>{NAV.contents}</h2>
            <button
              type="button"
              class="close"
              aria-label={NAV.close}
              onClick={() => setContentsOpen(false)}
            >
              ×
            </button>
          </header>
          <ol class="skips">
            <For each={stations.slice(1)}>
              {(each, index) => (
                <li>
                  <button
                    type="button"
                    class="index-item"
                    data-station={each.id}
                    data-before={yesNo(each.kind === 'chapter' && offAxis(each))}
                    onClick={() => {
                      setContentsOpen(false);
                      goTo(index() + 1);
                    }}
                  >
                    <span class="skip-year">
                      {Option.getOrElse(each.years, () => {
                        if (each.kind === 'chapter') return NAV.before;
                        return '';
                      })}
                    </span>
                    <span class="index-title">
                      {Option.match(each.chapter, {
                        onNone: () => NAV.toCome,
                        onSome: (chapter) => chapter.title,
                      })}
                    </span>
                  </button>
                </li>
              )}
            </For>
          </ol>
        </aside>
      </Show>
    </div>
  );
};

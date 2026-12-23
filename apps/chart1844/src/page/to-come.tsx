import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createEffect, createSignal, onSettled } from 'solid-js';

import { drawn } from '../records/drawn.ts';
import type { BoxAt, DrawnEvent, DrawnGroup, DrawnKnot } from '../records/drawn-types.ts';
import { PlaceMap } from './place-map.tsx';
import { pastTheRule } from './records.ts';

const { braid } = drawn;

/** Where the reader looks along the braid, as a share of what is shown of it, from its start to its end, and how far to each side of it an event is in view. */
const LOOKS = { from: 0.5, to: 0.9, reach: 230 } as const;

/** Where each strand runs down a phone, across the rail, and where they meet. */
const RAIL = { heaven: 6, church: 18, world: 30, satan: 42 } as const;
const MEET = 24;

const px = (value: number) => `${String(value)}px`;

const placeAt = (box: BoxAt) => ({
  '--x': px(box.x),
  '--y': px(box.y),
  '--w': px(box.w),
  '--h': px(box.h),
});

const rowsOf = (each: { readonly row: number; readonly to: number }) => ({
  'grid-row': `${String(each.row)} / ${String(each.to + 1)}`,
});

const BARS = Math.max(
  0,
  ...braid.events.filter(({ runs }) => runs.length > 0).map((event) => event.slot + 1),
);

const nameOf = (line: DrawnEvent['lines'][number]) =>
  braid.strands.filter((strand) => strand.line === line).map((strand) => strand.name);

const behaviorOf = (): ScrollBehavior => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 'auto';
  return 'smooth';
};

/** One event to come: its name, the strands it is on, what the pioneers differ on, and the questions asked from it. */
const StationOf = (props: {
  readonly event: DrawnEvent;
  readonly open: string;
  readonly read: (id: string) => void;
}) => (
  <li
    class="station"
    data-open={String(props.open === props.event.id)}
    data-runs={String(props.event.holds)}
    data-passes={String(props.event.passes)}
    style={rowsOf({ row: props.event.row, to: props.event.row })}
  >
    <Show when={props.event.holds}>
      <span
        class="station-bar"
        aria-hidden="true"
        data-line={props.event.lines[0]}
        style={placeAt(props.event.box)}
        onClick={() => props.read(props.event.id)}
      />
    </Show>
    <button
      type="button"
      class="station-btn"
      data-id={props.event.id}
      data-line={props.event.lines[0]}
      aria-describedby={`on-${props.event.id}`}
      style={placeAt({ ...props.event.box, w: props.event.head })}
      onClick={() => props.read(props.event.id)}
    >
      <span class="station-title">{props.event.name}</span>
      <span class="station-lines" id={`on-${props.event.id}`} aria-hidden="true">
        {props.event.lines.flatMap(nameOf).join(' · ')}
      </span>
      <Show when={props.event.differs !== ''}>
        <span class="station-differs">the pioneers differ: {props.event.differs}</span>
      </Show>
    </button>
    <Show when={props.event.noteBox}>
      {(box) => (
        <p class="station-note" style={placeAt(box())}>
          {props.event.note}
        </p>
      )}
    </Show>
    <Show when={props.event.askedBox}>
      {(box) => (
        <div class="asked" style={placeAt(box())}>
          <p class="asked-head">What did they say about…</p>
          <For each={props.event.asked}>
            {(question) => (
              <button
                type="button"
                class="asked-btn"
                data-id={question.id}
                onClick={() => props.read(question.id)}
              >
                {question.question}
              </button>
            )}
          </For>
        </div>
      )}
    </Show>
  </li>
);

/** What the bearings say of events side by side, read before the first of them. */
const WordsOver = (props: { readonly group: DrawnGroup }) => (
  <li
    class="abreast-words"
    style={{
      ...rowsOf({ row: props.group.row, to: props.group.row }),
      ...placeAt(props.group.wordsBox),
    }}
  >
    {props.group.words}
  </li>
);

/** The four strands across, from the rule at 1844 through every event on them and into the knots. */
const Strands = () => (
  <svg
    class="strands"
    width={braid.width}
    height={braid.height}
    viewBox={`0 0 ${String(braid.width)} ${String(braid.height)}`}
    aria-hidden="true"
  >
    <path class="braid-rule" d={`M70 0V${String(braid.height)}M76 0V${String(braid.height)}`} />
    <text class="braid-1844" x="62" y="26" text-anchor="end">
      1844
    </text>
    <For each={braid.strands}>
      {(strand) => (
        <>
          <path class="strand" data-line={strand.line} d={strand.path} />
          <text class="strand-name" data-line={strand.line} x="88" y={strand.y - 10}>
            {strand.name}
          </text>
        </>
      )}
    </For>
    <For each={braid.threads}>{(path) => <path class="knot-thread" d={path} />}</For>
    <For each={braid.knots}>
      {(knot) => (
        <>
          <ellipse class="knot" cx={knot.x} cy={knot.y} rx="13" ry="36" />
          <text class="knot-name" x={knot.x} y={knot.nameY} text-anchor="middle">
            {knot.name}
          </text>
        </>
      )}
    </For>
  </svg>
);

const knotAt = (row: number) =>
  Option.fromUndefinedOr(braid.knots.find((knot) => knot.row === row));

/** A strand's piece of one row down a phone: straight, or drawn into the row's knot, or stopping at its last event. */
const railPath = (x: number, joins: boolean, ends: boolean) => {
  if (joins)
    return `M${String(x)} 0C${String(x)} 30 ${String(MEET)} 25 ${String(MEET)} 50S${String(x)} 70 ${String(x)} 100`;
  if (ends) return `M${String(x)} 0V50`;
  return `M${String(x)} 0V100`;
};

const joinsAt = (knot: Option.Option<DrawnKnot>, line: DrawnEvent['lines'][number]) =>
  Option.exists(knot, (each) => each.joins.includes(line));

/** The strands down a phone, row by row beside the events, a dot where an event is on one. */
const Rails = () => (
  <>
    <For each={Array.from({ length: braid.rows }, (_, at) => at + 1)}>
      {(row) => (
        <span class="rail" style={rowsOf({ row, to: row })} aria-hidden="true">
          <svg viewBox="0 0 50 100" preserveAspectRatio="none">
            <For each={braid.strands.filter((strand) => strand.ends >= row)}>
              {(strand) => (
                <path
                  class="strand"
                  data-line={strand.line}
                  d={railPath(
                    RAIL[strand.line],
                    joinsAt(knotAt(row), strand.line),
                    strand.ends === row,
                  )}
                />
              )}
            </For>
          </svg>
        </span>
      )}
    </For>
    <For each={braid.events}>
      {(event) => (
        <span
          class="rail-dots"
          style={rowsOf({ row: event.row, to: event.row })}
          aria-hidden="true"
        >
          <Show
            when={Option.getOrUndefined(knotAt(event.row))}
            fallback={
              <For each={event.lines}>
                {(line) => <i data-line={line} style={{ left: px(RAIL[line]) }} />}
              </For>
            }
          >
            <i class="rail-knot" style={{ left: px(MEET) }} />
          </Show>
        </span>
      )}
    </For>
  </>
);

/**
 * Past the rule, the events the pioneers taught were still to come, as a braid and not a timeline:
 * no scale, no years, no lengths. Its places are the build's, from the relations the data states
 * (`src/records/braid.ts`); across a desk it scrolls sideways, and down a phone it reads as a list.
 */
export const Procession = (props: {
  readonly open: string;
  readonly read: (id: string) => void;
}) => {
  const [looks, setLooks] = createSignal(0);
  const [scroller, setScroller] = createSignal(Option.none<HTMLElement>());
  const look = () => {
    for (const el of Option.toArray(scroller())) {
      const along = el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth);
      setLooks(el.scrollLeft + el.clientWidth * (LOOKS.from + (LOOKS.to - LOOKS.from) * along));
    }
  };
  onSettled(() => {
    look();
    addEventListener('resize', look);
    return () => removeEventListener('resize', look);
  });
  const opened = () =>
    Option.fromUndefinedOr(braid.events.find((event) => event.id === props.open));
  createEffect(
    () => ({ event: opened(), el: scroller() }),
    ({ event, el }) => {
      for (const { box } of Option.toArray(event))
        for (const each of Option.toArray(el)) {
          const { scrollLeft: from, clientWidth: wide } = each;
          if (box.x >= from && box.x + Math.min(box.w, wide) <= from + wide) continue;
          each.scrollTo({ left: box.x - wide * 0.2, behavior: behaviorOf() });
        }
    },
  );
  const inView = () =>
    Option.match(opened(), {
      onNone: () =>
        braid.events.filter(({ box }) => Math.abs(box.x + box.w / 2 - looks()) < LOOKS.reach),
      onSome: (event) => [event],
    });
  const placed = () => inView().filter((event) => event.placed);
  return (
    <section class="procession" aria-labelledby="to-come-head" data-cover>
      <div class="procession-lay">
        <header class="procession-head">
          <p class="procession-verse">
            “{pastTheRule.text}” <span class="ref">{pastTheRule.ref}</span>
          </p>
          <h2 id="to-come-head">What is to come</h2>
          <p class="procession-how">
            Four strands leave the 1844 rule. They part where events run side by side and meet at
            two knots: the close of probation, and the coming of Christ. A strand from one event to
            another means before. An event with others within it is a bar beside them, and beside no
            event that is not within it; where it ends past them is not stated. What the pioneers
            differ on stands in red
            <span class="procession-across">
              , and a red dotted line joins an event to a knot they place it differently against
            </span>
            . A strand passes a knot by where no order to it is stated, or to reach an event within
            it.{' '}
            <span class="procession-down">
              Down the page the events stand in the order they are read. A dot marks the strands an
              event is on, and a bar at the side, broken where an event is not within it, the events
              within one.{' '}
            </span>
            The lengths mean nothing: no years, no scale.
          </p>
        </header>
        <div class="corner-map">
          <PlaceMap events={placed()} />
        </div>
        <div
          class="braid"
          tabindex="0"
          role="group"
          aria-label="The four strands, from 1844 on"
          ref={(el: HTMLElement) => {
            setScroller(Option.some(el));
          }}
          onScroll={look}
        >
          <div
            class="braid-track"
            style={{
              '--wide': px(braid.width),
              '--tall': px(braid.height),
              '--bars': String(BARS),
            }}
          >
            <Strands />
            <Rails />
            <For each={braid.groups}>
              {(group) => (
                <div
                  class="abreast"
                  aria-hidden="true"
                  style={{ ...rowsOf(group), ...placeAt(group.frame) }}
                />
              )}
            </For>
            <For each={braid.events}>
              {(event) => (
                <For each={event.runs}>
                  {(run) => (
                    <span
                      class="runs-on"
                      aria-hidden="true"
                      data-id={event.id}
                      data-line={event.lines[0]}
                      style={{ ...rowsOf(run), '--slot': String(event.slot) }}
                    />
                  )}
                </For>
              )}
            </For>
            <ol class="stations" role="list">
              <For each={braid.events}>
                {(event) => (
                  <>
                    <For each={braid.groups.filter((group) => group.first === event.id)}>
                      {(group) => <WordsOver group={group} />}
                    </For>
                    <StationOf event={event} open={props.open} read={props.read} />
                  </>
                )}
              </For>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

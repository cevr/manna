import { Array as Arr, Option } from 'effect';

import { story } from '../data/index.ts';
import type { Quote, Scripture, StoryChapter } from '../schema.ts';
import { entryById, workOf } from './records.ts';
import type { Focus } from './stage.ts';
import { CREATION, END, instant, yearLabel } from './time.ts';

/** What a station of the story is: the title screen, a chapter, or the events to come past the rule. */
export type StoryKind = 'title' | 'chapter' | 'to-come';

/**
 * A station of the story, one a screen as the reader scrolls: its chapter, the year it stands at (none before
 * the earth, and none past the rule), the records it lights, and where the chart looks.
 */
export interface StoryStation {
  readonly id: string;
  readonly kind: StoryKind;
  readonly chapter: Option.Option<StoryChapter>;
  readonly t: Option.Option<number>;
  readonly years: Option.Option<string>;
  readonly lights: ReadonlyArray<string>;
  readonly focus: Focus;
}

/** The id the events to come stand at in a link. */
export const TO_COME_ID = 'to-come';

/** The words of the page itself, never of the story: its controls and marks. */
export const NAV = {
  why: 'Why',
  proof: 'The proof',
  before: 'Before the earth',
  explore: 'Explore the chart',
  backLabel: 'Back to the story',
  contents: 'Contents',
  close: 'Close the list',
  open: 'Open the chart',
  shut: 'Close the chart',
  begin: 'Scroll to begin',
  toCome: 'What is to come',
} as const;

/** The highlight that lights nothing on the chart: every line quiet. */
export const QUIET = 'quiet';

const WHOLE: Focus = { from: CREATION, to: END, highlight: [] };

const instantOf = (at: NonNullable<StoryChapter['at']>['start']) =>
  Math.min(END, instant({ year: at.year, era: at.era }));

/** The years a chapter stands at, as the page names them: one year, or a span from its start to its end. */
export const yearsOf = (chapter: StoryChapter): Option.Option<string> =>
  Option.map(Option.fromUndefinedOr(chapter.at), (at) =>
    Option.match(Option.fromUndefinedOr(at.end), {
      onNone: () => yearLabel(instantOf(at.start)),
      onSome: (end) => `${yearLabel(instantOf(at.start))} to ${yearLabel(instantOf(end))}`,
    }),
  );

/**
 * Where the chart looks for a dated chapter: from the earliest to the latest of its own years and the spans of
 * the lines it lights, a twentieth wider each side, within creation and 1844.
 */
export const frameOfChapter = (chapter: StoryChapter): Focus =>
  Option.match(Option.fromUndefinedOr(chapter.at), {
    onNone: () => ({ ...WHOLE, highlight: [QUIET] }),
    onSome: (at) => {
      const own = [
        instantOf(at.start),
        ...Option.toArray(Option.fromUndefinedOr(at.end)).map(instantOf),
      ];
      const spans = chapter.lights.flatMap((id) =>
        Option.toArray(Option.flatMap(entryById(id), (entry) => entry.span)).flatMap((span) => [
          span.start,
          span.end,
        ]),
      );
      const all = [...own, ...spans];
      const from = Math.min(...all);
      const to = Math.max(...all);
      const pad = Math.max(30, (to - from) * 0.05);
      return {
        from: Math.max(CREATION, from - pad),
        to: Math.min(END, to + pad),
        highlight: Arr.match(chapter.lights, { onEmpty: () => [QUIET], onNonEmpty: (ids) => ids }),
      };
    },
  });

const chapterStation = (chapter: StoryChapter): StoryStation => ({
  id: chapter.id,
  kind: 'chapter',
  chapter: Option.some(chapter),
  t: Option.map(Option.fromUndefinedOr(chapter.at), (at) => instantOf(at.start)),
  years: yearsOf(chapter),
  lights: chapter.lights,
  focus: frameOfChapter(chapter),
});

/** Every station of the story in reading order: the title, each chapter oldest first, then the events to come. */
export const stations: ReadonlyArray<StoryStation> = [
  {
    id: '',
    kind: 'title',
    chapter: Option.none(),
    t: Option.none(),
    years: Option.none(),
    lights: [],
    focus: { ...WHOLE, highlight: [QUIET] },
  },
  ...story.map(chapterStation),
  {
    id: TO_COME_ID,
    kind: 'to-come',
    chapter: Option.none(),
    t: Option.none(),
    years: Option.none(),
    lights: [],
    focus: WHOLE,
  },
];

/** The ids a link can name a station by: the title (empty), each chapter, and the events to come. */
export const STATION_IDS: ReadonlyArray<string> = stations.map((station) => station.id);

/** The station a link names: its index, or the title's for an id the story does not hold. */
export const stationIndex = (id: string): number => Math.max(0, STATION_IDS.indexOf(id));

/** The station at an index, held to the story's ends. */
export const stationOf = (index: number): StoryStation =>
  Option.getOrThrow(Arr.get(stations, Math.min(stations.length - 1, Math.max(0, index))));

/** The chapter a link names; the title and an unknown id read as the first chapter, the story's start. */
export const chapterOf = (id: string): StoryChapter =>
  Option.getOrElse(stationOf(stationIndex(id)).chapter, () => Option.getOrThrow(Arr.head(story)));

/** Whether a station is drawn off the axis: the title, the chapters before the earth, and the events to come. */
export const offAxis = (station: StoryStation): boolean => Option.isNone(station.t);

/** The records a chapter lights on the free chart; none for the title, an unknown id or the events to come. */
export const lightsOf = (id: string): ReadonlyArray<string> => stationOf(stationIndex(id)).lights;

/** The station a scroll position stands at: the last whose top is above two fifths of the screen. */
export const stationAtScroll = (
  tops: ReadonlyArray<number>,
  scrollTop: number,
  height: number,
): number => {
  const line = scrollTop + height * 0.4;
  return Math.max(
    0,
    tops.findLastIndex((top) => top <= line),
  );
};

/**
 * How long the wheel rests, in milliseconds, before its next event starts a new gesture: a notch,
 * or a trackpad's glide with its momentum, is one gesture.
 */
export const GESTURE_REST = 220;

/** How far one gesture must sweep, in pixels, to turn a chapter. */
export const TURN_SWEEP = 40;

/** How far a finger must pull past a chapter's end to turn it, in pixels. */
export const PULL_TURN = 40;

/** One gesture of the wheel so far: when it last moved, how far it swept, and whether it has spent itself. */
export interface Sweep {
  readonly at: number;
  readonly swept: number;
  readonly spent: boolean;
}

/** No gesture yet. */
export const RESTING: Sweep = { at: Number.NEGATIVE_INFINITY, swept: 0, spent: false };

/** What a wheel event does: the gesture so far, how far it scrolls the chapter's text, and the chapters it turns (-1, 0 or 1). */
export interface SweepStep {
  readonly sweep: Sweep;
  readonly scroll: number;
  readonly turn: number;
}

/** Where a finger's drag leaves the words: the scroll inside the chapter, and the chapters it turns (-1, 0 or 1). */
export interface DragStep {
  readonly scroll: number;
  readonly turn: number;
}

/**
 * What one wheel event of `delta` pixels at `at` ms does in the story, given how far the chapter's
 * own text may still scroll its way (`room`, signed like `delta`): it scrolls the text while there
 * is room, else it turns one chapter. A gesture does one or the other, once: what it sweeps after
 * scrolling to the text's end, or after turning, does nothing, so a flick never turns two chapters.
 */
export const sweepOf = (before: Sweep, at: number, delta: number, room: number): SweepStep => {
  const fresh = at - before.at > GESTURE_REST;
  const swept = Number(!fresh) * before.swept + delta;
  const spent = !fresh && before.spent;
  const inside = Math.sign(room) === Math.sign(delta) && Math.abs(room) > 0.5;
  if (inside)
    return {
      sweep: { at, swept: 0, spent: true },
      scroll: Math.sign(delta) * Math.min(Math.abs(delta), Math.abs(room)),
      turn: 0,
    };
  if (spent || Math.abs(swept) < TURN_SWEEP)
    return { sweep: { at, swept, spent }, scroll: 0, turn: 0 };
  return { sweep: { at, swept, spent: true }, scroll: 0, turn: Math.sign(swept) };
};

/**
 * Where a finger's drag of `drag` pixels (positive toward later text) leaves a chapter whose text
 * starts at scroll `top` and may scroll to `bottom`, from `from`: the scroll inside it, and how
 * far the drag pulled past its ends. A pull of `PULL_TURN` or more turns one chapter, however fast.
 */
export const dragOf = (from: number, drag: number, top: number, bottom: number): DragStep => {
  const want = from + drag;
  const scroll = Math.min(Math.max(want, top), Math.max(top, bottom));
  const past = want - scroll;
  return { scroll, turn: Number(Math.abs(past) >= PULL_TURN) * Math.sign(past) };
};

/**
 * The scroll positions a chapter may rest at: from its top to where its last line meets the
 * bottom of the window (`height`), so a tall chapter reads through and a short one rests at its top.
 */
export const restsOf = (
  tops: ReadonlyArray<number>,
  heights: ReadonlyArray<number>,
  height: number,
) =>
  tops.map((top, index) => ({ top, bottom: Math.max(top, top + (heights[index] ?? 0) - height) }));

/** One proof of a sentence: a quotation with its author and reference, or Scripture with its reference. */
export type Proof =
  | {
      readonly kind: 'quote';
      readonly text: string;
      readonly by: string;
      readonly ref: string;
      readonly year: Option.Option<number>;
    }
  | { readonly kind: 'scripture'; readonly text: string; readonly ref: string };

/** A sentence of a chapter as the page shows it: whether it says why, its words, and its proofs. */
export interface Said {
  readonly why: boolean;
  readonly text: string;
  readonly proofs: ReadonlyArray<Proof>;
}

/** A chapter as the page shows it, built from the data alone: its years (or before the earth), title and sentences. */
export interface ChapterModel {
  readonly id: string;
  readonly when: string;
  readonly before: boolean;
  readonly title: string;
  readonly said: ReadonlyArray<Said>;
}

const quoteProof = (quote: Quote): Proof => ({
  kind: 'quote',
  text: quote.text,
  by: quote.by,
  ref: quote.ref,
  year: Option.flatMap(workOf(quote.work), (work) => Option.fromUndefinedOr(work.year)),
});

const scriptureProof = (scripture: Scripture): Proof => ({
  kind: 'scripture',
  text: scripture.text,
  ref: scripture.ref,
});

/** What the page shows of a chapter: nothing the data does not hold, but the mark of a chapter before the earth. */
export const chapterModel = (chapter: StoryChapter): ChapterModel => ({
  id: chapter.id,
  when: Option.getOrElse(yearsOf(chapter), () => NAV.before),
  before: Option.isNone(Option.fromUndefinedOr(chapter.at)),
  title: chapter.title,
  said: chapter.lines.map((line) => ({
    why: line.kind === 'why',
    text: line.text,
    proofs: [...line.quotes.map(quoteProof), ...line.scriptures.map(scriptureProof)],
  })),
});

/** The masthead's height at a screen's width, as the stylesheet sets it. */
export const headOf = (width: number): number => {
  if (width < 760) return 48;
  return 52;
};

/** The width from which the words stand beside the chart; below it they lead and the chart is a strip above. */
export const BESIDE_FROM = 1024;

/** The reading type: its size at each layout, the average width of a letter in it, and the measure it is set to. */
export const READING = {
  beside: 21,
  strip: 19,
  letter: 0.46,
  measure: 62,
  pad: 40,
  padNarrow: 20,
} as const;

/** The band under the story's chart where the year it stands at is marked, clear of every line and name. */
export const BAND = 30;

/** A box on the screen. */
export interface StoryRect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

/** Where the story's chart and words stand at a screen's size, and the measure its words are set to. */
export interface StoryLayout {
  readonly kind: 'beside' | 'strip';
  readonly chart: StoryRect;
  /** The chart's stage within its window above the band: the window itself beside the words; in a strip, the whole room, its middle shown. */
  readonly stage: StoryRect;
  readonly text: StoryRect;
  readonly font: number;
  readonly column: number;
  readonly measure: number;
}

/**
 * The story's layout: from {@link BESIDE_FROM} wide the words stand right of the chart in a column of the
 * reading measure; below it the chart is a strip under the masthead (twice as tall when `open`), a window on
 * the middle of a stage as tall as the screen, so the chart is laid out as on the whole screen, and the words
 * fill the screen beneath it.
 */
export const storyLayout = (width: number, height: number, open = false): StoryLayout => {
  const head = headOf(width);
  const room = height - head;
  if (width >= BESIDE_FROM) {
    const font = READING.beside;
    const column = Math.round(READING.measure * font * READING.letter);
    const w = column + READING.pad * 2;
    return {
      kind: 'beside',
      chart: { x: 0, y: head, w: width - w, h: room },
      stage: { x: 0, y: 0, w: width - w, h: room - BAND },
      text: { x: width - w, y: head, w, h: room },
      font,
      column,
      measure: column / (font * READING.letter),
    };
  }
  const font = READING.strip;
  const share = Option.match(Option.liftPredicate(open, Boolean), {
    onNone: () => 0.3,
    onSome: () => 0.62,
  });
  const strip = Math.round(room * share);
  const column = Math.min(
    Math.round(READING.measure * font * READING.letter),
    width - READING.padNarrow * 2,
  );
  return {
    kind: 'strip',
    chart: { x: 0, y: head, w: width, h: strip },
    stage: { x: 0, y: -Math.round((room - strip) / 2), w: width, h: room },
    text: { x: 0, y: head + strip, w: width, h: room - strip },
    font,
    column,
    measure: column / (font * READING.letter),
  };
};

/**
 * Where a strip's stage stands within its window so the lines a chapter lights are in sight: their middle at the
 * window's middle (the stage's own middle when it lights no line), the stage never pulled clear of the window.
 */
export const stripTop = (window: number, stage: number, ys: ReadonlyArray<number>): number => {
  const middle = Arr.match(ys, {
    onEmpty: () => stage / 2,
    onNonEmpty: (all) => (Math.min(...all) + Math.max(...all)) / 2,
  });
  return Math.round(Math.min(0, Math.max(window - stage, window / 2 - middle)));
};

/** How the story moves: smooth and inked in, or under reduced motion at once with nothing played. */
export interface StoryMotion {
  readonly scroll: 'auto' | 'smooth';
  readonly inkIn: boolean;
  readonly fade: boolean;
}

/** The story's motion: none at all under reduced motion. */
export const storyMotion = (reduced: boolean): StoryMotion => {
  if (reduced) return { scroll: 'auto', inkIn: false, fade: false };
  return { scroll: 'smooth', inkIn: true, fade: true };
};

/** The record a chapter inks in as it arrives: the first it lights that the chart draws as a line. */
export const inkOf = (station: StoryStation): Option.Option<string> =>
  Arr.findFirst(station.lights, (id) =>
    Option.exists(entryById(id), (entry) => Option.isSome(entry.span)),
  );

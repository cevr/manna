import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { Array as Arr, Effect, FileSystem, Option } from 'effect';

import { story } from '@manna/reckonings';
import { proofs as proofsOf } from '@manna/reckonings/records';
import type { Proof } from '@manna/reckonings/words';
import { drawn } from '@manna/reckonings/drawn';
import type { StoryChapter } from '@manna/reckonings';
import { instant } from '@manna/reckonings/time';
import {
  chapterModel,
  dragOf,
  GESTURE_REST,
  inkOf,
  NAV,
  offAxis,
  PULL_TURN,
  RESTING,
  restsOf,
  stationAtScroll,
  stations,
  storyLayout,
  storyMotion,
  sweepOf,
  TO_COME_ID,
  TURN_SWEEP,
  type Sweep,
  type StoryRect,
} from './story.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const css = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    return yield* fs.readFileString(`${import.meta.dir}/styles.css`);
  }).pipe(Effect.provide(BunServices.layer)),
);

const SIZES = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
] as const;

const undated = (chapter: StoryChapter) => Option.isNone(Option.fromUndefinedOr(chapter.at));

const chapters = stations.filter((station) => station.kind === 'chapter');
const dated = chapters.filter((station) => !offAxis(station));

const overlaps = (a: StoryRect, b: StoryRect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** A chapter as the page opens on it. */
const drawnOf = (id: string) =>
  Option.getOrThrow(Arr.findFirst(drawn.story, (chapter) => chapter.id === id));

/** The words and reference of a proof. */
const wordsOf = (proof: Proof) => {
  if (proof.kind === 'quote') return [proof.quote.text, proof.quote.ref];
  return [proof.scripture.text, proof.scripture.ref];
};

describe('the story', () => {
  test('one station a chapter, in the data order, after the title', () => {
    expect(stations[0]?.kind).toBe('title');
    expect(chapters.map((station) => station.id)).toEqual(story.map((chapter) => chapter.id));
  });

  test('the chapters before the earth carry no year and no mark on the axis, and come first', () => {
    const before = story.filter((chapter) => undated(chapter)).map((chapter) => chapter.id);
    expect(before.length).toBeGreaterThan(0);
    expect(chapters.slice(0, before.length).map((station) => station.id)).toEqual(before);
    for (const station of chapters.filter((each) => before.includes(each.id))) {
      expect(Option.isNone(station.t)).toBe(true);
      expect(Option.isNone(station.years)).toBe(true);
      expect(offAxis(station)).toBe(true);
    }
  });

  test('each dated station lights exactly its chapter, stands at its year and frames it', () => {
    for (const station of dated) {
      const chapter = Option.getOrThrow(station.chapter);
      expect(station.lights).toEqual(chapter.lights);
      const at = Option.getOrThrow(Option.fromUndefinedOr(chapter.at));
      const t = Option.getOrThrow(station.t);
      expect(Math.floor(t)).toBe(Math.floor(instant({ year: at.start.year, era: at.start.era })));
      expect(station.focus.from).toBeLessThanOrEqual(t);
      expect(station.focus.to).toBeGreaterThanOrEqual(t);
      expect(station.focus.highlight).toEqual(
        Arr.match(chapter.lights, { onEmpty: () => ['quiet'], onNonEmpty: (ids) => [...ids] }),
      );
    }
  });

  test('the last dated station is 1844, and the events to come follow it', () => {
    const last = dated.at(-1);
    expect(Option.getOrThrow(last?.years ?? Option.none())).toBe('1844');
    const index = stations.findIndex((station) => station.id === last?.id);
    expect(stations.slice(index + 1).map((station) => station.kind)).toEqual(['to-come']);
    expect(stations.at(-1)?.id).toBe(TO_COME_ID);
  });

  test('the years never run backward from one dated station to the next', () => {
    const ts = dated.map((station) => Math.floor(Option.getOrThrow(station.t)));
    expect(ts).toEqual(ts.toSorted((a, b) => a - b));
  });

  test('every line, quotation and Scripture of every chapter is in the chapter shown', () => {
    for (const chapter of story) {
      const shown = chapterModel(drawnOf(chapter.id));
      expect(shown.title).toBe(chapter.title);
      expect(shown.said.map((said) => said.text)).toEqual(chapter.lines.map((line) => line.text));
      chapter.lines.forEach((line, at) => {
        const proofs = proofsOf[chapter.id]?.[at] ?? [];
        expect(shown.said[at]?.proved).toBe(proofs.length > 0);
        expect(shown.said[at]?.why).toBe(line.kind === 'why');
        expect(proofs.filter((proof) => proof.kind === 'quote').map(wordsOf)).toEqual(
          line.quotes.map((quote) => [quote.text, quote.ref]),
        );
        expect(proofs.filter((proof) => proof.kind === 'scripture').map(wordsOf)).toEqual(
          line.scriptures.map((scripture) => [scripture.text, scripture.ref]),
        );
      });
    }
  });

  test('a chapter shown holds no sentence the data lacks, but the words of the page', () => {
    const navWords: ReadonlyArray<string> = Object.values(NAV);
    for (const chapter of story) {
      const shown = chapterModel(drawnOf(chapter.id));
      const held = new Set([
        chapter.title,
        ...chapter.lines.flatMap((line) => [
          line.text,
          ...line.quotes.flatMap((quote) => [quote.text, quote.ref, quote.by]),
          ...line.scriptures.flatMap((scripture) => [scripture.text, scripture.ref]),
        ]),
      ]);
      const words = [
        shown.title,
        ...shown.said.map((said) => said.text),
        ...(proofsOf[chapter.id] ?? []).flat().flatMap((proof) => {
          if (proof.kind === 'quote') return [...wordsOf(proof), proof.quote.by];
          return wordsOf(proof);
        }),
      ];
      expect(words.filter((word) => !held.has(word))).toEqual([]);
      expect(shown.before).toBe(undated(chapter));
      if (shown.before) expect(navWords).toContain(shown.when);
      else
        expect(shown.when).toMatch(
          /^(?:\d+ B\.C\.|A\.D\. \d+|\d{4})(?: to (?:\d+ B\.C\.|A\.D\. \d+|\d{4}))?$/,
        );
    }
  });

  test('a scroll position stands at the station whose top it has passed', () => {
    const tops = [0, 800, 1600, 2400];
    expect(stationAtScroll(tops, 0, 800)).toBe(0);
    expect(stationAtScroll(tops, 500, 800)).toBe(1);
    expect(stationAtScroll(tops, 2400, 800)).toBe(3);
    expect(stationAtScroll(tops, 9999, 800)).toBe(3);
  });

  test('a chapter inks in a line the chart draws, or nothing', () => {
    for (const station of chapters)
      for (const id of Option.toArray(inkOf(station))) expect(station.lights).toContain(id);
  });
});

describe('the story laid out', () => {
  for (const size of SIZES)
    test(`at ${String(size.width)}, the words never lie on the chart, and the chart clips its labels`, () => {
      for (const open of [false, true]) {
        const laid = storyLayout(size.width, size.height, open);
        expect(overlaps(laid.text, laid.chart)).toBe(false);
        expect(laid.text.w).toBeGreaterThan(0);
        expect(laid.chart.h).toBeGreaterThan(0);
        expect(laid.text.x + laid.text.w).toBeLessThanOrEqual(size.width);
        expect(laid.text.y + laid.text.h).toBeLessThanOrEqual(size.height);
      }
      expect(css).toMatch(/\.story-chart\s*\{[^}]*overflow:\s*hidden/);
    });

  test('at 1440 the words stand beside the chart; at 390 they lead and the chart is a strip', () => {
    const desk = storyLayout(1440, 900);
    expect(desk.kind).toBe('beside');
    expect(desk.text.x).toBeGreaterThanOrEqual(desk.chart.x + desk.chart.w);
    const phone = storyLayout(390, 844);
    expect(phone.kind).toBe('strip');
    expect(phone.text.h).toBeGreaterThan(phone.chart.h);
    expect(storyLayout(390, 844, true).chart.h).toBeGreaterThan(phone.chart.h);
  });

  for (const width of [768, 1440])
    test(`at ${String(width)} the reading measure is 45 to 75 letters`, () => {
      const laid = storyLayout(width, 900);
      expect(laid.measure).toBeGreaterThanOrEqual(45);
      expect(laid.measure).toBeLessThanOrEqual(75);
    });

  test('no word of the story is turned', () => {
    const storyRules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((match) =>
      /\.(?:story|chapter|proof|contents)/.test(match[1] ?? ''),
    );
    expect(storyRules.length).toBeGreaterThan(0);
    for (const rule of storyRules) {
      expect(rule[2] ?? '').not.toMatch(/rotate|writing-mode|matrix/);
    }
  });
});

describe('the story under reduced motion', () => {
  test('schedules no animation: no smooth scroll, no ink-in, no fade', () => {
    expect(storyMotion(true)).toEqual({ scroll: 'auto', inkIn: false, fade: false });
    expect(storyMotion(false).inkIn).toBe(true);
  });

  test('the story moves in the stylesheet only where motion is not reduced', () => {
    const calm = css.replaceAll(
      /@media \(prefers-reduced-motion: no-preference\)\s*\{(?:[^{}]*\{[^{}]*\})*\s*\}/g,
      '',
    );
    const moving = [...calm.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(
      (match) =>
        /\.(?:story|chapter|proof|contents)/.test(match[1] ?? '') &&
        /(?:transition|animation)(?:-[a-z]+)?:(?!\s*none)/.test(match[2] ?? ''),
    );
    expect(moving.map((match) => (match[1] ?? '').trim())).toEqual([]);
  });
});

/** Runs wheel events of `delta` px at the times `at` through `sweepOf`, the chapter's own text having `room` px left before each, and sums what they turn and scroll. */
const wheel = (
  events: ReadonlyArray<{ at: number; delta: number }>,
  room: (index: number) => number,
) => {
  let sweep: Sweep = RESTING;
  let turned = 0;
  let scrolled = 0;
  for (const [index, event] of events.entries()) {
    const step = sweepOf(sweep, event.at, event.delta, room(index));
    sweep = step.sweep;
    turned += step.turn;
    scrolled += step.scroll;
  }
  return { turned, scrolled };
};

describe('a wheel gesture in the story', () => {
  test('one notch turns one chapter, either way', () => {
    expect(wheel([{ at: 0, delta: 100 }], () => 0)).toEqual({ turned: 1, scrolled: 0 });
    expect(wheel([{ at: 0, delta: -100 }], () => 0)).toEqual({ turned: -1, scrolled: 0 });
  });

  test('a glide of many small sweeps with its momentum turns one chapter, however far it runs', () => {
    const glide = Array.from({ length: 90 }, (_, k) => ({ at: k * 16, delta: 60 * 0.95 ** k }));
    expect(wheel(glide, () => 0).turned).toBe(1);
  });

  test('a sweep too small to mean a turn turns nothing', () => {
    expect(wheel([{ at: 0, delta: TURN_SWEEP / 2 }], () => 0).turned).toBe(0);
  });

  test('notches apart by more than the rest each turn one chapter', () => {
    const notches = Array.from({ length: 5 }, (_, k) => ({
      at: k * (GESTURE_REST + 40),
      delta: 100,
    }));
    expect(wheel(notches, () => 0).turned).toBe(5);
  });

  test('in a chapter taller than the window the gesture reads on through its text and does not turn', () => {
    const glide = Array.from({ length: 30 }, (_, k) => ({ at: k * 16, delta: 40 }));
    let room = 300;
    const result = wheel(glide, () => {
      const left = room;
      room = Math.max(0, room - 40);
      return left;
    });
    expect(result).toEqual({ turned: 0, scrolled: 300 });
    expect(wheel([{ at: 0, delta: 100 }], () => 30)).toEqual({ turned: 0, scrolled: 30 });
  });
});

describe('a finger in the story', () => {
  test('a drag inside a tall chapter scrolls its text and stops at its ends', () => {
    expect(dragOf(100, 50, 0, 400)).toEqual({ scroll: 150, turn: 0 });
    expect(dragOf(380, 50, 0, 400)).toEqual({ scroll: 400, turn: 0 });
  });

  test('a pull past a chapter end turns one chapter, however long or fast the pull', () => {
    expect(dragOf(0, PULL_TURN, 0, 0).turn).toBe(1);
    expect(dragOf(0, 5000, 0, 0).turn).toBe(1);
    expect(dragOf(0, -5000, 0, 0).turn).toBe(-1);
    expect(dragOf(0, PULL_TURN / 2, 0, 0).turn).toBe(0);
  });

  test('a chapter rests from its top to where its last line meets the window, a short one at its top', () => {
    expect(restsOf([0, 800, 1600], [800, 1400, 800], 800)).toEqual([
      { top: 0, bottom: 0 },
      { top: 800, bottom: 1400 },
      { top: 1600, bottom: 1600 },
    ]);
  });
});

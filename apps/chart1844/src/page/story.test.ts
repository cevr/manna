import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { Array as Arr, Effect, FileSystem, Option } from 'effect';

import { story } from '../data/index.ts';
import type { StoryChapter } from '../schema.ts';
import { instant } from './time.ts';
import {
  chapterModel,
  inkOf,
  NAV,
  offAxis,
  stationAtScroll,
  stations,
  storyLayout,
  storyMotion,
  TO_COME_ID,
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
      const shown = chapterModel(chapter);
      expect(shown.title).toBe(chapter.title);
      expect(shown.said.map((said) => said.text)).toEqual(chapter.lines.map((line) => line.text));
      chapter.lines.forEach((line, at) => {
        const proofs = shown.said[at]?.proofs ?? [];
        expect(shown.said[at]?.why).toBe(line.kind === 'why');
        expect(
          proofs.filter((proof) => proof.kind === 'quote').map((p) => [p.text, p.ref]),
        ).toEqual(line.quotes.map((quote) => [quote.text, quote.ref]));
        expect(
          proofs.filter((proof) => proof.kind === 'scripture').map((p) => [p.text, p.ref]),
        ).toEqual(line.scriptures.map((scripture) => [scripture.text, scripture.ref]));
      });
    }
  });

  test('a chapter shown holds no sentence the data lacks, but the words of the page', () => {
    const navWords: ReadonlyArray<string> = Object.values(NAV);
    for (const chapter of story) {
      const shown = chapterModel(chapter);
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
        ...shown.said.flatMap((said) => [
          said.text,
          ...said.proofs.flatMap((proof) => {
            if (proof.kind === 'quote') return [proof.text, proof.ref, proof.by];
            return [proof.text, proof.ref];
          }),
        ]),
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

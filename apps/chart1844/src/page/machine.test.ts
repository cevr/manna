import { test } from 'bun:test';
import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';
import { assertPath, simulate } from 'effect-machine';

import { story } from '@manna/reckonings';
import { arrival, ViewEvent, ViewState, viewMachine } from './machine.ts';
import { START } from './url.ts';

const chart = viewMachine({ steps: 5, view: 'scroll' });

describe('the arrival', () => {
  for (const size of [
    { width: 390, height: 844, layout: 'strip' },
    { width: 768, height: 1024, layout: 'strip' },
    { width: 1440, height: 900, layout: 'beside' },
  ] as const)
    test(`at ${String(size.width)}, a bare address opens the story on its first chapter`, () => {
      const at = arrival(START, size.width, size.height);
      expect(at._tag).toBe('Story');
      if (at._tag !== 'Story') return;
      expect(at.chapter).toBe(story[0]?.id ?? '');
      expect(at.station).toBe(0);
      expect(at.layout.kind).toBe(size.layout);
    });

  test('a view, a record or a tour step asked for opens the chart, the view arriving exploring', () => {
    for (const asked of [
      { ...START, view: 'scroll' as const },
      { ...START, view: 'chart' as const },
      { ...START, at: '2300-snow' },
      { ...START, step: 3 },
    ])
      expect(arrival(asked, 1440, 900)._tag).toBe('Chart');
    expect(viewMachine({ steps: 5, view: 'scroll' }).initial).toEqual(
      ViewState.Exploring({ view: 'scroll' }),
    );
  });

  test('a chapter asked for opens the story at it', () => {
    const chapter = story[5]?.id ?? '';
    const at = arrival({ ...START, chapter }, 390, 844);
    expect(at._tag === 'Story' && at.chapter).toBe(chapter);
    expect(at._tag === 'Story' && at.station).toBe(6);
  });
});

describe('the view machine', () => {
  it.effect(
    'arrives exploring, then follows the reckoning step by step and lets go to explore',
    () =>
      Effect.gen(function* () {
        yield* assertPath(
          chart,
          [ViewEvent.Begin, ViewEvent.Next, ViewEvent.Next, ViewEvent.Back, ViewEvent.Explore],
          ['Exploring', 'Touring', 'Touring', 'Touring', 'Touring', 'Exploring'],
        );
      }),
  );

  it.effect('the tour never steps past its last step nor before its first', () =>
    Effect.gen(function* () {
      const late = yield* simulate(chart, [
        ViewEvent.Goto({ step: 5 }),
        ViewEvent.Next,
        ViewEvent.Goto({ step: 99 }),
      ]);
      expect(late.finalState).toEqual(ViewState.Touring({ view: 'scroll', step: 5 }));
      const early = yield* simulate(chart, [ViewEvent.Begin, ViewEvent.Back]);
      expect(early.finalState).toEqual(ViewState.Opening({ view: 'scroll' }));
    }),
  );

  it.effect('the toggle turns the axis, and lands in the other view where it was', () =>
    Effect.gen(function* () {
      const result = yield* simulate(chart, [ViewEvent.Begin, ViewEvent.Next, ViewEvent.Toggle]);
      expect(result.finalState).toEqual(
        ViewState.Turning({ from: 'scroll', to: 'plumb', mode: 'Touring', step: 2 }),
      );
      const landed = yield* simulate(chart, [
        ViewEvent.Begin,
        ViewEvent.Next,
        ViewEvent.Toggle,
        ViewEvent.Turned,
      ]);
      expect(landed.finalState).toEqual(ViewState.Touring({ view: 'plumb', step: 2 }));
    }),
  );

  it.effect('a second toggle mid-turn turns back; other events wait for the landing', () =>
    Effect.gen(function* () {
      const result = yield* simulate(chart, [
        ViewEvent.Explore,
        ViewEvent.Toggle,
        ViewEvent.Next,
        ViewEvent.Toggle,
        ViewEvent.Turned,
      ]);
      expect(result.finalState).toEqual(ViewState.Exploring({ view: 'scroll' }));
    }),
  );

  it.effect('a link or the back button shows a view at once, with no turn', () =>
    Effect.gen(function* () {
      const result = yield* simulate(chart, [ViewEvent.Explore, ViewEvent.Show({ view: 'plumb' })]);
      expect(result.finalState).toEqual(ViewState.Exploring({ view: 'plumb' }));
    }),
  );

  it.effect('the chart is shown and left at once; the toggle does not turn it', () =>
    Effect.gen(function* () {
      const shown = yield* simulate(chart, [
        ViewEvent.Explore,
        ViewEvent.Show({ view: 'chart' }),
        ViewEvent.Toggle,
      ]);
      expect(shown.finalState).toEqual(ViewState.Exploring({ view: 'chart' }));
      const left = yield* simulate(chart, [
        ViewEvent.Begin,
        ViewEvent.Show({ view: 'chart' }),
        ViewEvent.Show({ view: 'plumb' }),
      ]);
      expect(left.finalState).toEqual(ViewState.Exploring({ view: 'plumb' }));
    }),
  );

  it.effect('a deep link to a step opens the tour there', () =>
    Effect.gen(function* () {
      const result = yield* simulate(viewMachine({ steps: 5, view: 'plumb', step: 3 }), []);
      expect(result.finalState).toEqual(ViewState.Touring({ view: 'plumb', step: 3 }));
    }),
  );

  it.effect(
    'leaving the tour for the chart leaves its scene: the chart is explored, never toured',
    () =>
      Effect.gen(function* () {
        const shown = yield* simulate(chart, [
          ViewEvent.Goto({ step: 5 }),
          ViewEvent.Show({ view: 'chart' }),
        ]);
        expect(shown.finalState).toEqual(ViewState.Exploring({ view: 'chart' }));
        const turning = yield* simulate(chart, [
          ViewEvent.Goto({ step: 5 }),
          ViewEvent.Toggle,
          ViewEvent.Show({ view: 'chart' }),
        ]);
        expect(turning.finalState).toEqual(ViewState.Exploring({ view: 'chart' }));
        const opened = yield* simulate(
          viewMachine({ steps: 5, view: 'chart', step: 5, axis: 'plumb' }),
          [],
        );
        expect(opened.finalState).toEqual(ViewState.Touring({ view: 'plumb', step: 5 }));
        const begun = yield* simulate(viewMachine({ steps: 5, view: 'chart', axis: 'plumb' }), [
          ViewEvent.Explore,
          ViewEvent.Begin,
        ]);
        expect(begun.finalState).toEqual(ViewState.Touring({ view: 'plumb', step: 1 }));
      }),
  );

  it.effect('the whole span is one press away from the journey and from exploring', () =>
    Effect.gen(function* () {
      yield* assertPath(
        chart,
        [ViewEvent.Goto({ step: 3 }), ViewEvent.Whole, ViewEvent.Explore, ViewEvent.Whole],
        ['Exploring', 'Touring', 'Opening', 'Exploring', 'Opening'],
      );
      const turned = yield* simulate(chart, [ViewEvent.Begin, ViewEvent.Toggle, ViewEvent.Whole]);
      expect(turned.finalState).toEqual(
        ViewState.Turning({ from: 'scroll', to: 'plumb', mode: 'Touring', step: 1 }),
      );
    }),
  );

  it.effect('arrives exploring freely in every view: nothing travels until the reader asks', () =>
    Effect.gen(function* () {
      for (const view of ['scroll', 'plumb', 'chart'] as const) {
        const machine = viewMachine({ steps: 5, view });
        const arrived = yield* simulate(machine, []);
        expect(arrived.finalState).toEqual(ViewState.Exploring({ view }));
        const roamed = yield* simulate(machine, [
          ViewEvent.Show({ view: 'plumb' }),
          ViewEvent.Toggle,
          ViewEvent.Turned,
          ViewEvent.Next,
          ViewEvent.Back,
        ]);
        expect(roamed.states.some((state) => state._tag === 'Touring')).toBe(false);
        const asked = yield* simulate(machine, [ViewEvent.Begin]);
        expect(asked.finalState._tag).toBe('Touring');
      }
    }),
  );
});

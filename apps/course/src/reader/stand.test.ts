import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { Landing, landingOf } from './stand.ts';

const stand = { top: 1664, open: [3] };
const none = { section: Option.none(), left: Option.none() };
const kept = { section: Option.some('path' as const), left: Option.some(stand) };

describe('where a page stands', () => {
  test('is where it was left, when it is come back to or loaded again', () => {
    for (const navigation of ['traverse', 'load'] as const)
      for (const isNewPage of [true, false])
        expect(landingOf({ ...kept, navigation, isNewPage })).toEqual(Landing.Again({ stand }));
  });

  test('is its section or its top, when a link opens it, whatever was kept', () => {
    const opened = { navigation: 'push', isNewPage: true } as const;
    expect(landingOf({ ...kept, ...opened })).toEqual(Landing.At({ section: 'path' }));
    expect(landingOf({ ...none, ...opened, left: kept.left })).toEqual(Landing.Top());
  });

  test('is left alone on the same page, and where nothing was kept', () => {
    expect(landingOf({ ...kept, navigation: 'push', isNewPage: false })).toEqual(Landing.Stay());
    expect(landingOf({ ...none, navigation: 'traverse', isNewPage: true })).toEqual(Landing.Stay());
    expect(landingOf({ ...none, navigation: 'load', isNewPage: true })).toEqual(Landing.Stay());
  });
});

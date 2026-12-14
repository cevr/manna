/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise -- a test reads the sources it holds equal, once, as text */
import { describe, expect, test } from 'bun:test';

const sources = [
  '../../src/player/PlayerBar.tsx',
  './Bar.tsx',
  '../../src/reader/word-seek.ts',
  '../reader/chordTouch.ts',
];
const [v2Bar = '', bar = '', v2Seek = '', chordTouch = ''] = await Promise.all(
  sources.map((path) => Bun.file(new URL(path, import.meta.url)).text()),
);

const constant = (text: string, name: string) =>
  new RegExp(`const ${name} = ([^;]+);`).exec(text)?.[1] ?? 'missing';

const backOffsets = (text: string) =>
  /activeOffsetX: \[([^\]]*)\],\s*failOffsetY: \[([^\]]*)\]/.exec(text)?.slice(1) ?? ['missing'];

describe("One 3's bar and chord thresholds are v2's, read from v2's source (none of them is exported by a pure v2 module)", () => {
  test.each(['PAD', 'BACK_PAN', 'BACK_SPEED'])("the bar's %s is v2's", (name) => {
    expect(constant(v2Bar, name)).not.toBe('missing');
    expect(constant(bar, name)).toBe(constant(v2Bar, name));
  });

  test("the bar's back pan begins and fails at v2's offsets (activeOffsetX, failOffsetY)", () => {
    expect(backOffsets(v2Bar)).toEqual(['-1000, 10', '-24, 24']);
    expect(backOffsets(bar)).toEqual(backOffsets(v2Bar));
  });

  test("a chord's press holds off a hold for v2's CHORD_GRACE past the hold's time", () => {
    expect(constant(v2Seek, 'CHORD_GRACE')).not.toBe('missing');
    expect(constant(chordTouch, 'CHORD_GRACE')).toBe(constant(v2Seek, 'CHORD_GRACE'));
  });
});

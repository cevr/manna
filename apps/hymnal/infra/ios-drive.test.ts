/* oxlint-disable effect/noNodeBuiltinImport -- a source scan: it reads the pilot's and its steps' files from disk. */

import { readFileSync, readdirSync } from 'node:fs';

import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { onScreen, screen, touchPoints } from '../tools/ios-touch.ts';

const tools = new URL('../tools/', import.meta.url).pathname;
const steps = readdirSync(`${tools}ios-steps`)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => ({ file: `ios-steps/${f}`, text: readFileSync(`${tools}ios-steps/${f}`, 'utf8') }));
const pilot = readFileSync(`${tools}ios-pilot.ts`, 'utf8');

/** The ways a steps file could reach agent-device, or touch the simulator, around the pilot's drive. */
const around = [
  /AGENT_DEVICE/,
  /['"`]agent-device['"`]/,
  /--session/,
  /idb ui (tap|swipe|text|key|button)/,
];

describe('the One 3 iOS steps touch the simulator only through the drive', () => {
  it.effect('no steps file spawns agent-device, names its session, or touches by idb', () =>
    Effect.sync(() => {
      expect(steps.length).toBeGreaterThan(10);
      expect(
        steps.flatMap(({ file, text }) =>
          around.filter((r) => r.test(text)).map((r) => `${file} ${r.source}`),
        ),
      ).toEqual([]);
    }),
  );

  it.effect('every process a steps file spawns is a screen recording', () =>
    Effect.sync(() => {
      const spawned = steps.flatMap(({ file, text }) =>
        [...text.matchAll(/Bun\.spawn\(\s*\[([^\]]*)\]/g)].map((m) => ({ file, argv: m[1] ?? '' })),
      );
      expect(spawned.filter(({ argv }) => !/'simctl',\s*'io',.*'recordVideo'/s.test(argv))).toEqual(
        [],
      );
    }),
  );

  it.effect('the pilot sends agent-device commands from its drive and its held drive alone', () =>
    Effect.sync(() => {
      expect([...pilot.matchAll(/\$`\$\{ad\}/g)].length).toBe(1);
      expect([...pilot.matchAll(/Bun\.spawn\(\[ad,/g)].length).toBe(1);
      expect(pilot.match(/agent-device'/g)?.length).toBe(1);
    }),
  );
});

describe("the drive's touches stay on the screen", () => {
  it.effect('reads the points of each touch shape the steps send', () =>
    Effect.sync(() => {
      expect(touchPoints(['press', '10', '20'])).toEqual([[10, 20]]);
      expect(touchPoints(['longpress', '200', '420', '6000'])).toEqual([[200, 420]]);
      expect(touchPoints(['gesture', 'pan', '200', '400', '0', '2000', '300'])).toEqual([
        [200, 400],
        [200, 2400],
      ]);
      expect(touchPoints(['gesture', 'fling', 'up', '200', '600', '500'])).toEqual([[200, 600]]);
      expect(touchPoints(['gesture', 'pinch', '0.5', '200', '500'])).toEqual([[200, 500]]);
      expect(touchPoints(['gesture', 'pinch', '2'])).toEqual([]);
      expect(touchPoints(['press', 'label="Sound"'])).toEqual([]);
      expect(touchPoints(['gesture', 'drag', '@e1', '@e2', '1000', '250', '0'])).toEqual([]);
    }),
  );

  it.effect(
    'throws on a still press far off the screen, which the driver would answer as tapped',
    () =>
      Effect.sync(() => {
        expect(() => onScreen(['press', '5000', '5000'])).toThrow(/off the 402x874 screen/);
        expect(() => onScreen(['gesture', 'pan', '200', '400', '0', '2000', '300'])).toThrow(
          /at 200,2400/,
        );
        expect(() => onScreen(['press', '-1', '300'])).toThrow();
        expect(() =>
          onScreen(['press', String(screen.width), String(screen.height)]),
        ).not.toThrow();
        expect(() => onScreen(['gesture', 'pan', '300', '500', '-250', '0', '300'])).not.toThrow();
      }),
  );
});

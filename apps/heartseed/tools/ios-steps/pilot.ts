/* oxlint-disable effect/noGlobals -- a recital's record is written as v2's store holds it, plain JSON, apart from the app's own codec, so the step reads the app against the file's text. */

import { Array as Arr, Effect, Option } from 'effect';

import { theme } from '../../src/theme';
import {
  clockIsLight,
  find,
  type Ground,
  middle,
  must,
  type Phone,
  press,
  shows,
} from '../one3/phone';
import { type Peach, up } from '../one3/peach';
import type { Step } from '../one3/step';

/** A recital as v2 keeps it: its key and its record. */
const recital = (reference: string, startedAt: number) =>
  [
    `heartseed/recall/${reference}/${startedAt}`,
    JSON.stringify({
      reference,
      startedAt,
      offset: 60,
      grade: 3,
      suggested: 3,
      words: 2,
      missed: 0,
      peeked: 0,
      extra: 0,
    }),
  ] as const;

const APPEARANCE = 'heartseed/appearance';
/** The app’s own verse once said: unsaid it stands on home as `not planted`, and home with it alone is short enough that Settings clears the home indicator. */
const SAID = 'Isaiah 41:10, seed';
const held = Object.fromEntries([recital('Isaiah 41:10', 900_000_000)]);
/** Enough verses held that home is longer than the phone. */
const long = Object.fromEntries(
  Arr.range(1, 12).map((verse) => recital(`Psalms 119:${verse}`, 900_000_000 + verse)),
);

const on = (store: Ground['store'], scheme: Ground['scheme'] = 'light'): Ground => ({
  store,
  scheme,
  text: 'usual',
});

/** Home over `held`: the verse a seed, said on its one day. */
const readsHeld = (phone: Phone<unknown>) =>
  Effect.andThen(find(phone, SAID), find(phone, '1 day sown'));

/** Opens Settings' sheet and waits out its rise. */
const openSettings = (phone: Phone<unknown>) =>
  Effect.andThen(press(phone, 'Settings'), Effect.sleep('1 second'));

/** The iPhone's notch and home indicator, in points: what a screen's fixed parts clear. */
const SAFE = { top: 59, bottom: 34 } as const;

/** The ground beside the title, where nothing is drawn over it. */
const groundIs = (phone: Phone<unknown>, name: string, colour: string) =>
  Effect.gen(function* () {
    const picture = yield* phone.picture(name);
    const drawn = picture.at(8, 300);
    yield* must(drawn === colour, `the ground is ${drawn}, not ${colour}`);
    return picture;
  });

/** Dark chosen on a light phone by the pill, then the whole screen and the clock over it dark, now and after a relaunch. */
const darkChosen = (phone: Phone<unknown>) =>
  Effect.gen(function* () {
    yield* phone.launch(on(held));
    yield* find(phone, 'Your field');
    const before = yield* groundIs(phone, 'chosen-before', theme.light.ground);
    yield* must(!clockIsLight(before), 'the clock is light over a light ground');
    yield* openSettings(phone);
    yield* press(phone, 'Appearance: system');
    yield* press(phone, 'Appearance: light');
    yield* find(phone, 'Appearance: dark');
    yield* press(phone, 'Done');
    yield* Effect.sleep('1 second');
    const after = yield* groundIs(phone, 'chosen-dark', theme.dark.ground);
    yield* must(clockIsLight(after), 'the clock stayed dark over the dark ground');
    yield* must(
      Option.contains('dark')(yield* phone.stored(APPEARANCE)),
      'the store does not hold dark',
    );
    yield* phone.relaunch;
    yield* find(phone, 'Your field');
    const again = yield* groundIs(phone, 'chosen-relaunched', theme.dark.ground);
    yield* must(clockIsLight(again), 'the clock is dark after the relaunch');
  });

/** The head of the list the app teaches, a row of home that opens another screen. */
const LIST = 'Open Protection & Fear';

const DONE_MARGIN = 8;

const peachSteps: ReadonlyArray<readonly [string, (peach: Peach) => Effect.Effect<void, unknown>]> =
  [
    [
      'an empty store opens the first minute, and a garbled recital counts as none (A4)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on({}));
          yield* find(peach, 'Heartseed');
          yield* find(peach, 'Continue');
          yield* peach.launch(on({ 'heartseed/recall/John 11:35/900000000': '{"reference":' }));
          yield* find(peach, 'Continue');
        }),
    ],
    [
      'a store with a recital opens home and reads it (A4, N1)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(held));
          yield* find(peach, 'Your field');
          yield* readsHeld(peach);
        }),
    ],
    [
      'a relaunch from About opens home, not the last screen (A1)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(held));
          yield* press(peach, 'Settings');
          yield* press(peach, 'About');
          yield* find(peach, 'Licences');
          yield* peach.relaunch;
          yield* find(peach, SAID);
        }),
    ],
    ['Dark chosen on a light phone is drawn at once and kept (A3, B2, B13)', darkChosen],
    [
      'under System the screen follows the phone while the app runs (B3, B13)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(held, 'dark'));
          yield* find(peach, 'Your field');
          yield* must(
            clockIsLight(yield* groundIs(peach, 'system-dark', theme.dark.ground)),
            'the clock is dark on a dark phone',
          );
          yield* peach.scheme('light');
          yield* Effect.sleep('500 millis');
          yield* must(
            !clockIsLight(yield* groundIs(peach, 'system-light', theme.light.ground)),
            'the clock is light on a light phone',
          );
        }),
    ],
    [
      'the sheet is drawn in the reader’s Dark on a light phone, and a tap 8 pt outside Done closes it (B4, B9)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on({ ...held, [APPEARANCE]: 'dark' }));
          yield* press(peach, 'Settings');
          const done = yield* find(peach, 'Done');
          yield* Effect.sleep('1 second');
          const sheet = yield* peach.picture('sheet-dark');
          const ground = sheet.at(done.x - 20, done.y + done.height / 2);
          yield* must(ground === theme.dark.ground, `the sheet is ${ground}`);
          yield* peach.tap(done.x + done.width / 2, done.y + done.height + DONE_MARGIN);
          yield* Effect.sleep('1 second');
          yield* must(!(yield* shows(peach, 'Done')), 'the sheet stayed open');
        }),
    ],
    [
      'a held pill dims and a held row fills with the hearing colour (B5, B14)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(held));
          const row = yield* find(peach, LIST);
          const rowHeld = yield* peach.holding(
            middle(row).x,
            middle(row).y,
            peach.picture('row-held'),
          );
          const filled = rowHeld.at(row.x + row.width - 20, middle(row).y);
          yield* must(filled === theme.light.hearing, `the held row is ${filled}`);
          yield* openSettings(peach);
          const pill = middle(yield* find(peach, 'Appearance: system'));
          const pillHeld = yield* peach.holding(pill.x, pill.y, peach.picture('pill-held'));
          const edge = yield* find(peach, 'Appearance: system');
          const fill = pillHeld.at(edge.x + 12, pill.y);
          yield* must(
            fill !== theme.light.card && fill !== theme.light.ground,
            `the held pill is ${fill}, as it stands`,
          );
          yield* find(peach, 'Appearance: system');
        }),
    ],
    [
      'a press that drifts 6 pt lands; a 30 pt drag scrolls and starts nothing (B10)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(long));
          const plant = middle(yield* find(peach, 'Psalms 34:7'));
          yield* peach.touch(plant.x, plant.y, up(100));
          yield* Effect.sleep('1 second');
          const row = yield* find(peach, LIST);
          yield* peach.touch(middle(row).x, middle(row).y, [
            { wait: 0.05, dx: 2, dy: 10 },
            { wait: 0.05, dx: 2, dy: 20 },
            { wait: 0.05, dx: 2, dy: 30 },
            { wait: 0.3, dx: 2, dy: 30 },
          ]);
          yield* Effect.sleep('1 second');
          const dragged = yield* find(peach, LIST);
          yield* must(dragged.y > row.y + 5, `the drag moved the row ${dragged.y - row.y} pt`);
          yield* must(yield* shows(peach, LIST), 'the drag opened the list');
          yield* peach.touch(middle(dragged).x, middle(dragged).y, [
            { wait: 0.05, dx: 2, dy: 3 },
            { wait: 0.05, dx: 3, dy: 5 },
          ]);
          yield* Effect.sleep('1 second');
          yield* must(!(yield* shows(peach, LIST)), 'the drifting press opened nothing');
        }),
    ],
    [
      'at the largest text the title, a row and the foot grow, unclipped and clear of the notch and the indicator (B7, B8, B11)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch({ store: {}, scheme: 'light', text: 'largest' });
          const title = yield* find(peach, 'Heartseed');
          const foot = yield* find(peach, 'Continue');
          const { height } = yield* peach.picture('largest-first');
          yield* must(title.y >= SAFE.top, `the title is at ${title.y}`);
          yield* must(title.height > 60, `the title is ${title.height} pt tall`);
          yield* must(foot.height > 44, `the button is ${foot.height} pt tall`);
          yield* must(
            foot.y + foot.height <= height - SAFE.bottom,
            `the button ends at ${foot.y + foot.height} of ${height}`,
          );
          yield* peach.launch({ store: held, scheme: 'light', text: 'largest' });
          yield* find(peach, 'Your field');
          yield* Effect.forEach(Arr.range(1, 14), () => peach.touch(200, 600, up(300)));
          yield* Effect.sleep('1 second');
          const row = yield* find(peach, 'How Heartseed works');
          yield* peach.picture('largest-home');
          yield* must(row.height > 52, `the row is ${row.height} pt tall`);
        }),
    ],
    [
      'the theme probe tells the phone, the store and what is drawn (Q1)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on({ ...held, [APPEARANCE]: 'dark' }));
          yield* find(peach, 'Your field');
          yield* peach.open('probe/theme');
          yield* Effect.sleep('2 seconds');
          yield* peach.picture('probe');
          yield* Effect.forEach(
            [
              'system light',
              'stored dark',
              'native dark',
              'scheme dark',
              `ground ${theme.dark.ground}`,
              'face ui-rounded',
            ],
            (line) => find(peach, line),
          );
        }),
    ],
  ];

/** hs-pilot's checks, on the bare screen. */
export const pilot: ReadonlyArray<Step> = [
  {
    on: 'simulator',
    name: 'the file v2 keeps its store in is opened and its recital read (N1)',
    lacks: 'a One store in an SQLite file: its stores are the browser’s own',
    run: (phone) =>
      Effect.gen(function* () {
        yield* phone.launch(on(held));
        yield* readsHeld(phone);
      }),
  },
  {
    on: 'simulator',
    name: 'Dark chosen on a light phone reaches iOS’s own status bar (B4, Lack 15)',
    lacks: 'UIKit’s window: it draws the status bar itself',
    run: darkChosen,
  },
  ...peachSteps.map(([name, run]): Step => ({ on: 'peach', name, run })),
];

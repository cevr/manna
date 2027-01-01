/* oxlint-disable effect/noGlobals -- a recital's record is written as v2's store holds it, plain JSON, apart from the app's own codec, so the step reads the app against the file's text, and the phone's hour is the host's. */

import { Array as Arr, Clock, Effect, Option, Schedule } from 'effect';

import { type Scheme, theme } from '../../src/theme';
import {
  find,
  type Ground,
  middle,
  must,
  type Phone,
  type Picture,
  press,
  type Seen,
  shows,
} from '../one3/phone';
import { type Peach, up } from '../one3/peach';
import type { Simulator } from '../one3/simulator';
import type { Step } from '../one3/step';

const DAY = 86_400_000;
const WIDTH = 402;

/** The phone's zone, in minutes east of UTC: the host's. */
const OFFSET = -new Date().getTimezoneOffset();

/** A recital of `reference` at `startedAt`, remembered, as v2 keeps it. */
const recital = (reference: string, startedAt: number) =>
  [
    `heartseed/recall/${reference}/${startedAt}`,
    JSON.stringify({
      reference,
      startedAt,
      offset: OFFSET,
      grade: 3,
      suggested: 3,
      words: 20,
      missed: 0,
      peeked: 0,
      extra: 0,
    }),
  ] as const;

/** A store with a verse at every stage in the list the app teaches, the first two due and the next two not, and the app's own verse a seed due: said on 7 days, each at the phone's noon or a few hours before. */
const stages = Effect.map(Clock.currentTimeMillis, (now) => {
  const east = OFFSET * 60_000;
  const noon = Math.floor((now + east) / DAY) * DAY + DAY / 2 - east;
  const said = (reference: string, ...days: ReadonlyArray<number>) =>
    days.map((ago) => recital(reference, Math.round(noon - ago * DAY)));
  return Object.fromEntries([
    ...said('Isaiah 41:10', 3),
    ...said('Psalms 91:1', 30),
    ...said('Psalms 91:2', 41, 40),
    ...said('Psalms 91:4', 2.2, 2.1, 2),
    ...said('Psalms 91:11', 30, 28, 20),
  ]);
});

/** A store whose one planted verse, the app's own, was said a second ago, so today: nothing is due and nothing is new. */
const tended = Effect.map(Clock.currentTimeMillis, (now) =>
  Object.fromEntries([recital('Isaiah 41:10', now - 1000)]),
);

/** Enough single verses that home is longer than the phone. */
const long = Object.fromEntries(
  Arr.range(1, 12).map((verse) => recital(`Psalms 119:${verse}`, 900_000_000 + verse)),
);

const on = (
  store: Ground['store'],
  scheme: Ground['scheme'] = 'light',
  text: Ground['text'] = 'usual',
): Ground => ({ store, scheme, text });

/** Each of `labels` on the screen, in the order VoiceOver meets them. */
const inOrder = (phone: Phone<unknown>, labels: ReadonlyArray<string>) =>
  Effect.gen(function* () {
    yield* Effect.forEach(labels, (label) => find(phone, label));
    const met = (yield* phone.seen).map(({ label }) => label);
    const places = labels.map((label) => met.findIndex((each) => each.startsWith(label)));
    yield* must(
      places.every((place, at) => at === 0 || place > Number(places[at - 1])),
      `VoiceOver meets ${met.join(' | ')}`,
    );
  });

/** The greeting of the hour the phone's clock reads. */
const greeting = () => {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 18) return 'Good afternoon';
  return 'Good evening';
};

/** The middles of a plant's dot and of its dash, in points from its button's place. */
const DOT = { x: 24, y: 8 } as const;
const DASH = { x: 24, y: 29.5 } as const;

/** Each plant of the stages' list as it must be drawn, dot and dash, in the palette's roles. */
const DRAWN = [
  ['Psalms 91:1, seed, ready today', 'sun', 'ink'],
  ['Psalms 91:2, blade, ready today', 'sun', 'ink'],
  ['Psalms 91:4, ear', 'ground', 'ink'],
  ['Psalms 91:11, full corn', 'ground', 'ink'],
  ['2 Timothy 1:7, not planted', 'ground', 'soil'],
] as const;

/** The plants, the card and the end row in `scheme`'s own colours. */
const drawnIn = (phone: Phone<unknown>, scheme: Scheme) =>
  Effect.gen(function* () {
    const colours = theme[scheme];
    const picture = yield* phone.picture(`stages-${scheme}`);
    yield* Effect.forEach(DRAWN, ([label, dot, dash]) =>
      Effect.gen(function* () {
        const { x, y } = yield* find(phone, label);
        const seen = [picture.at(x + DOT.x, y + DOT.y), picture.at(x + DASH.x, y + DASH.y)];
        yield* must(
          seen[0] === colours[dot] && seen[1] === colours[dash],
          `${label} is ${seen.join(' over ')} in ${scheme}`,
        );
      }),
    );
    const start = yield* find(phone, 'Start');
    const settings = yield* find(phone, 'Settings');
    const fills = [
      picture.at(start.x - 8, middle(start).y),
      picture.at(start.x + 30, middle(start).y),
      picture.at(middle(settings).x, middle(settings).y),
    ];
    yield* must(
      fills.join() === [colours.card, colours.ink, colours.card].join(),
      `the card, Start and Settings are ${fills.join(', ')} in ${scheme}`,
    );
  });

/** The colours inside an icon's square, `size` points from `x`, `y`, but the `ground` it lies on. */
const inkOf = (picture: Picture, x: number, y: number, size: number, ground: string) =>
  new Set(
    Arr.range(0, size * 2)
      .flatMap((dx) => Arr.range(0, size * 2).map((dy) => picture.at(x + dx / 2, y + dy / 2)))
      .filter((colour) => colour !== ground),
  );

/** The greeting's icon and Add a list's, drawn in `scheme`. */
const iconsIn = (phone: Phone<unknown>, scheme: Scheme) =>
  Effect.gen(function* () {
    const words = yield* find(phone, 'Good ');
    const add = yield* find(phone, 'Add a list');
    const picture = yield* phone.picture(`icons-${scheme}`);
    const { ground, ink } = theme[scheme];
    const sun = inkOf(picture, words.x - 36, middle(words).y - 14, 28, ground);
    const plus = inkOf(picture, add.x + 20, middle(add).y - 11, 22, ground);
    yield* must(sun.has(ink) && sun.size > 20, `the greeting’s icon is ${[...sun].slice(0, 5)}`);
    yield* must(plus.has(ink) && plus.size > 20, `Add a list’s icon is ${[...plus].slice(0, 5)}`);
    const heard = (yield* phone.seen).filter(({ role }) => /image/i.test(role));
    yield* must(heard.length === 0, `VoiceOver meets ${heard.length} pictures`);
  });

/** Opens home over a day all tended, practises anyway and comes back with the verse unsaid: the card counts it. */
const practised = (phone: Phone<unknown>) =>
  Effect.gen(function* () {
    yield* phone.launch(on(yield* tended));
    yield* inOrder(phone, [
      'All tended for today',
      'Nothing is due right now.',
      'Practice anyway',
      'Your field',
    ]);
    yield* press(phone, 'Practice anyway');
    yield* find(phone, 'Today');
    yield* press(phone, 'Your field');
    yield* inOrder(phone, ['1 verse · about 1 min', '1 to review', 'Start', 'Your field']);
  });

/** Goes to the phone's home screen and comes back: the plan is made again, and the verse a tap opened has given way to it. */
const planAgain = (phone: Phone<unknown>) =>
  Effect.gen(function* () {
    yield* phone.away;
    yield* Effect.sleep('1 second');
    yield* phone.back;
    yield* find(phone, 'All tended for today');
  });

const aSecond = Effect.sleep('1 second');

const channels = (colour: string) =>
  [1, 3, 5].map((at) => Number.parseInt(colour.slice(at, at + 2), 16));

/** How far `colour` lies from `ground`, by the channel it lies furthest in. */
const farFrom = (ground: string) => (colour: string) =>
  Math.max(...Arr.zipWith(channels(colour), channels(ground), (a, b) => Math.abs(a - b)));

/** How much redder than blue `colour` is: the greeting's gold is, and ink is not. */
const gold = (colour: string) => {
  const [red = 0, , blue = 0] = channels(colour);
  return red - blue;
};

const most = (colours: ReadonlySet<string>, by: (colour: string) => number) =>
  Math.max(0, ...[...colours].map(by));

/** The part of its full gold the greeting's words have in the first frame counted as holding them. */
const FAINT = 0.15;

/**
 * Fails when a frame holds the greeting's gold words without its icon. The
 * splash fades off over home, so each is measured as a part of what it is in
 * the last frame, where both must stand whole: an icon under half as far
 * along as its words is missing. A film with no frame from before the words
 * missed the moment, and fails.
 */
const neverBare = (
  name: string,
  words: { readonly x: number; readonly top: number },
  frames: ReadonlyArray<Picture>,
) =>
  Effect.gen(function* () {
    const { ground, ink, sun } = theme.light;
    const far = farFrom(ground);
    const drawn = frames.map((picture) => ({
      words: most(inkOf(picture, words.x, words.top, 28, ground), gold) - gold(ground),
      icon: most(inkOf(picture, words.x - 36, words.top, 28, ground), far),
    }));
    const last = Option.getOrElse(Arr.last(drawn), () => ({ words: 0, icon: 0 }));
    const parts = drawn.map((each) => ({
      words: each.words / last.words,
      icon: each.icon / last.icon,
    }));
    const before = parts.filter((each) => each.words < FAINT).length;
    yield* must(
      before > 0 && last.words > 0.8 * (gold(sun) - gold(ground)) && last.icon > 0.8 * far(ink),
      `the film of ${name} missed the greeting: ${frames.length} frames, ${before} before it, the last ${JSON.stringify(last)}`,
    );
    const bare = parts.filter((each) => each.words >= FAINT && each.icon < each.words / 2).length;
    yield* must(
      bare === 0,
      `the greeting stood without its icon in ${bare} of ${frames.length} frames of ${name}`,
    );
  });

/**
 * A launch, and home come back to from a list's page, each under a film
 * that began before it and ends once a screenshot holds the greeting whole:
 * from the launch screen on, its words never stand without their icon.
 */
const greetingFilmed = (phone: Simulator) =>
  Effect.gen(function* () {
    yield* phone.launch(on(yield* tended));
    const greeting = yield* find(phone, 'Good ');
    const words = { x: greeting.x, top: middle(greeting).y - 14 };
    const { ground, ink, sun } = theme.light;
    const far = farFrom(ground);
    const whole = phone.picture('greeting').pipe(
      Effect.flatMap((picture) =>
        must(
          inkOf(picture, words.x, words.top, 28, ground).has(sun) &&
            inkOf(picture, words.x - 36, words.top, 28, ground).has(ink),
          'the greeting never stood whole',
        ),
      ),
      Effect.retry({ times: 40, schedule: Schedule.spaced('250 millis') }),
    );
    /** The launch screen where the greeting will be: nothing but ground, as a film's codec keeps it. */
    const blank = (picture: Picture) =>
      most(inkOf(picture, words.x - 36, words.top, 64, ground), far) <= 8;
    const height = words.top + 68;
    const launch = yield* phone.filmed('launch', height, Effect.andThen(phone.relaunch, whole));
    yield* neverBare(
      'a launch',
      words,
      Arr.dropWhile(launch, (picture) => !blank(picture)),
    );
    yield* press(phone, 'Open Protection & Fear');
    yield* find(phone, 'Your field');
    yield* must(!(yield* shows(phone, 'Good ')), 'home still stands');
    const back = Effect.andThen(press(phone, 'Your field'), whole);
    yield* neverBare('a return', words, yield* phone.filmed('return', height, back));
  });

/** Each of home's sheets opens after the other was closed, and after itself. */
const sheetsAgain = (phone: Phone<unknown>) =>
  Effect.gen(function* () {
    yield* phone.launch(on(yield* tended));
    yield* Effect.forEach(
      [
        ['Add a list', 'Any passage'],
        ['Settings', 'About'],
        ['Settings', 'About'],
        ['Add a list', 'Any passage'],
      ] as const,
      ([row, held]) =>
        Effect.gen(function* () {
          yield* press(phone, row);
          yield* find(phone, held);
          yield* aSecond;
          yield* press(phone, 'Done');
          yield* aSecond;
          yield* must(!(yield* shows(phone, held)), `${row}’s sheet stayed open`);
        }),
    );
  });

/** Brings the probe's last lines up, past its shelves. */
const probeEnd = (peach: Peach) =>
  Effect.forEach(Arr.range(1, 6), () => peach.touch(200, 700, up(600)));

const peachSteps: ReadonlyArray<readonly [string, (peach: Peach) => Effect.Effect<void, unknown>]> =
  [
    [
      'a first launch comes to home from the first minute: the app’s verse, the taught list and Add a list, the card with the day’s one new verse (C2, C3, C7, C12, C26, C28)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on({}));
          yield* press(peach, 'Continue');
          yield* press(peach, 'Your field');
          yield* inOrder(peach, [
            greeting(),
            '1 verse · about 1 min',
            '1 new',
            'Start',
            'Your field',
            '0 days sown',
            '0 verses at full corn',
            'Lists',
            'Open Protection & Fear',
            'Psalms 91:1, not planted',
            'Isaiah 41:10, not planted, ready today',
            'Add a list',
            'Settings',
            'How Heartseed works',
          ]);
        }),
    ],
    [
      'a store with every stage is counted, and each plant is drawn and named by it, light and dark (C1, C3, C4, C8, C10, C11)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(yield* stages));
          yield* inOrder(peach, [
            greeting(),
            '4 verses · about 2 min',
            '3 to review · 1 new',
            'Start',
            'Your field',
            '7 days sown',
            '1 verse at full corn',
            'Lists',
            'Open Protection & Fear',
            ...DRAWN.map(([label]) => label),
            'Isaiah 41:10, seed, ready today',
          ]);
          yield* drawnIn(peach, 'light');
          yield* peach.scheme('dark');
          yield* aSecond;
          yield* drawnIn(peach, 'dark');
        }),
    ],
    [
      'the greeting’s icon and Add a list’s are drawn in each scheme, and VoiceOver meets neither (B12, C2, C13)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(yield* tended));
          yield* iconsIn(peach, 'light');
          yield* peach.launch(on(yield* tended, 'dark'));
          yield* iconsIn(peach, 'dark');
        }),
    ],
    [
      'a held list’s head and a held plant fill, and a held end row dims (C9, C11, C15, C16)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(yield* stages));
          const head = yield* find(peach, 'Open Protection & Fear');
          const plant = yield* find(peach, 'Isaiah 43:2');
          const heldAt = ({ x, y, width }: Seen, name: string, aim: { x: number; y: number }) =>
            Effect.map(peach.holding(aim.x, aim.y, peach.picture(name)), (picture) =>
              picture.at(x + width - 6, y + 14),
            );
          const headFill = yield* heldAt(head, 'head-held', middle(head));
          yield* must(headFill === theme.light.hearing, `the held head is ${headFill}`);
          const plantFill = yield* heldAt(plant, 'plant-held', middle(plant));
          yield* must(plantFill === theme.light.hearing, `the held plant is ${plantFill}`);
          const row = yield* find(peach, 'Settings');
          const rowFill = yield* heldAt(row, 'end-held', middle(row));
          yield* must(
            rowFill !== theme.light.card &&
              rowFill !== theme.light.ground &&
              rowFill !== theme.light.hearing,
            `the held end row is ${rowFill}`,
          );
          yield* find(peach, 'Your field');
        }),
    ],
    [
      'Start opens Today on the plan’s first verse; a tapped plant is what Today holds, and what Start opens after (C5, C11, C29)',
      (peach) =>
        Effect.gen(function* () {
          const store = yield* stages;
          yield* peach.launch(on(store));
          yield* press(peach, 'Start');
          yield* find(peach, 'Today');
          yield* press(peach, 'Your field');
          yield* find(peach, 'Lists');
          yield* peach.open('probe/home');
          yield* find(peach, 'Home probe');
          yield* probeEnd(peach);
          yield* find(peach, 'visit none');
          yield* must(
            !(yield* shows(peach, 'today shows Psalms 91:4')),
            'the verse to be tapped was the plan’s first',
          );
          yield* peach.launch(on(store));
          yield* press(peach, 'Psalms 91:4, ear');
          yield* find(peach, 'Today');
          yield* press(peach, 'Your field');
          yield* find(peach, 'Lists');
          yield* press(peach, 'Start');
          yield* find(peach, 'Today');
          yield* peach.open('probe/home');
          yield* find(peach, 'Home probe');
          yield* probeEnd(peach);
          yield* find(peach, 'visit Psalms 91:4 fresh false');
          yield* find(peach, 'today shows Psalms 91:4');
        }),
    ],
    [
      'with the day tended Practice anyway starts a verse, which the card then counts; going away and coming back makes the plan again and lets it go (C4, C6, N12)',
      (peach) => Effect.andThen(practised(peach), planAgain(peach)),
    ],
    [
      'a list’s head opens its page, Add a list and Settings their sheets, and How Heartseed works the welcome (C9, C13, C15, C16)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(yield* tended));
          yield* press(peach, 'Open Protection & Fear');
          yield* aSecond;
          yield* find(peach, 'List');
          yield* must(!(yield* shows(peach, 'Lists')), 'home still stands');
          yield* press(peach, 'Your field');
          yield* press(peach, 'Add a list');
          yield* find(peach, 'Add verses');
          yield* aSecond;
          yield* peach.relaunch;
          yield* press(peach, 'Settings');
          yield* find(peach, 'About');
          yield* aSecond;
          yield* press(peach, 'Done');
          yield* aSecond;
          yield* peach.touch(200, 600, up(300));
          yield* aSecond;
          yield* press(peach, 'How Heartseed works');
          yield* find(peach, 'Begin');
        }),
    ],
    [
      'home comes back from About where it was scrolled to, and a launch opens at the top (A5)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(long));
          const top = yield* find(peach, 'Your field');
          const from = middle(yield* find(peach, 'Psalms 34:7'));
          yield* Effect.forEach(Arr.range(1, 6), () => peach.touch(from.x, from.y, up(260)));
          yield* aSecond;
          const left = yield* find(peach, 'Settings');
          yield* press(peach, 'Settings');
          yield* aSecond;
          yield* press(peach, 'About');
          yield* find(peach, 'Licences');
          yield* press(peach, 'Your field');
          yield* aSecond;
          const back = yield* find(peach, 'Settings');
          yield* must(Math.abs(back.y - left.y) < 1, `Settings was at ${left.y}, now ${back.y}`);
          yield* must(
            !(yield* peach.seen).some(({ label, y }) => label === 'Your field' && y === top.y),
            'home came back at its top',
          );
          yield* peach.relaunch;
          const again = yield* find(peach, 'Your field');
          yield* must(again.y === top.y, `the heading was at ${top.y}, now ${again.y}`);
        }),
    ],
    [
      'at the largest text home grows, nothing is cut at the side, the card stays over the scroll, and its end is reached',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(yield* tended));
          const usual = yield* find(peach, 'All tended');
          yield* peach.launch(on(yield* tended, 'light', 'largest'));
          const grown = yield* find(peach, 'All tended');
          const button = yield* find(peach, 'Practice anyway');
          const title = yield* find(peach, 'Your field');
          const { height } = yield* peach.picture('largest');
          yield* must(
            grown.height > usual.height * 2,
            `the card’s line is ${grown.height} pt, ${usual.height} at the usual size`,
          );
          yield* must(title.y > button.y + button.height, 'the heading lies under the card');
          yield* must(title.y < height, `the heading is at ${title.y}, off the screen`);
          const wide = (yield* peach.seen).filter(({ x, width }) => x < 0 || x + width > WIDTH);
          yield* must(wide.length === 0, `cut at the side: ${wide.map(({ label }) => label)}`);
          yield* Effect.forEach(Arr.range(1, 14), () => peach.touch(200, 600, up(300)));
          yield* aSecond;
          const end = yield* find(peach, 'How Heartseed works');
          yield* peach.picture('largest-end');
          yield* must(
            end.y + end.height <= height && end.height > 52,
            `the last row ends at ${end.y + end.height} of ${height}`,
          );
        }),
    ],
    [
      'the home probe tells the greeting, the icons, the counts, the lists, the verses, the shelves and what a tap opened (Q2)',
      (peach) =>
        Effect.gen(function* () {
          yield* peach.launch(on(yield* stages));
          yield* find(peach, 'Lists');
          yield* peach.open('probe/home');
          yield* inOrder(peach, [
            'Home probe',
            `greeting ${greeting()}`,
            'icons loaded 24 of 24',
            'icon add light',
            'icon gear dark',
            'counts 3 to tend · 1 new · about 2 min',
            'furrow Protection & Fear · taught · bow · 14 verses · 3 ready today',
            'plant Psalms 91:1, seed, ready today',
            'single Isaiah 41:10, seed, ready today',
            'lists 1',
            'shelves 42',
            'shelf Any passage · add · Every book, chapter and verse · chooser',
          ]);
          yield* must(!(yield* shows(peach, 'icons failed')), 'an icon failed');
          yield* probeEnd(peach);
          yield* find(peach, 'visit none');
          yield* press(peach, 'Start with Isaiah 41:10');
          yield* find(peach, 'visit Isaiah 41:10 fresh false');
          yield* find(peach, 'today shows Isaiah 41:10');
        }),
    ],
  ];

/** hs-home's checks, over stores of its own. */
export const home: ReadonlyArray<Step> = [
  {
    on: 'simulator',
    name: 'no frame of a launch, or of a return to home, shows the greeting without its icon (B12)',
    lacks: 'a launch’s first frames: it holds the old screen until the new one is painted',
    run: greetingFilmed,
  },
  {
    on: 'simulator',
    name: 'Add a list’s sheet and Settings’ open again once one was closed (C13, C15)',
    lacks: 'a second sheet: after one has closed it presents none until the app reloads',
    run: sheetsAgain,
  },
  ...peachSteps.map(([name, run]): Step => ({ on: 'peach', name, run })),
];

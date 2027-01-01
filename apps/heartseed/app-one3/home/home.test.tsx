/* oxlint-disable effect/noAsyncFunction, effect/noGlobals -- a React screen test: each case awaits the rig's `act` turns, and the reader's store is written as it holds its records, plain JSON. */

import { expect, test } from 'bun:test';
import { Option } from 'effect';
import { constVoid } from 'effect/Function';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import passage from 'virtual:heartseed-passage';

import { LIMIT_LINE } from '~/chooser';
import type { HomeIcon } from '~/home';
import { LISTS_KEY, PASSAGES_KEY } from '~/passages';
import { DAY } from '~/test/garden-model';
import { recallOf } from '~/test/field-model';

import { HeldIcons } from './HeldIcons';
import { iconUrl } from './Icon';
import { shownOf } from './known';
import { type Disk, launch, type Launch, mount } from './test/rig';

/** 11:59 in the morning, in the tests' zone. */
const NOON = Date.UTC(2026, 10, 10, 12);
const MORNING = NOON - 60_000;
const OWN = passage.reference;
const OWN_NEW = `${OWN}, not planted, ready today`;

/** A store that holds a recital of each of `verses`, `days` before the morning. */
const said = (days: number, ...verses: ReadonlyArray<string>): Disk =>
  new Map(
    verses.map((verse, index) => {
      const at = MORNING - days * DAY - index * 1000;
      return [`heartseed/recall/${verse}/${at}`, JSON.stringify(recallOf(verse, at, 3, 0))];
    }),
  );

const over = async (
  disk: Disk,
  use: (app: Launch, time: { now: number }) => Promise<void>,
  given: Parameters<typeof launch>[2] = {},
) => {
  const time = { now: MORNING };
  const app = launch(disk, time, given);
  await use(app, time);
  await app.end();
};

const text = (node: Element) => String(node.textContent);

test('over an empty store: the app’s verse, the taught list and Add a list; the first frame of the field holds the Today card (C26, C28, C7)', () =>
  over(new Map(), async (app) => {
    const home = await mount(app);
    const first = home.frames.find((frame) => frame.includes('Your field'));
    expect(first).toContain('1 verse · about 1 min');
    expect(home.frames.filter((frame) => !frame.includes('Your field'))).toSatisfy((pending) =>
      pending.every((frame) => frame === OWN),
    );
    expect(home.buttons().slice(0, 3)).toEqual([
      'Start',
      'Open Protection & Fear',
      'Psalms 91:1, not planted',
    ]);
    expect(home.buttons().slice(-4)).toEqual([
      OWN_NEW,
      'Add a list',
      'Settings',
      'How Heartseed works',
    ]);
    expect(text(home.part('scroll'))).toContain('0 days sown0 verses at full corn');
    await home.leave();
  }));

test('the greeting, then the card, then the heading, which alone is in the scroll view (C1, C2, C12)', () =>
  over(new Map(), async (app) => {
    const home = await mount(app);
    const all = text(home.host);
    const places = ['Good morning', '1 verse · about 1 min', 'Your field', 'Lists'].map((part) =>
      all.indexOf(part),
    );
    expect(places).toEqual([...places].sort((a, b) => a - b));
    expect(places[0]).toBe(0);
    const scroll = home.part('scroll');
    expect(scroll.contains(home.part('greeting'))).toBe(false);
    expect(scroll.contains(home.part('today-card'))).toBe(false);
    expect([...home.host.querySelectorAll('h1')].map(text)).toEqual(['Your field']);
    expect(scroll.querySelector('h1')).not.toBeNull();
    await home.leave();
  }));

test('the greeting is read again when home shows again, and on coming back to the app (C2)', () =>
  over(new Map(), async (app, time) => {
    const first = await mount(app);
    expect(text(first.part('greeting'))).toBe('Good morning');
    await first.leave();
    time.now = NOON;
    const again = await mount(app);
    expect(text(again.part('greeting'))).toBe('Good afternoon');
    time.now = NOON + 6 * 3_600_000;
    await app.tell('background', 'active');
    await app.until(() => text(again.part('greeting')) === 'Good evening');
    await again.leave();
  }));

test('home’s first show makes the day’s plan, and a later one leaves it (C28)', () =>
  over(new Map(), async (app, time) => {
    await app.answered();
    expect(Option.isNone(app.session().plan)).toBe(true);
    const first = await mount(app);
    const made = Option.getOrThrow(app.session().plan);
    await first.leave();
    time.now = NOON;
    const again = await mount(app);
    expect(Option.getOrThrow(app.session().plan)).toBe(made);
    await again.leave();
  }));

test('until the day’s plan is made home shows nothing, though all else it draws has answered (C28)', () =>
  over(new Map(), async (app) => {
    const { gardenView, passagesView, taughtView, sessionView, greetingNow } = app.atoms;
    app.registry.mount(gardenView);
    app.registry.mount(passagesView);
    app.registry.mount(taughtView);
    app.registry.mount(sessionView);
    app.registry.mount(greetingNow);
    const views = () => ({
      garden: AsyncResult.value(app.registry.get(gardenView)),
      passages: AsyncResult.value(app.registry.get(passagesView)),
      taught: AsyncResult.value(app.registry.get(taughtView)),
      session: AsyncResult.value(app.registry.get(sessionView)),
      greeting: AsyncResult.value(app.registry.get(greetingNow)),
    });
    await app.answered();
    await app.until(() => Object.values(views()).every((view) => Option.isSome<unknown>(view)));
    expect(Option.isNone(shownOf(views()))).toBe(true);
    await app.until(
      () => Option.isSome(app.session().plan),
      () => app.registry.set(app.atoms.beginSession, constVoid()),
    );
    expect(Option.isSome(shownOf(views()))).toBe(true);
  }));

test('home waits on its pictures: the pending frame until they are loaded, with the plan made meanwhile (B12, C28)', () =>
  over(new Map(), async (app) => {
    const home = await mount(app, { pictured: false }, 'p');
    await app.until(() => Option.isSome(app.session().plan));
    await app.turn();
    expect(text(home.host)).toBe(OWN);
    await home.again({ pictured: true });
    expect(text(home.host)).toContain('Good morning');
    await home.leave();
  }));

test('home’s pictures are held unseen and unheard, and told of once, when the last of them has loaded or failed (B12)', async () => {
  const host = Option.getOrThrow(Option.fromNullishOr(document.body));
  const root = createRoot(host);
  const told: Array<string> = [];
  await act(async () => root.render(<HeldIcons onHeld={() => void told.push('held')} />));
  const pictures = [...host.querySelectorAll('[aria-hidden="true"] > img[aria-hidden="true"]')];
  const drawn: ReadonlyArray<HomeIcon> = ['sun', 'moon', 'add'];
  expect(pictures.map((each) => each.getAttribute('src'))).toEqual(
    drawn.flatMap((name) => [iconUrl(name, 'light'), iconUrl(name, 'dark')]),
  );
  const [failing, ...loading] = pictures;
  const last = loading.pop();
  await act(async () => {
    failing?.dispatchEvent(new Event('error'));
    for (const each of loading) each.dispatchEvent(new Event('load'));
  });
  expect(told).toEqual([]);
  await act(async () => void last?.dispatchEvent(new Event('load')));
  expect(told).toEqual(['held']);
  await act(async () => root.unmount());
});

test('over unread passages: no add, no limit, no plant ready or starting, and a card that is Start alone (C27, C29, C7)', () =>
  over(
    said(9, OWN, 'John 11:35'),
    async (app) => {
      const home = await mount(app);
      expect(text(home.part('today-card'))).toBe('Start');
      expect(home.buttons()).toContain('John 11:35, seed');
      expect(home.buttons()).toContain('Open Protection & Fear');
      expect(home.buttons()).not.toContain('Add a list');
      expect(home.buttons().filter((name) => name.includes('ready today'))).toEqual([]);
      expect(text(home.host)).not.toContain('3 lists');
      await home.press(`${OWN}, seed`);
      await home.press('Psalms 91:1, not planted');
      expect(home.went).toEqual([]);
      await home.press('Start');
      expect(home.went).toEqual(['today']);
      await home.leave();
    },
    { unread: new Set([PASSAGES_KEY]) },
  ));

test('two presses of a plant in one turn start one verse, which a verse with no text never does (C11, C19, C29)', () =>
  over(said(9, 'Hezekiah 1:1'), async (app) => {
    const home = await mount(app);
    await home.press('Hezekiah 1:1, seed');
    expect(app.session().visit).toEqual([]);
    expect(home.went).toEqual([]);
    await home.press('Psalms 91:1, not planted', 2);
    await app.until(() => home.went.length > 0);
    expect(app.session().visit.map(({ item }) => item.reference)).toEqual(['Psalms 91:1']);
    expect(new Set(home.went)).toEqual(new Set(['today']));
    await home.leave();
  }));

test('two presses of Start in one turn open Today on the plan as it stands (C5, C19)', () =>
  over(new Map(), async (app) => {
    const home = await mount(app);
    const before = app.session();
    await home.press('Start', 2);
    expect(new Set(home.went)).toEqual(new Set(['today']));
    expect(app.session()).toBe(before);
    await home.leave();
  }));

test('with the day tended Practice anyway starts the weakest verse (C6)', () =>
  over(said(0.001, OWN, 'John 11:35'), async (app) => {
    const home = await mount(app);
    expect(text(home.part('today-card'))).toBe(
      'All tended for todayNothing is due right now.Practice anyway',
    );
    await home.press('Practice anyway');
    await app.until(() => home.went.length > 0);
    expect(app.session().visit.map(({ item }) => item.reference)).toEqual(['John 11:35']);
    await home.leave();
  }));

test('at 3 passages or lists the limit line stands in place of Add a list, as plain text (C14)', () => {
  const range = (book: number) => ({ book, chapter: 1, first: 1, last: 3 });
  return over(
    new Map([
      [PASSAGES_KEY, JSON.stringify([range(1), range(19)])],
      [LISTS_KEY, JSON.stringify(['bhb-30'])],
    ]),
    async (app) => {
      const home = await mount(app);
      expect(home.buttons()).toContain('Open Psalms 1:1-3');
      expect(home.buttons()).not.toContain('Add a list');
      const limit = [...home.part('scroll').querySelectorAll('p')].filter(
        (line) => text(line) === LIMIT_LINE,
      );
      expect(limit.map((line) => line.hasAttribute('role'))).toEqual([false]);
      await home.leave();
    },
  );
});

test('a list’s head opens its page; Add a list, Settings and How Heartseed works each lead on (C9, C13, C15, C16)', () =>
  over(new Map(), async (app) => {
    const home = await mount(app);
    await home.press('Open Protection & Fear');
    await home.press('Add a list');
    await home.press('How Heartseed works');
    expect(home.went).toEqual([expect.stringMatching(/^open /), 'add', 'how']);
    expect(text(home.host)).not.toContain('sheet');
    await home.press('Settings');
    expect(text(home.host)).toContain('the Settings sheet');
    await home.again({ adding: true });
    expect(text(home.host)).toContain('the Add sheet');
    await home.leave();
  }));

test('the scroll opens where the reader left it and is never put back again (A5)', () =>
  over(new Map(), async (app) => {
    const home = await mount(app, { scrolled: 300 });
    expect(home.part('scroll').scrollTop).toBe(300);
    await home.again({ scrolled: 120 });
    expect(home.part('scroll').scrollTop).toBe(300);
    home.part('scroll').scrollTop = 80;
    home.part('scroll').dispatchEvent(new Event('scroll'));
    expect(home.went).toEqual(['scrolled 80']);
    await home.leave();
  }));

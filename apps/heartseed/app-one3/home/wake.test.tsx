/* oxlint-disable effect/noAsyncFunction -- each case awaits the rig's turns. */

/**
 * Coming back to the app, over its real services with no screen: a verse is
 * recited from the plan as Today recites it, held with its result until its
 * Next, and the app's state is told as the phone tells it.
 */

import { expect, test } from 'bun:test';
import { Option } from 'effect';
import { constVoid } from 'effect/Function';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import passage from 'virtual:heartseed-passage';

import { readOf } from './known';
import { PASSAGES_KEY } from '~/passages';
import { tendedOf } from '~/home/grown';
import { MINUTE } from '~/test/garden-model';

import { type Disk, launch } from './test/rig';

const NOW = Date.UTC(2026, 10, 10, 12);
const AWAY = ['inactive', 'background', 'inactive', 'active'];

/** The recitals `disk` keeps. */
const kept = (disk: Disk) => [...disk.keys()].filter((key) => key.startsWith('heartseed/recall/'));

/** A launch over `disk`, and what Today does in it. */
const today = (disk: Disk, unread: ReadonlySet<string> = new Set()) => {
  const time = { now: NOW };
  const app = launch(disk, time, { unread });
  const plan = () => Option.getOrThrow(app.session().plan);
  /** Today's one button, on the plan's first verse. */
  const press = () => {
    const item = Option.fromNullishOr(plan().items[0]);
    app.registry.set(app.atoms.press, { piece: passage, item });
  };
  const listening = () => app.sayIt().dictation.status === 'listening';
  const begin = () => app.registry.set(app.atoms.beginSession, constVoid());
  const recite = () => app.until(listening, press);
  return {
    app,
    time,
    plan,
    listening,
    begin,
    planned: () => app.until(() => Option.isSome(app.session().plan), begin),
    recite,
    /** Recites the plan's first verse whole: its result stands, its Next untapped. */
    recited: async () => {
      await recite();
      await app.until(() => Option.isSome(Option.fromNullishOr(app.sayIt().pending)), press);
      expect(Option.isSome(app.session().held)).toBe(true);
      expect(kept(disk)).toEqual([]);
    },
  };
};

test('a shown result goes on coming back, the plan is made again, and with its Next untapped nothing is kept after a relaunch (N12)', async () => {
  const disk: Disk = new Map();
  const { app, planned, recited, plan, time } = today(disk);
  await planned();
  await recited();
  const before = plan();
  time.now += MINUTE;
  await app.tell(...AWAY);
  await app.until(() => Option.isNone(app.session().held));
  expect(plan()).not.toBe(before);
  expect(plan().items.map(({ fresh }) => fresh)).toEqual([true]);
  app.registry.set(app.atoms.next, constVoid());
  await app.turn();
  await app.end();
  expect(kept(disk)).toEqual([]);
  const later = today(disk);
  await later.planned();
  expect(later.plan().items.map(({ reference, fresh }) => [reference, fresh])).toEqual([
    [passage.reference, true],
  ]);
  await later.app.end();
});

test('a result whose Next was tapped is kept, and the drawing at the run’s end gives way on coming back (N12)', async () => {
  const disk: Disk = new Map();
  const { app, planned, recited, time } = today(disk);
  await planned();
  await recited();
  app.registry.mount(app.atoms.gardenView);
  const ended = () =>
    Option.isSome(
      tendedOf(app.session(), readOf(AsyncResult.value(app.registry.get(app.atoms.gardenView)))),
    );
  await app.until(ended, () => app.registry.set(app.atoms.next, constVoid()));
  expect(kept(disk)).toHaveLength(1);
  time.now += MINUTE;
  await app.tell(...AWAY);
  await app.until(() => !ended());
  expect(kept(disk)).toHaveLength(1);
  await app.end();
});

test('a verse opened by a tap gives way to the plan on coming back, and a banner or Control Center alone changes nothing (N12)', async () => {
  const { app, planned, plan, time } = today(new Map());
  await planned();
  await app.until(
    () => app.session().visit.length === 1,
    () => app.registry.set(app.atoms.startHere, 'Psalms 91:1'),
  );
  const before = app.session();
  time.now += MINUTE;
  await app.tell('inactive', 'active', 'inactive', 'active');
  await app.turn();
  expect(app.session()).toBe(before);
  await app.tell(...AWAY);
  await app.until(() => app.session().visit.length === 0);
  expect(plan()).not.toBe(Option.getOrThrow(before.plan));
  await app.end();
});

test('a return while a recital is listened to leaves it, its plan and its hold (N12)', async () => {
  const { app, planned, recite, listening } = today(new Map());
  await planned();
  await recite();
  const before = app.session();
  await app.tell(...AWAY);
  await app.turn();
  expect(listening()).toBe(true);
  expect(app.session()).toBe(before);
  await app.end();
});

test('a return makes no plan before the first one, nor over unread passages (N12)', async () => {
  const first = today(new Map());
  await first.app.answered();
  await first.app.tell(...AWAY);
  await first.app.turn();
  expect(Option.isNone(first.app.session().plan)).toBe(true);
  await first.app.end();
  const unread = today(new Map(), new Set([PASSAGES_KEY]));
  await unread.app.answered();
  await unread.app.turn(unread.begin);
  await unread.app.tell(...AWAY);
  await unread.app.turn();
  expect(Option.isNone(unread.app.session().plan)).toBe(true);
  await unread.app.end();
});

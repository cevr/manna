/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary -- the apps the simulator brings to the front, a host boundary: it follows SpringBoard's log for as long as the pilot runs. */

import { inFront } from './ios-describe';
import { simulator } from './ios-shapes';
import { start } from './ios-spawn';
import { app } from './ios-touch';

/** The apps a step itself brings to the front: the hymnal and the drive's own runner. */
const ours = (bundle: string) => bundle === app || bundle.startsWith('com.callstack.agentdevice.');

/** The simulator's calendar daemon waking its own app in the background, which it does by itself after a boot: the one request that brings nothing to the front. */
const waking = /"com\.apple\.mobilecal" from .*calaccessd/;

/** The app a line of SpringBoard's log says is asked to open or stands in front: the request is logged at once, seconds before an app opened from cold shows. */
export const bundleIn = (line: string) =>
  (waking.test(line)
    ? undefined
    : /(?:open application request for|request to open) "([\w.-]+)"/.exec(line)?.[1]) ??
  /Front display did change: <SBApplication: \w+; ([\w.-]+)>/.exec(line)?.[1];

/** How long SpringBoard says nothing of any app before the front counts as settled, and how long that is waited for. */
const QUIET = 1500;
const AT_MOST = 15_000;

/** What one simulator's front has shown since a step began. */
interface Watch {
  readonly others: Set<string>;
  heard: boolean;
  last: number;
  over: boolean;
  readonly stop: () => void;
}
const watches = new Map<string, Watch>();

const watchOf = (udid: string) => {
  const watch = watches.get(udid);
  if (watch === undefined || watch.over)
    throw new Error('nothing watches the app in front, so no step may touch the simulator');
  return watch;
};

/** Follows which apps SpringBoard opens on the simulator `udid`, from now until `stop`; answers once the log runs. */
export const watchFront = async (udid: string) => {
  const stream = start([
    'xcrun',
    'simctl',
    'spawn',
    simulator(udid),
    'log',
    'stream',
    '--style',
    'compact',
    '--predicate',
    'process == "SpringBoard" AND (eventMessage CONTAINS "open application request for" OR eventMessage CONTAINS "request to open" OR eventMessage BEGINSWITH "Front display did change")',
  ]);
  const watch: Watch = {
    others: new Set(),
    heard: false,
    last: Date.now(),
    over: false,
    stop: () => {
      watches.delete(udid);
      stream.kill();
    },
  };
  const log = { running: false };
  const follow = async () => {
    let rest = '';
    for await (const chunk of stream.stdout) {
      log.running = true;
      const lines = (rest + Buffer.from(chunk).toString('latin1')).split('\n');
      rest = lines.pop() ?? '';
      for (const bundle of lines.map(bundleIn)) {
        if (bundle === undefined) continue;
        watch.last = Date.now();
        if (ours(bundle)) watch.heard = true;
        else watch.others.add(bundle);
      }
    }
    watch.over = true;
  };
  void follow();
  for (let waited = 0; !log.running; waited += 100) {
    if (waited > AT_MOST) throw new Error("SpringBoard's log did not begin");
    await Bun.sleep(100);
  }
  watches.set(udid, watch);
  return watch.stop;
};

/** A step begins: what the one before it opened is its own fault, already said. */
export const frontBegins = (udid: string) => {
  const watch = watchOf(udid);
  watch.others.clear();
  watch.heard = false;
};

/** Throws when an app other than the hymnal was opened since the step began, even one the hymnal has covered again. */
export const noneOpened = (udid: string) => {
  const { others } = watchOf(udid);
  if (others.size > 0) throw new Error(`the step opened another app: ${[...others].join(', ')}`);
};

/** Waits until SpringBoard has opened nothing for `QUIET` ms from now on; throws when its log has not even said the step opened the hymnal, since then it would not say another app either. */
const settled = async (udid: string) => {
  const from = Date.now();
  for (;;) {
    const { last } = watchOf(udid);
    if (Date.now() - Math.max(last, from) >= QUIET) break;
    if (Date.now() - from > AT_MOST) throw new Error('the front of the simulator never settled');
    await Bun.sleep(100);
  }
  if (!watchOf(udid).heard) throw new Error("SpringBoard's log does not say the hymnal opened");
};

/** The home screen's name, as idb reads it: a step may end there, its app closed or taken off. */
const HOME_SCREEN = ' ';
const HYMNAL = 'Hymnal';

/** The app a step left in front or opened on its way, once the front has settled, with the web address it shows; none when there was only the hymnal, or the home screen. */
export const strayed = async (udid: string) => {
  await settled(udid);
  const opened = [...watchOf(udid).others];
  const { name, url } = await inFront(udid);
  const front =
    name === HYMNAL || name === HOME_SCREEN ? [] : [`${name} in front, web address ${url}`];
  if (opened.length + front.length === 0) return undefined;
  return [...opened.map((o) => `${o} was opened`), ...front].join(', ');
};

/** Throws unless, once the front has settled, the hymnal alone was opened and is in front; it names the other app and the web address it shows. */
export const inHymnal = async (udid: string) => {
  const stray = await strayed(udid);
  if (stray !== undefined) throw new Error(`the hymnal is not alone: ${stray}`);
  const { name } = await inFront(udid);
  if (name !== HYMNAL) throw new Error(`the hymnal is not in front: ${name} is`);
};

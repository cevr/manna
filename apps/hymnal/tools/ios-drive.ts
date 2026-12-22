/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary, effect/noNewPromise -- the simulator drive, a host boundary: it runs agent-device on the pilot's simulator. */

import { $ } from 'bun';

import { isTouch, onScreen } from './ios-touch';

/** The runner's answer to a command sent while a command before it (a heavy snapshot's capture) still runs past its watchdog: the command was never run. */
const busy = /The iOS runner is still finishing a previous command/;
/** Throws when the driver answered the touch `args` with anything but its success. */
const touched = (args: string[], out: string) => {
  if (isTouch(args) && out.startsWith('Error'))
    throw new Error(`driver refused ${args.join(' ')}: ${out.split('\n')[0]}`);
};

/** The drive of the simulator `udid`, named `simulator`: the one place a touch is sent from. */
export const driveOf = (simulator: string, udid: string) => {
  const pin = ['--session', `ios-pilot-${simulator}`, '--udid', udid, '--platform', 'ios'];
  /**
   * Runs agent-device `args` on the pilot's simulator and answers what it
   * printed. A touch outside the screen, or of a kind the drive does not know, throws before it is sent. A command
   * the runner refuses as busy never ran, so it waits for the runner to be
   * free (until the runner itself calls its work wedged) and sends it once
   * more, printing how many refusals it waited out; a touch the driver answers
   * with anything but its success throws, naming the answer, so no check
   * reads a touch that never happened as the app's.
   */
  const drive = async (args: string[]) => {
    onScreen(args);
    let refused = 0;
    for (;;) {
      const r = await $`agent-device ${args} ${pin}`.nothrow().quiet();
      const out = (r.stdout.toString() + r.stderr.toString()).trim();
      if (busy.test(out)) {
        refused++;
        await Bun.sleep(500);
        continue;
      }
      if (refused > 0)
        console.log(`driver: ${args.slice(0, 2).join(' ')} waited out ${refused} busy refusals`);
      touched(args, out);
      return out;
    }
  };
  /**
   * Runs the touch `args` as the drive does, and `during` once `after` ms
   * have passed while the touch still runs, answering what `during` saw and
   * what the driver printed. A touch the runner refused as busy never ran, so
   * `during` read nothing held: the touch and its read are sent again once the
   * runner is free. A touch that ended before `after` was not held while
   * `during` read, so it throws, as a refused touch does.
   */
  const driveWhile = async <A>(args: string[], after: number, during: () => Promise<A>) => {
    onScreen(args);
    let refused = 0;
    for (;;) {
      const held = Bun.spawn(['agent-device', ...args, ...pin], { stdout: 'pipe', stderr: 'pipe' });
      const answer = Promise.all([
        new Response(held.stdout).text(),
        new Response(held.stderr).text(),
        held.exited,
      ]).then(([o, e]) => (o + e).trim());
      const early = await Promise.race([answer, Bun.sleep(after).then(() => undefined)]);
      if (early !== undefined && busy.test(early)) {
        refused++;
        await Bun.sleep(500);
        continue;
      }
      if (refused > 0)
        console.log(`driver: ${args.slice(0, 2).join(' ')} waited out ${refused} busy refusals`);
      if (early !== undefined) {
        touched(args, early);
        throw new Error(
          `${args.join(' ')} ended before ${after} ms, so nothing was read while it held: ${early.split('\n')[0]}`,
        );
      }
      const seen = await during();
      const out = await answer;
      if (busy.test(out)) {
        refused++;
        await Bun.sleep(500);
        continue;
      }
      touched(args, out);
      return { seen, out };
    }
  };
  return { drive, driveWhile };
};

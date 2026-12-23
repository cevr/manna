/* oxlint-disable effect/noGlobals, effect/noAsyncFunction -- the simulator's screen filmed, a host boundary: it runs simctl's recorder. */

import { folder, namesIn, removed } from './ios-files';
import { framesOf } from './ios-pictures';
import { fileIn, shots, simulator } from './ios-shapes';
import { start } from './ios-spawn';

/** What to film: the frames' names, ffmpeg's filter over them, and how long the recorder runs before the act. */
interface Film {
  readonly udid: string;
  readonly name: string;
  readonly filter: string;
  readonly lead?: number;
  readonly type?: 'bmp' | 'png';
  /** Whether the frames' files stay, for a reader that comes back to them. */
  readonly kept?: boolean;
}

/**
 * The screen filmed while `act` runs and `ms` after it, each frame read by
 * `read` in order, the film and its frames removed after: a film of a whole
 * step's checks would fill the disk. No frames when the recorder wrote none.
 */
export const filmed = async <A>(
  { udid, name, filter, lead = 1500, type = 'bmp', kept = false }: Film,
  act: () => Promise<unknown>,
  ms: number,
  read: (path: string) => Promise<A>,
): Promise<Array<A>> => {
  const dir = `${shots}/${name}-${Date.now()}`;
  await folder(dir);
  const video = `${dir}.mp4`;
  const recorder = start([
    'xcrun',
    'simctl',
    'io',
    simulator(udid),
    'recordVideo',
    '--codec=h264',
    '--force',
    fileIn(video),
  ]);
  await Bun.sleep(lead);
  await act();
  await Bun.sleep(ms);
  recorder.kill('SIGINT');
  await recorder.exited;
  const written = await framesOf(video, filter, `${dir}/%04d.${type}`);
  const frames: Array<A> = [];
  for (const f of await namesIn(dir)) if (written) frames.push(await read(`${dir}/${f}`));
  if (!kept) await removed(dir);
  await removed(video);
  return frames;
};

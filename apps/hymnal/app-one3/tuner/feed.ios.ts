import { Clock, Effect } from 'effect';
import { One } from 'one';

const documents = () => One.FileSystem.getDirectories().documents;
const seam = () => new One.FileSystem.File(documents(), 'hymnal-tuner-feed');

/**
 * Whether a `?feed=` link may feed the tuner a tone in place of the ear: only
 * where the app's documents hold `hymnal-tuner-feed`, a test seam only the
 * simulator drive writes (into the simulator's copy of the app), as v2 fed
 * only a development build.
 */
export const feedOn = (): boolean => seam().exists;

/** What the seam's file says to feed in place of the link's tone (`script.ts`). */
export const scriptText = (): string => seam().textSync();

/** Writes `line` with the time in ms into the documents' `hymnal-tuner-log`, where the simulator drive reads what a fed tuner did, and each request for the microphone: called only by a fed source, or where the seam's file is. */
export const note = (line: string): void => {
  const at = Effect.runSync(Clock.currentTimeMillis);
  new One.FileSystem.File(documents(), 'hymnal-tuner-log').writeSync(`${at} ${line}\n`, {
    append: true,
  });
};

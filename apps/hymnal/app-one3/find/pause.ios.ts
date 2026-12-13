import { One } from 'one';

import { PAUSE } from '~/hymns/meaning';

/**
 * How long the typing must stand before the hymns about the query are
 * looked up: v2's `PAUSE`, or the milliseconds written in the app's
 * documents as `hymnal-about-pause`, a test seam only the pilot writes
 * (into the simulator's copy of the app) so the rows can come in during a
 * drag.
 */
export const aboutPause = (): number => {
  const seam = new One.FileSystem.File(
    One.FileSystem.getDirectories().documents,
    'hymnal-about-pause',
  );
  const set = (seam.exists && Number(seam.textSync().trim())) || Number.NaN;
  return (Number.isFinite(set) && set > 0 && set) || PAUSE;
};

import { One } from 'one';

/**
 * Whether a `?feed=` link may feed the tuner a tone in place of the ear: only
 * where the app's documents hold `hymnal-tuner-feed`, a test seam only the
 * simulator drive writes (into the simulator's copy of the app), as v2 fed
 * only a development build.
 */
export const feedOn = (): boolean =>
  new One.FileSystem.File(One.FileSystem.getDirectories().documents, 'hymnal-tuner-feed').exists;

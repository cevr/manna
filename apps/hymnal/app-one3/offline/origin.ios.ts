import { One } from 'one';

import { HYMNS_ORIGIN } from '~/remote';

/**
 * Where the recordings are fetched and streamed from: the recordings' host,
 * unless the app's documents hold `hymnal-recordings-origin`, a test seam
 * only the simulator drive writes (into the simulator's copy of the app),
 * naming a server on the Mac it can stop to take the network away, as v2's
 * development build read `VITE_HYMNAL_RECORDINGS_ORIGIN`.
 */
export const recordingsOrigin = (): string => {
  const seam = new One.FileSystem.File(
    One.FileSystem.getDirectories().documents,
    'hymnal-recordings-origin',
  );
  if (!seam.exists) return HYMNS_ORIGIN;
  return seam.textSync().trim() || HYMNS_ORIGIN;
};

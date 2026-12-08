import { Database } from 'one/database';

/** One 3's `openKeyValue`, read in place of `src/key-value.ts` (`alias` in one.config.ts). */
export const openKeyValue = (options) => Database.openKeyValue(options);

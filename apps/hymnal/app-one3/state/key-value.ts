/**
 * One 3's synchronous key-value store, opened by name: SQLite on a phone,
 * local storage on the web. The shared settings store (`src/settings-store.ts`)
 * reads it as `~/key-value`, which this app's build and tsconfig send here
 * in place of v2's `src/key-value.ts`.
 */

import { Database } from 'one/database';

export const openKeyValue = (options: { readonly name: string }) => Database.openKeyValue(options);

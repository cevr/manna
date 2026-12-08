import { One } from 'one';

/**
 * Opens One's synchronous key-value store by name: SQLite on a phone, local
 * storage on the web. One 2 serves it as `One.Database`; One 3 moved it to
 * `one/database`, so its build reads this module from
 * `vite/key-value.one3.js` instead (`alias` in one.config.ts).
 */
export const openKeyValue = (options: { readonly name: string }) =>
  One.Database.openKeyValue(options);

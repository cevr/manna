import { KJV_BOOK_ID } from '@manna/core/egw-db';

/** The one line a command that read Bible links ends with when some wait for the KJV; none
 *  when none do. */
export const waitingLines = (waiting: number): readonly string[] => {
  if (waiting === 0) return [];
  return [
    `${String(waiting)} link(s) that print only verse numbers were read without the KJV and name fewer verses than they list: run \`manna egw download --id ${String(KJV_BOOK_ID)}\` if the corpus lacks it, then \`manna egw relink\``,
  ];
};

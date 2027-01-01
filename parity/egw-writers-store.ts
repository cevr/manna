import { Effect, Path } from 'effect';

import { SCHEMA } from './egw-read-store.ts';
import { makeStore } from './fixtures.ts';
import type { World } from './suite.ts';
import { root } from './world.ts';

/** The books of the KJV that the fixture holds, by number: enough to quote. */
const KJV_BOOKS = {
  1: 'Genesis',
  2: 'Exodus',
  23: 'Isaiah',
  27: 'Daniel',
  40: 'Matthew',
  43: 'John',
  45: 'Romans',
  65: 'Jude',
  66: 'Revelation',
};

const AT = '2020-01-01T00:00:00.000Z';

export const sqlText = (value: string): string => `'${value.replaceAll("'", "''")}'`;

/** The KJV as the library's publication 1965 holds it. */
const kjv = (bible: string): string => `
ATTACH ${sqlText(bible)} AS bible;
INSERT INTO books VALUES (1965, 'KJV', 'King James Version', 'KJV', 0, '${AT}', 'bible', NULL, 1, 'bible');
INSERT INTO paragraphs
SELECT 1965, 'KJV ' || rowid, '1965.' || rowid,
  'KJV — ' || CASE book ${Object.entries(KJV_BOOKS)
    .map(([number, name]) => `WHEN ${number} THEN '${name}'`)
    .join(' ')} END || ' ' || chapter || ':' || verse,
  NULL, json_array(json_object('_tag', 'Text', 'text', verse || ' ' || text)), verse || ' ' || text,
  rowid, 'p', NULL, chapter, verse, 0, '${AT}', '${AT}'
FROM bible.verses WHERE version_code = 'KJV' AND book IN (${Object.keys(KJV_BOOKS).join(', ')})
ORDER BY rowid;
UPDATE books SET paragraph_count = (SELECT count(*) FROM paragraphs) WHERE book_id = 1965;
`;

const LAYOUT = `
PRAGMA journal_mode = WAL;
${SCHEMA}
INSERT INTO schema_versions VALUES ('egw_paragraphs', 3);
INSERT INTO link_revision VALUES (1, 'the fixture');
`;

/** A paragraph's insert; its reference code is its place in the book. */
export const paragraphRow = (
  book: number,
  code: string,
  order: number,
  nodes: string,
  element = 'p',
): string =>
  `INSERT INTO paragraphs VALUES (${book}, '${book}.${order}', '${book}.${order}', ${sqlText(`${code} 1.${order}`)}, NULL, ${sqlText(nodes)}, 'text ${order}', ${order}, '${element}', NULL, 1, ${order}, 0, '${AT}', '${AT}');`;

export const bookRow = (book: number, code: string, title: string, author = 'An Author'): string =>
  `INSERT INTO books VALUES (${book}, ${sqlText(code)}, ${sqlText(title)}, ${sqlText(author)}, 1, '${AT}', NULL, NULL, NULL, NULL);`;

/** Makes a store of the world at `file`: the tables, the KJV unless `bare`, and
 *  `sql` after them. */
export const makeWritings = Effect.fn('makeWritings')(function* (
  world: World,
  input: { readonly file: string; readonly bare?: boolean; readonly sql?: ReadonlyArray<string> },
) {
  const path = yield* Path.Path;
  const bible = path.join(yield* root, 'packages/core/data/bible.db');
  const parts = [LAYOUT];
  if (input.bare !== true) parts.push(kjv(bible));
  yield* makeStore(world, {
    file: input.file,
    sql: [...parts, ...(input.sql ?? [])].join('\n'),
  });
});

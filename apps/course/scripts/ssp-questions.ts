/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noAsyncFunction -- a script run by hand at the desk: it reads the local corpus and writes one committed file. */
/**
 * Extracts Haskell's own "Questions for Study" of The Story of the Seer of Patmos from the local
 * corpus (`~/.bible/egw-paragraphs.db`, opened read-only) into
 * `content/ssp-questions/questions.jsonl`. Run by hand: `bun run ssp-questions`.
 */
import { Database } from 'bun:sqlite';
import { homedir } from 'node:os';
import { join } from 'node:path';

import { questionsOf, type CorpusRow } from './ssp-items.ts';

const db = new Database(join(homedir(), '.bible', 'egw-paragraphs.db'), { readonly: true });
const rows = db
  .query<CorpusRow, []>(
    `select refcode_short as ref, element_type as kind, content_text as text, page_number as page
     from paragraphs
     where book_id = 1237 and page_number between 372 and 412 and element_type in ('p', 'h4')
     order by puborder`,
  )
  .all();
db.close();

const items = questionsOf(rows);
await Bun.write(
  join(import.meta.dir, '../content/ssp-questions/questions.jsonl'),
  `${items.map((item) => JSON.stringify(item)).join('\n')}\n`,
);
console.log(`${String(items.length)} items`);

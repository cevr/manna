import { Effect, FileSystem, Option, Path, Schema } from 'effect';

import { isTeaching, logicalLines, splitOf, type Split, type TeachingFile } from './extract.ts';
import { EVAL_DIR, fail, git, readText, rowsOf } from './freeze.ts';
import { sha256Of } from './lock.ts';
import { drawn, fnvHex } from './sample.ts';
import { contentWords } from './words.ts';

/** A witness item: the claim a line of his makes, and the Ellen White paragraph it cites. */
export interface WitnessItem {
  readonly id: string;
  readonly query: string;
  readonly refcode: string;
  readonly paragraph: string;
  readonly file: string;
  readonly line: number;
  readonly split: Split;
}

/** The paragraph a refcode names in the Ellen White scope: its id and text. */
export type Resolve = (
  refcode: string,
) => Option.Option<{ readonly paragraph: string; readonly text: string }>;

/** How many items the witness test draws. */
export const WITNESS_DRAW = 60;
export const WITNESS_SEED = 1;
export const WITNESS_DIR = `${EVAL_DIR}/../witness`;
export const WITNESS_FILE = 'witness.jsonl';
export const WITNESS_LOCK = 'witness.lock';

const REFCODE = /(?<![A-Za-z0-9])(\d{0,2}[A-Z][A-Za-z]{0,5}\d?) (\d{1,4})\.(\d{1,3})(?![\d.]*\d)/gu;
const VERSE_REF =
  /(?<![A-Za-z])(?:[1-3] ?)?[A-Z][a-z]+\.? \d{1,3}:\d{1,3}(?:\s?[-–]\s?\d{1,3})?(?:,\s?\d{1,3})*/gu;
/** A claim left with a hole where a reference stood: a function word or a lone mark before
 *  punctuation, or two function words in a row. */
const BROKEN =
  /\b(?:and|or|of|to|in|the|with|by|a|an|see|cf)\s*[:;,.]|\s[:;,.](?:\s|$)|\b(?:the|a|of|and) (?:and|is|of|the)\b/iu;
/** A working note rather than a claim. */
const NOTE = /\b(?:will quote|quote fully|slide \d+|suggested placement|todo|tbd)\b/iu;
const QUOTED = /["“][^"”]*["”]/gu;

/** The line's claim in his own words: the citation, quoted words, verse references and
 *  markdown taken out. */
export const claimOf = (line: string): string =>
  line
    .replace(QUOTED, ' ')
    .replace(REFCODE, ' ')
    .replace(VERSE_REF, ' ')
    .replace(/\[[A-Z][A-Za-z.' ]*(?:,\s*)?\]/gu, ' ')
    .replace(/[*_`>#|[\]()]/gu, ' ')
    .replace(/^\s*(?:[-+]|\d+[.)])\s+/u, ' ')
    .replace(/\s+[—–-]\s+/gu, ' ')
    .replace(/\s+/gu, ' ')
    .replace(/^[\s,.;:—–→-]+|[\s,;:—–→-]+$/gu, '')
    .replace(/^(?:\d+[.)]\s*)?(?:[A-Z][a-z]+:\s*)?/u, '')
    .trim();

const plain = (text: string): readonly string[] =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/u)
    .filter((word) => word !== '');

/** Whether five words in a row of the claim stand in the paragraph: a quote, not a claim. */
export const quotes = (claim: string, paragraph: string): boolean => {
  const words = plain(claim);
  const text = ` ${plain(paragraph).join(' ')} `;
  for (let at = 0; at + 5 <= words.length; at += 1) {
    if (text.includes(` ${words.slice(at, at + 5).join(' ')} `)) return true;
  }
  return false;
};

type Outcome =
  | { readonly _tag: 'drop'; readonly reason: string }
  | { readonly _tag: 'item'; readonly item: WitnessItem };

const drop = (reason: string): Outcome => ({ _tag: 'drop', reason });

/** Why a line gives no witness item, or the item; the reasons are counted in the lock. */
const itemOf = (
  file: TeachingFile,
  logical: { readonly line: number; readonly text: string },
  resolve: Resolve,
): Outcome => {
  const text = logical.text.trim();
  const codes = [...new Set([...text.matchAll(REFCODE)].map((m) => `${m[1]} ${m[2]}.${m[3]}`))];
  if (codes.length === 0) return drop('no refcode');
  if (/^(?:#|>|\|)/u.test(text)) return drop('a heading, quote or table row');
  if (codes.length > 1) return drop('cites more than one paragraph');
  const refcode = codes[0] ?? '';
  const target = resolve(refcode);
  if (Option.isNone(target)) return drop('refcode outside the Ellen White scope');
  const claim = claimOf(text);
  const words = claim.split(' ').length;
  if (words < 6) return drop('claim under six words');
  if (words > 40) return drop('claim over 40 words');
  if (contentWords(claim).length < 4) return drop('claim under four content words');
  if (NOTE.test(claim)) return drop('a note to himself');
  if (BROKEN.test(claim)) return drop('claim broken where a reference was taken out');
  if (quotes(claim, target.value.text)) return drop('claim quotes its paragraph');
  return {
    _tag: 'item',
    item: {
      id: `w-${fnvHex(`${file.path}:${logical.line}:${refcode}`)}`,
      query: claim,
      refcode,
      paragraph: target.value.paragraph,
      file: file.path,
      line: logical.line,
      split: splitOf(file.path),
    },
  };
};

/** The witness pool from his teaching files, one item per paragraph (the first line citing it),
 *  and the count of lines dropped for each reason. */
export const witnessPool = (files: readonly TeachingFile[], resolve: Resolve) => {
  const dropped = new Map<string, number>();
  const pool = new Map<string, WitnessItem>();
  for (const file of files.filter((f) => isTeaching(f.path))) {
    for (const logical of logicalLines(file.text)) {
      const outcome = itemOf(file, logical, resolve);
      if (outcome._tag === 'drop') {
        const reason = outcome.reason;
        if (reason !== 'no refcode') dropped.set(reason, (dropped.get(reason) ?? 0) + 1);
      } else if (pool.has(outcome.item.paragraph)) {
        dropped.set('paragraph already drawn', (dropped.get('paragraph already drawn') ?? 0) + 1);
      } else {
        pool.set(outcome.item.paragraph, outcome.item);
      }
    }
  }
  return {
    pool: [...pool.values()],
    dropped: [...dropped].toSorted(([a], [b]) => a.localeCompare(b)),
  };
};

export const WitnessRow = Schema.fromJsonString(
  Schema.Struct({
    id: Schema.String,
    query: Schema.String,
    refcode: Schema.String,
    paragraph: Schema.String,
    file: Schema.String,
    line: Schema.Finite,
    split: Schema.Literals(['dev', 'held-out']),
  }),
);

const lockLines = (input: {
  readonly source: string;
  readonly counts: ReadonlyArray<readonly [string, number]>;
  readonly sum: string;
}): string =>
  [
    'ties-eval witness v1',
    `seed ${WITNESS_SEED}`,
    `source ${input.source} packages/cli/outputs`,
    ...input.counts.map(([name, count]) => `count ${count} ${name}`),
    `sha256 ${input.sum} ${WITNESS_FILE}`,
  ].join('\n') + '\n';

/** Draws and writes the witness test once, from the teaching files at the main test's source
 *  commit; a witness lock already there stops it. */
export const freezeWitness = Effect.fn('tiesEval.freezeWitness')(function* (
  source: string,
  resolve: Resolve,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const lockPath = path.join(WITNESS_DIR, WITNESS_LOCK);
  if (yield* fs.exists(lockPath))
    return yield* fail(`${WITNESS_LOCK} exists: the witness test is frozen`);
  const paths = rowsOf(
    yield* git(['ls-tree', '-r', '--name-only', source, '--', 'packages/cli/outputs']),
  ).filter(isTeaching);
  const files = yield* Effect.forEach(
    paths,
    (file) => Effect.map(git(['show', `${source}:${file}`]), (text) => ({ path: file, text })),
    { concurrency: 8 },
  );
  const { pool, dropped } = witnessPool(files, resolve);
  if (pool.length < WITNESS_DRAW) {
    return yield* fail(`only ${pool.length} clean witness items, under ${WITNESS_DRAW}`);
  }
  const items = drawn(pool, (item) => item.id, WITNESS_SEED, WITNESS_DRAW);
  const lines = yield* Effect.forEach(items, (item) => Schema.encodeEffect(WitnessRow)(item));
  yield* fs.makeDirectory(WITNESS_DIR, { recursive: true });
  const file = path.join(WITNESS_DIR, WITNESS_FILE);
  yield* fs.writeFileString(file, `${lines.join('\n')}\n`);
  const counts: ReadonlyArray<readonly [string, number]> = [
    ['teaching files read', files.length],
    ['pool', pool.length],
    ...dropped.map(([reason, count]): readonly [string, number] => [`dropped: ${reason}`, count]),
  ];
  yield* fs.writeFileString(lockPath, lockLines({ source, counts, sum: yield* sha256Of(file) }));
  return items;
});

/** The frozen witness test; a file not the locked one fails. */
export const loadWitness = Effect.fn('tiesEval.loadWitness')(function* () {
  const path = yield* Path.Path;
  const lock = yield* readText(path.join(WITNESS_DIR, WITNESS_LOCK));
  const file = path.join(WITNESS_DIR, WITNESS_FILE);
  const locked = /^sha256 (\S+) /mu.exec(lock)?.[1] ?? '';
  const sum = yield* sha256Of(file);
  if (sum !== locked) return yield* fail(`${WITNESS_FILE} changed since ${WITNESS_LOCK}`);
  const items = yield* Effect.forEach(rowsOf(yield* readText(file)), (row) =>
    Schema.decodeEffect(WitnessRow)(row),
  );
  return { items, sum };
});

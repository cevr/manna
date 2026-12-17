import { BibleDatabase } from '@manna/core/bible-db';
import {
  citedVerses,
  Find,
  FIND_WEIGHTS,
  findGeometry,
  keyVerse,
  nearest,
  verseKey,
  type Weighing,
} from '@manna/core/find';
import { looseParagraphs, looseVerses, refsOf, TOKENIZER } from '@manna/core/find/bun';
import { pioneerBook } from '@manna/core/pioneer-line';
import { tiesIn } from '@manna/core/ties';
import { tiesReaderOf } from '@manna/core/ties/bun';
import type { Database } from 'bun:sqlite';
import { Clock, Console, Effect, FileSystem, Option, Schema } from 'effect';

import {
  loadEncoder,
  loadReranker,
  MODELS,
  RERANKER,
  type ModelHomes,
  type ModelSpec,
} from './embed.ts';
import type { FindGroup, FindItem, TiePair } from './extract.ts';
import type { Span } from './refs.ts';
import { fnv } from './sample.ts';
import { findToday, rankIn, tiesToday } from './score.ts';
import { rulingLines } from './scratch.ts';
import { cell, median } from './stats.ts';
import { bestOn, fused, weightGrid } from './tune.ts';
import { geometryMatrix, rowOf, verseVectors, type VerseVectors } from './vectors.ts';
import { WITNESS_DEPTH, type Answer } from './witness-score.ts';
import type { WitnessItem } from './witness.ts';

/** How many results a leg hands to fusion and the reranker. */
const POOL = 50;

/** One leg's answer per item: where the meant verse came (0 for not at all) and how long it took. */
interface Scored {
  readonly name: string;
  readonly seed?: string;
  readonly about: string;
  readonly ranks: ReadonlyMap<string, number>;
  readonly ms: ReadonlyMap<string, number>;
}

/** A leg that returns a ranked verse list per item, kept for fusion. */
export interface Listed extends Scored {
  readonly lists: ReadonlyMap<string, readonly number[]>;
}

const pad = (text: string | number, width: number) => String(text).padEnd(width);

const verseOf = (key: number) => {
  const [book, chapter, verse] = keyVerse(key);
  return { book, chapter, verse };
};

/** Where the first verse inside the spans comes in a list of verse keys, 1 for first. */
export const rankOfKeys = (keys: readonly number[], spans: readonly Span[]): number =>
  rankIn(keys.map(verseOf), spans);

const now = Clock.currentTimeNanos;
const since = (started: bigint) => Effect.map(now, (end) => Number(end - started) / 1e6);

/** Runs a list-returning search over every item, timing each. */
const listed = Effect.fn('tiesEval.listed')(function* <R>(input: {
  readonly name: string;
  readonly about: string;
  readonly items: readonly FindItem[];
  readonly search: (query: string) => Effect.Effect<readonly number[], never, R>;
}) {
  const lists = new Map<string, readonly number[]>();
  const ms = new Map<string, number>();
  for (const item of input.items) {
    const started = yield* now;
    lists.set(item.id, yield* input.search(item.query));
    ms.set(item.id, yield* since(started));
  }
  return withRanks({ name: input.name, about: input.about, lists, ms }, input.items);
});

const withRanks = (leg: Omit<Listed, 'ranks'>, items: readonly FindItem[]): Listed => ({
  ...leg,
  ranks: new Map(
    items.map((item) => [item.id, rankOfKeys(leg.lists.get(item.id) ?? [], item.spans)]),
  ),
});

const GROUPS: readonly FindGroup[] = ['gloss', 'map', 'garbled'];
const SPLITS = ['dev', 'held-out'] as const;

/** The find table of one leg: per group and split, the item count, top-1, top-3 and top-10 hit
 *  rates in percent with their 95% bootstrap interval, and the median time per query. */
export const findLines = (leg: Scored, items: readonly FindItem[]): readonly string[] => [
  `\nfind, leg ${leg.name}: ${leg.about}`,
  `  ${pad('group', 8)} ${pad('split', 9)} ${pad('n', 4)} ${pad('top1', 13)} ${pad('top3', 13)} ${pad('top10', 13)} ms`,
  ...GROUPS.flatMap((group) =>
    SPLITS.map((split) => {
      const rows = items.filter((item) => item.group === group && item.split === split);
      const ranks = rows.map((item) => leg.ranks.get(item.id) ?? 0);
      const ms = median(rows.map((item) => leg.ms.get(item.id) ?? 0));
      const seed = (k: number) => fnv(`${leg.seed ?? leg.name}:${group}:${split}:${k}`);
      return `  ${pad(group, 8)} ${pad(split, 9)} ${pad(rows.length, 4)} ${pad(cell(ranks, 1, seed(1)), 13)} ${pad(cell(ranks, 3, seed(3)), 13)} ${pad(cell(ranks, 10, seed(10)), 13)} ${ms.toFixed(1)}`;
    }),
  ),
];

/** The ties table of one leg: per split, the pair count and the top-10 hit rate with its interval
 *  (and, for a leg with no depth, the rate at any depth). */
const tieLines = (leg: Scored, pairs: readonly TiePair[], k: number): readonly string[] => [
  `\nties, leg ${leg.name}: ${leg.about}`,
  `  ${pad('split', 9)} ${pad('n', 4)} ${pad(`top${k}`, 13)} ms`,
  ...(['all', ...SPLITS] as const).map((split) => {
    const rows = pairs.filter((pair) => split === 'all' || pair.split === split);
    const ranks = rows.map((pair) => leg.ranks.get(pair.id) ?? 0);
    const ms = median(rows.map((pair) => leg.ms.get(pair.id) ?? 0));
    return `  ${pad(split, 9)} ${pad(rows.length, 4)} ${pad(cell(ranks, k, fnv(`${leg.name}:${split}`)), 13)} ${ms.toFixed(1)}`;
  }),
];

/** The witness table: per leg and split, top-1, top-5 and top-20. */
const witnessLines = (
  name: string,
  about: string,
  items: readonly WitnessItem[],
  answers: readonly Answer[],
): readonly string[] => {
  const ranks = new Map(
    items.map((item, at) => [item.id, (answers[at]?.ids ?? []).indexOf(item.paragraph) + 1]),
  );
  const ms = new Map(items.map((item, at) => [item.id, answers[at]?.ms ?? 0]));
  return [
    `\nwitness, leg ${name}: ${about}`,
    `  ${pad('split', 9)} ${pad('n', 4)} ${pad('top1', 13)} ${pad('top5', 13)} ${pad('top20', 13)} ms`,
    ...(['all', ...SPLITS] as const).map((split) => {
      const rows = items.filter((item) => split === 'all' || item.split === split);
      const got = rows.map((item) => ranks.get(item.id) ?? 0);
      const seed = (k: number) => fnv(`witness:${name}:${split}:${k}`);
      const median_ms = median(rows.map((item) => ms.get(item.id) ?? 0));
      return `  ${pad(split, 9)} ${pad(rows.length, 4)} ${pad(cell(got, 1, seed(1)), 13)} ${pad(cell(got, 5, seed(5)), 13)} ${pad(cell(got, WITNESS_DEPTH, seed(20)), 13)} ${median_ms.toFixed(1)}`;
    }),
  ];
};

const print = (lines: readonly string[]) => Effect.forEach(lines, (line) => Console.log(line));

/** Fuses legs' lists per item at weights tuned on the dev items only. */
export const fusion = (
  name: string,
  legs: readonly Listed[],
  items: readonly FindItem[],
): Listed => {
  const dev = items.filter((item) => item.split === 'dev');
  const listsOf = (item: FindItem) => legs.map((leg) => leg.lists.get(item.id) ?? []);
  const weights = bestOn(weightGrid(legs.length, [1, 0.5, 2, 3]), (vector) =>
    dev.map((item) => rankOfKeys(fused(listsOf(item), vector), item.spans)),
  );
  const lists = new Map(
    items.map((item) => [item.id, fused(listsOf(item), weights).slice(0, POOL)]),
  );
  const ms = new Map(
    items.map((item) => [item.id, legs.reduce((sum, leg) => sum + (leg.ms.get(item.id) ?? 0), 0)]),
  );
  return withRanks(
    {
      name,
      about: `reciprocal-rank fusion (core fuse, k 60) of ${legs.map((leg) => leg.name).join(' + ')}, weights ${weights.join(' / ')} tuned on dev; ms is the legs' sum`,
      lists,
      ms,
    },
    items,
  );
};

/** Everything the legs read: the scratch indexes, the verses and the model homes. */
interface Inputs {
  readonly versesDb: Database;
  readonly pioneerDb: Database;
  readonly verses: ReadonlyMap<number, string>;
  readonly cache: string;
  readonly homes: ModelHomes;
}

/** The vector legs of one model over the verse index: full width, and for the current model the
 *  geometry the current search uses too. */
const vectorLegs = Effect.fn('tiesEval.vectorLegs')(function* (
  spec: ModelSpec,
  inputs: Inputs,
  items: readonly FindItem[],
  pairs: readonly TiePair[],
) {
  const keys = [...inputs.verses.keys()];
  const vectors: VerseVectors = yield* verseVectors({
    spec,
    texts: [...inputs.verses.values()],
    cache: inputs.cache,
    homes: inputs.homes,
  });
  const encode = yield* loadEncoder(spec, inputs.homes);
  const geometry = Option.liftPredicate(spec, (s) => s.name === 'gemma').pipe(
    Option.map(() => geometryMatrix(vectors)),
  );
  const full = new Map<string, readonly number[]>();
  const small = new Map<string, readonly number[]>();
  const fullMs = new Map<string, number>();
  const smallMs = new Map<string, number>();
  for (const item of items) {
    const started = yield* now;
    const [query = new Float32Array(vectors.dims)] = yield* encode([spec.query + item.query]);
    const embedded = yield* since(started);
    const scan = yield* now;
    full.set(
      item.id,
      nearest({ matrix: vectors.matrix, dims: vectors.dims, query, k: POOL }).map(
        (row) => keys[row] ?? 0,
      ),
    );
    fullMs.set(item.id, embedded + (yield* since(scan)));
    if (Option.isSome(geometry)) {
      const scanSmall = yield* now;
      const q = findGeometry(query);
      small.set(
        item.id,
        nearest({ matrix: geometry.value, dims: 256, query: q, k: POOL }).map(
          (row) => keys[row] ?? 0,
        ),
      );
      smallMs.set(item.id, embedded + (yield* since(scanSmall)));
    }
  }
  const row = new Map(keys.map((key, at) => [key, at]));
  const neighbours = (
    matrix: Float32Array | Int8Array,
    dims: number,
    vectorOf: (at: number) => Float32Array | Int8Array,
  ) =>
    Effect.gen(function* () {
      const ranks = new Map<string, number>();
      const ms = new Map<string, number>();
      for (const pair of pairs) {
        const at = row.get(verseKey(...pair.fromVerse)) ?? -1;
        const started = yield* now;
        const near = nearest({ matrix, dims, query: vectorOf(Math.max(at, 0)), k: 10, skip: at });
        ms.set(pair.id, yield* since(started));
        ranks.set(
          pair.id,
          rankOfKeys(
            near.map((r) => keys[r] ?? 0),
            pair.toSpans,
          ),
        );
      }
      return { ranks, ms };
    });
  const built = `${keys.length} verses embedded in ${(vectors.seconds / 60).toFixed(1)} min (${(keys.length / Math.max(vectors.seconds, 1e-9)).toFixed(1)} verses/s), ${(vectors.bytes / 1e6).toFixed(1)} MB as float32 ${vectors.dims}-d`;
  const prompts = `query prompt "${spec.query}", document prompt "${spec.document}"`;
  const fullLeg = withRanks(
    {
      name: `${spec.name}-${vectors.dims}`,
      about: `${spec.id} (${spec.licence}), full ${vectors.dims}-d cosine; ${prompts}; ${built}`,
      lists: full,
      ms: fullMs,
    },
    items,
  );
  const fullTies = yield* neighbours(vectors.matrix, vectors.dims, (at) =>
    rowOf(vectors.matrix, vectors.dims, at),
  );
  const fullTie: Scored = {
    name: fullLeg.name,
    about: `the 10 nearest verses by ${spec.id}, ${vectors.dims}-d`,
    ...fullTies,
  };
  if (Option.isNone(geometry)) return { find: [fullLeg], ties: [fullTie] };
  const g = geometry.value;
  const smallLeg = withRanks(
    {
      name: 'gemma-256 (current)',
      about: `${spec.id} as the search indexes it today: 256-d MRL, int8; ${prompts}; ${built}`,
      lists: small,
      ms: smallMs,
    },
    items,
  );
  const smallTies = yield* neighbours(g, 256, (at) => g.subarray(at * 256, (at + 1) * 256));
  const smallTie: Scored = {
    name: smallLeg.name,
    about:
      'the 10 nearest verses by the current model in the geometry the search uses (256-d int8)',
    ...smallTies,
  };
  return { find: [smallLeg, fullLeg], ties: [smallTie, fullTie] };
});

/** The co-citation find leg: the pioneer paragraphs the loose words find, then the verses they
 *  cite, counted; depth and weighing tuned on dev. */
const cocitationLeg = Effect.fn('tiesEval.cocitationLeg')(function* (
  inputs: Inputs,
  items: readonly FindItem[],
) {
  const search = looseParagraphs(inputs.pioneerDb);
  const refs = refsOf(inputs.pioneerDb);
  const paragraphs = new Map<string, readonly number[]>();
  const ms = new Map<string, number>();
  for (const item of items) {
    const started = yield* now;
    paragraphs.set(item.id, search(item.query, 200));
    ms.set(item.id, yield* since(started));
  }
  const settings = [10, 25, 50, 100, 200].flatMap((depth) =>
    (['count', 'rank'] as const satisfies readonly Weighing[]).map((weighing) => ({
      depth,
      weighing,
    })),
  );
  const listFor = (
    item: FindItem,
    setting: { readonly depth: number; readonly weighing: Weighing },
  ) =>
    citedVerses({ paragraphs: paragraphs.get(item.id) ?? [], refsOf: refs, ...setting }).slice(
      0,
      POOL,
    );
  const dev = items.filter((item) => item.split === 'dev');
  const best = bestOn(settings, (setting) =>
    dev.map((item) => rankOfKeys(listFor(item, setting), item.spans)),
  );
  const lists = new Map(items.map((item) => [item.id, listFor(item, best)]));
  return withRanks(
    {
      name: 'cocite',
      about: `BM25 (FTS5 ${TOKENIZER}, OR of content words) over pioneer-line paragraphs that cite a verse, then the verses the first ${best.depth} cite, weighed by ${best.weighing} (tuned on dev)`,
      lists,
      ms,
    },
    items,
  );
});

/** The rerank leg: the cross-encoder reorders a fused top 50. */
const rerankLeg = Effect.fn('tiesEval.rerankLeg')(function* (
  base: Listed,
  inputs: Inputs,
  items: readonly FindItem[],
) {
  const rerank = yield* loadReranker(inputs.homes);
  const lists = new Map<string, readonly number[]>();
  const ms = new Map<string, number>();
  for (const item of items) {
    const pool = base.lists.get(item.id) ?? [];
    const started = yield* now;
    const scores = yield* rerank(
      item.query,
      pool.map((key) => inputs.verses.get(key) ?? ''),
    );
    lists.set(
      item.id,
      pool
        .map((key, at) => ({ key, score: scores[at] ?? 0 }))
        .toSorted((a, b) => b.score - a.score)
        .map((entry) => entry.key),
    );
    ms.set(item.id, (base.ms.get(item.id) ?? 0) + (yield* since(started)));
  }
  return withRanks(
    {
      name: `rerank(${base.name})`,
      about: `${RERANKER.id} (${RERANKER.licence}) cross-encoder over the top ${POOL} of ${base.name}; ms includes the fusion's legs`,
      lists,
      ms,
    },
    items,
  );
});

const RanksFile = Schema.fromJsonString(
  Schema.Array(
    Schema.Struct({
      id: Schema.String,
      group: Schema.String,
      split: Schema.String,
      query: Schema.String,
      verse: Schema.String,
      ranks: Schema.Record(Schema.String, Schema.Finite),
    }),
  ),
);

/** Each item with the rank every leg gave its verse, for picking examples. */
const ranksJson = (legs: readonly Scored[], items: readonly FindItem[]): string =>
  Schema.encodeSync(RanksFile)(
    items.map((item) => ({
      id: item.id,
      group: item.group,
      split: item.split,
      query: item.query,
      verse: item.verse,
      ranks: Object.fromEntries(legs.map((leg) => [leg.name, leg.ranks.get(item.id) ?? 0])),
    })),
  );

/** Which legs a run prints. */
export type LegName =
  | 'loose'
  | 'vectors'
  | 'cocite'
  | 'fusion'
  | 'rerank'
  | 'ties'
  | 'today'
  | 'find';

/** The find leg: core's shipped `manna find` (the function the CLI calls) over every item, its
 *  indexes made by the shipped build; its intervals seeded as the three-way fusion's, so the same
 *  ranks print the same cells. */
export const findLeg = Effect.fn('tiesEval.findLeg')(function* (
  dir: string,
  items: readonly FindItem[],
) {
  const find = yield* Find;
  const built = yield* find.build;
  yield* print(built.map((one) => `find build: ${one.said} (${one.file})`));
  const leg = yield* listed({
    name: 'find',
    about: `manna find as shipped (@manna/core/find: loose ${FIND_WEIGHTS.loose}, vectors ${FIND_WEIGHTS.vectors}, co-citation ${FIND_WEIGHTS.cocite}) over the indexes its build made in ${dir}; intervals seeded as loose+gemma+cocite`,
    items,
    search: (query) =>
      find.search(query, { limit: POOL, book: Option.none() }).pipe(
        Effect.map((results) => results.map((result) => result.key)),
        Effect.orDie,
      ),
  });
  return { ...leg, seed: 'loose+gemma+cocite' };
});

const todayLeg = Effect.fn('tiesEval.todayLeg')(function* (items: readonly FindItem[]) {
  const ranks = new Map<string, number>();
  const ms = new Map<string, number>();
  for (const item of items) {
    const started = yield* now;
    const [got] = yield* findToday([item]);
    ms.set(item.id, yield* since(started));
    ranks.set(item.id, got?.rank ?? 0);
  }
  return {
    name: 'today',
    about:
      'manna verse "<query>": one exact phrase (parseBibleQuery, then BibleService.search, 10 results)',
    ranks,
    ms,
  } satisfies Scored;
});

const crossRefTies = Effect.fn('tiesEval.crossRefTies')(function* (pairs: readonly TiePair[]) {
  const db = yield* BibleDatabase;
  const today = yield* tiesToday(pairs);
  const any = new Map<string, number>();
  for (const pair of pairs) {
    const rows = yield* db.getCrossRefs(...pair.fromVerse);
    const found = rows.some((row) => {
      const first = Option.getOrElse(row.verse, () => 0);
      const last = Option.getOrElse(row.verseEnd, () => first);
      return pair.toSpans.some(
        ([b, c, v, e]) =>
          b === row.book && c === row.chapter && (first === 0 || (v <= last && e >= first)),
      );
    });
    any.set(pair.id, Number(found));
  }
  return [
    {
      leg: {
        name: 'cross_refs',
        about: 'the first 10 bible.db cross_refs rows (today)',
        ranks: new Map(today.map((r) => [r.id, r.rank])),
        ms: new Map(),
      },
      k: 10,
    },
    {
      leg: {
        name: 'cross_refs-all',
        about: 'every bible.db cross_refs row (today), at any depth',
        ranks: any,
        ms: new Map(),
      },
      k: 1,
    },
  ] satisfies ReadonlyArray<{ readonly leg: Scored; readonly k: number }>;
});

const cociteTies = Effect.fn('tiesEval.cociteTies')(function* (
  inputs: Inputs,
  pairs: readonly TiePair[],
) {
  const reader = tiesReaderOf(inputs.versesDb, inputs.pioneerDb);
  const ranks = new Map<string, number>();
  const ms = new Map<string, number>();
  for (const pair of pairs) {
    const started = yield* now;
    const key = verseKey(...pair.fromVerse);
    const near = tiesIn(
      reader,
      { verses: [key], limit: 10, author: Option.none() },
      pioneerBook,
    ).map((tie) => tie.key);
    ms.set(pair.id, yield* since(started));
    ranks.set(pair.id, rankOfKeys(near, pair.toSpans));
  }
  return {
    name: 'cocite',
    about:
      'manna ties as shipped (@manna/core/ties): the 10 verses most often cited in one paragraph with the from-verse by a pioneer-line author, a page filed under two books once',
    ranks,
    ms,
  } satisfies Scored;
});

const devHits = (leg: Listed, items: readonly FindItem[]) =>
  items.filter((item) => item.split === 'dev' && hit(leg.ranks.get(item.id) ?? 0)).length;

const hit = (rank: number) => rank > 0 && rank <= 10;

/** The fused legs: loose with the current model, with co-citation, all three, and all three with
 *  the best other model on dev in the current model's place. */
const fusions = (
  loose: Listed,
  cocite: Listed,
  vectors: readonly Listed[],
  items: readonly FindItem[],
): readonly Listed[] => {
  const current = vectors.filter((leg) => leg.name.startsWith('gemma-256'));
  const others = vectors
    .filter((leg) => !leg.name.startsWith('gemma'))
    .toSorted((a, b) => devHits(b, items) - devHits(a, items))
    .slice(0, 1);
  return [
    ...current.map((leg) => fusion('loose+gemma', [loose, leg], items)),
    fusion('loose+cocite', [loose, cocite], items),
    ...current.map((leg) => fusion('loose+gemma+cocite', [loose, leg, cocite], items)),
    ...others.map((leg) => fusion(`loose+${leg.name}+cocite`, [loose, leg, cocite], items)),
  ];
};

/** Scores the find and ties legs named, printing each table. */
export const runLegs = Effect.fn('tiesEval.runLegs')(function* (
  names: ReadonlySet<LegName>,
  inputs: Inputs,
  items: readonly FindItem[],
  pairs: readonly TiePair[],
  ranksFile: Option.Option<string>,
) {
  const wants = (name: LegName) => names.has(name);
  const combined = wants('fusion') || wants('rerank');
  const find: Scored[] = [];
  const ties: Array<{ readonly leg: Scored; readonly k: number }> = [];
  if (wants('today')) find.push(yield* todayLeg(items));
  const search = looseVerses(inputs.versesDb);
  const loose = yield* listed({
    name: 'loose',
    about: `BM25 over the 31,102 KJV verses (FTS5 ${TOKENIZER}), an OR of the query's content words`,
    items,
    search: (query) => Effect.sync(() => search(query, POOL)),
  });
  if (wants('loose')) find.push(loose);
  const vectorFind: Listed[] = [];
  if (wants('vectors') || wants('ties') || combined) {
    for (const spec of MODELS) {
      const legs = yield* vectorLegs(spec, inputs, items, pairs);
      vectorFind.push(...legs.find);
      ties.push(...legs.ties.map((leg) => ({ leg, k: 10 })));
    }
  }
  if (wants('vectors')) find.push(...vectorFind);
  const cocite = yield* cocitationLeg(inputs, items);
  if (wants('cocite') || combined) {
    yield* print([
      '\npioneer line (@manna/core/pioneer-line: every corpus book ruled from its front matter), per ruling and rule, paragraphs/citations:',
      ...rulingLines(inputs.pioneerDb),
    ]);
  }
  if (wants('cocite')) find.push(cocite);
  const fused = fusions(loose, cocite, vectorFind, items);
  if (wants('fusion')) find.push(...fused);
  const base = fused.find((leg) => leg.name === 'loose+gemma+cocite');
  if (wants('rerank') && base) find.push(yield* rerankLeg(base, inputs, items));
  yield* Effect.forEach(find, (leg) => print(findLines(leg, items)));
  if (Option.isSome(ranksFile)) {
    const fs = yield* FileSystem.FileSystem;
    yield* fs.writeFileString(ranksFile.value, ranksJson(find, items));
  }
  if (!wants('ties')) return;
  yield* print(
    [
      ...(yield* crossRefTies(pairs)),
      ...ties,
      { leg: yield* cociteTies(inputs, pairs), k: 10 },
    ].flatMap(({ leg, k }) => tieLines(leg, pairs, k)),
  );
});

/** Prints the witness tables. */
export const printWitness = (
  items: readonly WitnessItem[],
  legs: Readonly<Record<'hybrid' | 'text' | 'vector' | 'loose' | 'looseVector', readonly Answer[]>>,
) =>
  print([
    ...witnessLines(
      'hybrid (today)',
      'SearchService as manna egw search answers: its FTS and the EGW vector index (vectors.bvi, gemma 256-d int8) fused by core fuse',
      items,
      legs.hybrid,
    ),
    ...witnessLines(
      'fts (today)',
      'the same SearchService with the embedder off: its FTS alone',
      items,
      legs.text,
    ),
    ...witnessLines(
      'vectors (today)',
      'the EGW vector index alone: the query embedded, scanVectorIndex top 20',
      items,
      legs.vector,
    ),
    ...witnessLines(
      'loose',
      'BM25 over the EGW paragraphs_fts (unicode61, no stemming), OR of content words',
      items,
      legs.loose,
    ),
    ...witnessLines(
      'loose+vectors',
      'core fuse of loose and vectors at equal weights (not tuned)',
      items,
      legs.looseVector,
    ),
  ]);

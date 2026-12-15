import { garble, wordsOf } from './garble.ts';
import { hopsIn, spanLabel, type Hop, type Span } from './refs.ts';
import { drawn, fnv, fnvHex } from './sample.ts';

/** A teaching file as the freeze reads it: its path in the repo and its text. */
export interface TeachingFile {
  readonly path: string;
  readonly text: string;
}

export type FindGroup = 'gloss' | 'map' | 'garbled';
export type TieKind = 'chain' | 'tangent' | 'thread';
export type Split = 'dev' | 'held-out';

/** A find item: what a reader types, and the verse meant. */
export interface FindItem {
  readonly id: string;
  readonly group: FindGroup;
  readonly query: string;
  readonly verse: string;
  readonly spans: readonly Span[];
  readonly file: string;
  readonly line: number;
  readonly split: Split;
  readonly ops: readonly string[];
}

/** A tie: two neighbouring hops of one of his own chain, tangent or thread lines. */
export interface TiePair {
  readonly id: string;
  readonly kind: TieKind;
  readonly from: string;
  readonly fromVerse: readonly [book: number, chapter: number, verse: number];
  readonly to: string;
  readonly toSpans: readonly Span[];
  readonly file: string;
  readonly line: number;
  readonly split: Split;
}

/** How many items a group draws from its pool. The MAP group takes every clean item. */
export const DRAW: Readonly<Record<FindGroup, number>> = { gloss: 70, map: 70, garbled: 70 };

/** What a freeze makes: the items, the ties, each source file's split, and the pools drawn from. */
export interface Extraction {
  readonly find: readonly FindItem[];
  readonly ties: readonly TiePair[];
  readonly files: ReadonlyArray<readonly [path: string, split: Split]>;
  readonly counts: ReadonlyArray<readonly [name: string, count: number]>;
}

/** KJV text of one verse, empty when there is none. */
export type VerseText = (book: number, chapter: number, verse: number) => string;

/** His teaching documents: markdown, not gathered or reference material, not a format or
 *  series memo (an upper-case name such as `DECISIONS.md`, or one opening with `_`). */
export const isTeaching = (path: string): boolean => {
  const name = path.slice(path.lastIndexOf('/') + 1);
  if (!path.endsWith('.md') || name.startsWith('_')) return false;
  if (/^[A-Z0-9][A-Z0-9-]*(?:-v\d+)?\.md$/u.test(name)) return false;
  return !/\/(?:reference|_raw|gather|research|review)\//u.test(path);
};

/** Held out when the path's seeded hash falls in the lowest three tenths. */
export const splitOf = (path: string): Split => {
  if (fnv(`split:${path}`) % 10 < 3) return 'held-out';
  return 'dev';
};

interface Logical {
  readonly line: number;
  readonly text: string;
}

const STARTS_BLOCK = /^(?:[-*+] |\[|#|>|\||\d+[.)] |---|\*\*)/u;

/** The file's lines with each wrapped continuation joined to the line it continues, code
 *  fences left out. */
export const logicalLines = (text: string): readonly Logical[] => {
  const out: Array<Logical> = [];
  let fenced = false;
  let open = false;
  text.split('\n').forEach((raw, index) => {
    const trimmed = raw.trim();
    if (trimmed.startsWith('```')) {
      fenced = !fenced;
      open = false;
      return;
    }
    if (fenced || trimmed === '') {
      open = false;
      return;
    }
    const last = out.at(-1);
    if (open && last && !STARTS_BLOCK.test(trimmed)) {
      out[out.length - 1] = { line: last.line, text: `${last.text} ${trimmed}` };
      return;
    }
    out.push({ line: index + 1, text: raw.trimEnd() });
    open = true;
  });
  return out;
};

const STOP = new Set(
  'the a an and or but of in on to for with by from as at is are was were be been it its this that these those his her their our your my not no so all one who what which when how why'.split(
    ' ',
  ),
);

const contentWords = (text: string) =>
  wordsOf(text).filter((word) => word.length > 2 && !STOP.has(word));

/** A phrase as a reader would type it: no markdown marks, no double quotes, no delivery
 *  note such as `(if time)` or a pointer to another study (`(see "…")`). */
const plain = (text: string) =>
  text
    .replace(/\((?:if time|see [^)]*|defined in [^)]*)\)/giu, '')
    .replace(/[*_`"“”]/gu, '')
    .replace(/\s+/gu, ' ')
    .trim();

const hasReference = (text: string) => /\d+:\d+/u.test(text) || hopsIn(text).length > 0;

const spansOf = (hops: readonly Hop[]) => hops.flatMap((hop) => hop.spans);

const verseKey = ([book, chapter, verse]: Span) => `${book}:${chapter}:${verse}`;

const VERSE_BULLET = /^\s*[-*]\s+_([^_]+?)\._?\s+"(.+)"\s*[—–]\s*(.+)$/u;
const MAP_LINE = /^\s*\d+\.\s+(.+?)\s+[—–]\s+(.+)$/u;

interface Bullet {
  readonly file: string;
  readonly line: number;
  readonly spans: readonly Span[];
  readonly quote: string;
  readonly gloss: string;
}

interface Drafted {
  readonly group: FindGroup;
  readonly query: string;
  readonly spans: readonly Span[];
  readonly file: string;
  readonly line: number;
  readonly ops: readonly string[];
}

const bulletsIn = (file: TeachingFile): readonly Bullet[] =>
  logicalLines(file.text).flatMap((logical): Bullet[] => {
    const match = VERSE_BULLET.exec(logical.text);
    if (!match) return [];
    const hops = hopsIn(match[1] ?? '');
    const spans = spansOf(hops);
    if (hops.length !== 1 || spans.length === 0) return [];
    return [
      { file: file.path, line: logical.line, spans, quote: match[2] ?? '', gloss: match[3] ?? '' },
    ];
  });

const mapsIn = (file: TeachingFile, verseText: VerseText): readonly Drafted[] => {
  const out: Array<Drafted> = [];
  let inMap = false;
  logicalLines(file.text).forEach((logical) => {
    const trimmed = logical.text.trim();
    if (/^#{1,3} /u.test(trimmed) || trimmed === '---') inMap = /^## MAP\b/u.test(trimmed);
    const match = MAP_LINE.exec(logical.text);
    if (!inMap || !match) return;
    const query = plain(match[1] ?? '');
    const spans = spansOf(hopsIn(match[2] ?? ''));
    if (spans.length === 0 || hasReference(query)) return;
    if (quotesItsVerse({ quote: '', gloss: query, spans }, verseText)) return;
    out.push({ group: 'map', query, spans, file: file.path, line: logical.line, ops: [] });
  });
  return out;
};

const KIND_OF: ReadonlyArray<readonly [TieKind, RegExp]> = [
  ['chain', /^\s*(?:[-*]\s+)?chain:/u],
  ['tangent', /\[TANGENT\]/u],
  ['thread', /\[⟲\]/u],
];

interface Draft {
  readonly kind: TieKind;
  readonly from: Span;
  readonly to: readonly Span[];
  readonly file: string;
  readonly line: number;
}

/** Neighbouring hops of his chain, tangent and thread lines. A hop naming a chapter and no
 *  verse breaks the run without making a pair; so does a hop that repeats the one before. */
const tiesIn = (file: TeachingFile, counts: Map<string, number>): readonly Draft[] =>
  logicalLines(file.text).flatMap((logical): Draft[] => {
    const text = logical.text.replace(/`[^`]*`/gu, '');
    const found = KIND_OF.filter(([, pattern]) => pattern.test(text)).map(([kind]) => kind);
    const kind = found[0];
    if (found.length === 0 || !kind) return [];
    counts.set(`lines ${kind}`, (counts.get(`lines ${kind}`) ?? 0) + 1);
    const hops = hopsIn(text);
    return hops.slice(1).flatMap((to, index): Draft[] => {
      const from = hops[index]?.spans[0];
      const same = Boolean(from) && to.spans.some((s) => verseKey(s) === verseKey(from ?? s));
      if (!from || to.spans.length === 0 || same) {
        counts.set(
          'ties dropped: a chapter-only or repeated hop',
          (counts.get('ties dropped: a chapter-only or repeated hop') ?? 0) + 1,
        );
        return [];
      }
      return [{ kind, from, to: to.spans, file: file.path, line: logical.line }];
    });
  });

const quotesItsVerse = (
  bullet: Pick<Bullet, 'quote' | 'gloss' | 'spans'>,
  verseText: VerseText,
): boolean => {
  const said = new Set(contentWords(`${bullet.quote} ${versesText(bullet.spans, verseText)}`));
  const words = contentWords(bullet.gloss);
  const shared = words.filter((word) => said.has(word)).length;
  return shared >= 0.6 * words.length;
};

const versesText = (spans: readonly Span[], verseText: VerseText) =>
  spans
    .flatMap(([book, chapter, verse, end]) =>
      Array.from({ length: end - verse + 1 }, (_, at) => verseText(book, chapter, verse + at)),
    )
    .join(' ');

const firstBy = <A>(items: readonly A[], key: (item: A) => string): readonly A[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

const glossesOf = (bullets: readonly Bullet[], verseText: VerseText, counts: Map<string, number>) =>
  bullets.flatMap((bullet): Drafted[] => {
    const query = plain(bullet.gloss);
    const reason = glossRefusal(bullet, query, verseText);
    if (reason !== '') {
      counts.set(`gloss dropped: ${reason}`, (counts.get(`gloss dropped: ${reason}`) ?? 0) + 1);
      return [];
    }
    return [
      { group: 'gloss', query, spans: bullet.spans, file: bullet.file, line: bullet.line, ops: [] },
    ];
  });

/** The longest gloss kept: a longer one is a paragraph, not what a reader remembers. */
const MAX_GLOSS_WORDS = 25;

const glossRefusal = (bullet: Bullet, query: string, verseText: VerseText): string => {
  if (hasReference(query)) return 'names a reference';
  if (/\b[A-Z][A-Za-z0-9]{1,6} \d+\.\d+/u.test(query)) return 'cites a writing';
  if (wordsOf(query).length > MAX_GLOSS_WORDS) return `over ${MAX_GLOSS_WORDS} words`;
  if (contentWords(query).length < 2) return 'under two content words';
  if (quotesItsVerse(bullet, verseText)) return 'quotes its verse';
  return '';
};

const garbledOf = (bullets: readonly Bullet[], verseText: VerseText, seed: number) =>
  firstBy(bullets, (bullet) => verseKey(bullet.spans[0] ?? [0, 0, 0, 0])).flatMap(
    (bullet): Drafted[] => {
      const first = bullet.spans[0];
      if (!first) return [];
      const text = verseText(first[0], first[1], first[2]);
      if (wordsOf(text).length < 8) return [];
      const { query, ops } = garble(text, fnv(`${seed}:garble:${verseKey(first)}`));
      return [
        {
          group: 'garbled',
          query,
          spans: [[first[0], first[1], first[2], first[2]]],
          file: bullet.file,
          line: bullet.line,
          ops,
        },
      ];
    },
  );

const byPlace = <A extends { readonly file: string; readonly line: number }>(a: A, b: A) =>
  a.file.localeCompare(b.file) || a.line - b.line;

const PREFIX: Readonly<Record<FindGroup, string>> = { gloss: 'g', map: 'm', garbled: 'k' };

const finish = (draft: Drafted): FindItem => {
  const verse = draft.spans.map(spanLabel).join('; ');
  return {
    id: `${PREFIX[draft.group]}-${fnvHex(`${draft.group}|${draft.query}|${verse}`)}`,
    group: draft.group,
    query: draft.query,
    verse,
    spans: draft.spans,
    file: draft.file,
    line: draft.line,
    split: splitOf(draft.file),
    ops: draft.ops,
  };
};

const finishTie = (draft: Draft): TiePair => {
  const from = spanLabel([draft.from[0], draft.from[1], draft.from[2], draft.from[2]]);
  const to = draft.to.map(spanLabel).join('; ');
  return {
    id: `t-${fnvHex(`${from}|${to}`)}`,
    kind: draft.kind,
    from,
    fromVerse: [draft.from[0], draft.from[1], draft.from[2]],
    to,
    toSpans: draft.to,
    file: draft.file,
    line: draft.line,
    split: splitOf(draft.file),
  };
};

const normal = (query: string) => wordsOf(query).join(' ');

/** The frozen test drawn from his teaching files: pure, so one input gives one output. */
export const extract = (
  files: readonly TeachingFile[],
  verseText: VerseText,
  seed: number,
): Extraction => {
  const counts = new Map<string, number>();
  const teaching = files
    .filter((file) => isTeaching(file.path))
    .toSorted((a, b) => a.path.localeCompare(b.path));
  const bullets = teaching.flatMap(bulletsIn);
  const glosses = firstBy(glossesOf(bullets, verseText, counts), (d) => normal(d.query));
  const maps = firstBy(
    teaching.flatMap((file) => mapsIn(file, verseText)),
    (d) => normal(d.query),
  );
  const garbled = garbledOf(bullets, verseText, seed);
  const pools: ReadonlyArray<readonly [FindGroup, readonly Drafted[]]> = [
    ['gloss', glosses],
    ['map', maps],
    ['garbled', garbled],
  ];
  const find = pools.flatMap(([group, pool]) => {
    counts.set(`pool ${group}`, pool.length);
    return drawn(pool.map(finish), (item) => item.id, seed, DRAW[group]).toSorted(byPlace);
  });
  const ties = firstBy(
    teaching.flatMap((file) => tiesIn(file, counts)).map(finishTie),
    (tie) => tie.id,
  ).toSorted(byPlace);
  counts.set('teaching files read', teaching.length);
  counts.set('verse bullets', bullets.length);
  const used = [...new Set([...find, ...ties].map((item) => item.file))].toSorted();
  return {
    find,
    ties,
    files: used.map((path): readonly [string, Split] => [path, splitOf(path)]),
    counts: [...counts].toSorted(([a], [b]) => a.localeCompare(b)),
  };
};

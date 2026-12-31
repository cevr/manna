/** How many words in a row two paragraphs must share for those words to count as the same text. */
const RUN = 8;

/** How many of a shared run's words must be the paragraph's own for the run to count. */
const OWN_IN_RUN = 4;

/** How many words in a row a paragraph must share with the Scripture for them to be a quotation. */
const SCRIPTURE_RUN = 5;

/** The least words of its own a paragraph needs to be told a reprint. */
const LEAST_OWN = 12;

/** The share of each paragraph's own words that must stand in the other. */
const SHARE = 0.6;

/** The share of each one's pairs of words that must stand in the other, for a paragraph too short
 *  to be told a reprint by its own words that stands beside one. */
const SHORT_SHARE = 0.8;

/** The share of the pairs of words two paragraphs quote below which they quote different texts. */
const QUOTED_SHARE = 0.25;

/** The least pairs of words a paragraph quotes for its quotation to tell it from another. */
const LEAST_QUOTED = 5;

/** One in every `WINDOW` runs in a row, the one with the least hash, is looked up in the other
 *  paragraphs, so any `RUN + WINDOW - 1` words in a row that two share bring them together. */
const WINDOW = 4;

/** A run that more paragraphs than this hold is a form (a price list, a masthead), not a text. */
const COMMON = 60;

const PLACES = 2 ** 20;

const WORD = /[\p{L}\p{N}]+(?:[’'][\p{L}]+)*/gu;
const NUMBER = /^\p{N}+$/u;

/** A paragraph as the grouping reads it: its words as numbers, which of them are its own, how many
 *  are, and the hash of each run of `RUN` words. */
interface Read {
  readonly words: Int32Array;
  readonly own: Uint8Array;
  readonly owned: number;
}

/** A paragraph the grouping is given: its text, its book and the ref it is cited by. */
interface Printed {
  readonly text: string;
  readonly book: number;
  readonly ref: string;
}

/** Two paragraphs that share a run, and the share of each one's own words that stands in the
 *  other. */
interface SharedText {
  readonly a: number;
  readonly b: number;
  readonly ofA: number;
  readonly ofB: number;
}

/** The outermost curly quotations of a text, each from its opening mark to its closing one, or to
 *  the end of the paragraph when it runs on. */
const quotations = (text: string): readonly (readonly [number, number])[] => {
  const spans: (readonly [number, number])[] = [];
  let depth = 0;
  let from = 0;
  for (const mark of text.matchAll(/[“”]/gu)) {
    if (mark[0] === '“') {
      if (depth === 0) from = mark.index;
      depth += 1;
    } else if (depth > 0) {
      depth -= 1;
      if (depth === 0) spans.push([from, mark.index]);
    }
  }
  if (depth > 0) spans.push([from, text.length]);
  return spans;
};

/** The hash of each `length` words in a row, as an integer below 2^53. */
const runsOf = (words: Int32Array, length: number): Float64Array => {
  const runs = new Float64Array(Math.max(0, words.length - length + 1));
  for (let at = 0; at < runs.length; at += 1) {
    let high = 0x811c9dc5;
    let low = 0x1234567;
    for (let word = at; word < at + length; word += 1) {
      high = Math.imul(high ^ (words[word] ?? 0), 0x01000193);
      high ^= high >>> 15;
      low = Math.imul(low ^ (words[word] ?? 0), 0x5bd1e995);
      low ^= low >>> 13;
    }
    runs[at] = (high >>> 0) * 2 ** 21 + ((low >>> 0) & (2 ** 21 - 1));
  }
  return runs;
};

const readerOf = (scripture: readonly string[]) => {
  const numbers = new Map<string, number>();
  const wordsOf = (text: string) => {
    const words: number[] = [];
    const places: number[] = [];
    for (const match of text.matchAll(WORD)) {
      if (NUMBER.test(match[0])) continue;
      const word = match[0].toLowerCase().replace(/[’']/gu, '');
      const known = numbers.get(word) ?? numbers.size + 1;
      if (known > numbers.size) numbers.set(word, known);
      words.push(known);
      places.push(match.index);
    }
    return { words: Int32Array.from(words), places };
  };
  const verses = new Set(
    scripture.flatMap((text) => [...runsOf(wordsOf(text).words, SCRIPTURE_RUN)]),
  );
  return (text: string): Read => {
    const { words, places } = wordsOf(text);
    const own = new Uint8Array(words.length).fill(1);
    runsOf(words, SCRIPTURE_RUN).forEach((run, at) => {
      if (verses.has(run)) own.fill(0, at, at + SCRIPTURE_RUN);
    });
    const spans = quotations(text);
    let span = 0;
    places.forEach((place, at) => {
      while ((spans[span]?.[1] ?? Infinity) < place) span += 1;
      if ((spans[span]?.[0] ?? Infinity) < place) own[at] = 0;
    });
    return { words, own, owned: own.reduce((sum, one) => sum + one, 0) };
  };
};

/** The hash of each run of a paragraph that holds `OWN_IN_RUN` of its own words, -1 for another. */
const ownRuns = (read: Read): Float64Array => {
  const runs = runsOf(read.words, RUN);
  let held = 0;
  for (let at = 0; at < RUN - 1; at += 1) held += read.own[at] ?? 0;
  for (let at = 0; at < runs.length; at += 1) {
    held += read.own[at + RUN - 1] ?? 0;
    if (held < OWN_IN_RUN) runs[at] = -1;
    held -= read.own[at] ?? 0;
  }
  return runs;
};

/** The least hash of each `WINDOW` runs in a row, each once. */
const landmarks = (runs: Float64Array): ReadonlySet<number> => {
  const picked = new Set<number>();
  for (let from = 0; from < Math.max(1, runs.length - WINDOW + 1); from += 1) {
    let least = Infinity;
    for (let at = from; at < Math.min(from + WINDOW, runs.length); at += 1) {
      const run = runs[at] ?? -1;
      if (run >= 0 && run < least) least = run;
    }
    if (least < Infinity) picked.add(least);
  }
  return picked;
};

/** Adds every two paragraphs of `marks`, one landmark's in order, as `a * PLACES + b`. */
const addPairs = (pairs: Set<number>, marks: Float64Array) => {
  marks.forEach((mark, at) => {
    const first = mark % PLACES;
    for (const other of marks.subarray(at + 1)) {
      if (other !== mark) pairs.add(first * PLACES + (other % PLACES));
    }
  });
};

/** The pairs of paragraphs that hold one landmark, each pair once as `a * PLACES + b`, in order. */
const candidates = (reads: readonly Read[]): Float64Array => {
  const marks: number[] = [];
  reads.forEach((read, place) => {
    if (read.owned < LEAST_OWN) return;
    for (const run of landmarks(ownRuns(read))) marks.push((run % 2 ** 33) * PLACES + place);
  });
  const sorted = Float64Array.from(marks).sort();
  const pairs = new Set<number>();
  for (let from = 0; from < sorted.length;) {
    const run = Math.floor((sorted[from] ?? 0) / PLACES);
    let to = from + 1;
    while (to < sorted.length && Math.floor((sorted[to] ?? 0) / PLACES) === run) to += 1;
    if (to - from <= COMMON) addPairs(pairs, sorted.subarray(from, to));
    from = to;
  }
  return Float64Array.from(pairs).sort();
};

/** The share of a paragraph's own words that lie in a run the other holds too. */
const shareIn = (read: Read, runs: Float64Array, other: ReadonlySet<number>): number => {
  let covered = 0;
  let to = 0;
  runs.forEach((run, at) => {
    if (run < 0 || !other.has(run)) return;
    for (let word = Math.max(at, to); word < at + RUN; word += 1) covered += read.own[word] ?? 0;
    to = at + RUN;
  });
  return covered / read.owned;
};

/** Every two paragraphs that share a run, and how much of each one's own words the other holds. */
const sharedTexts = (reads: readonly Read[]): readonly SharedText[] => {
  const shared: SharedText[] = [];
  let at = -1;
  let runs: Float64Array = new Float64Array();
  let held: ReadonlySet<number> = new Set();
  for (const pair of candidates(reads)) {
    const a = Math.floor(pair / PLACES);
    const b = pair % PLACES;
    const first = reads[a];
    const second = reads[b];
    if (!first || !second) continue;
    if (a !== at) {
      at = a;
      runs = ownRuns(first);
      held = new Set(runs);
    }
    const others = ownRuns(second);
    const ofB = shareIn(second, others, held);
    const ofA = shareIn(first, runs, new Set(others.filter((run) => held.has(run))));
    shared.push({ a, b, ofA, ofB });
  }
  return shared;
};

/** Whether two short paragraphs are the same nearly word for word: `SHORT_SHARE` of each one's
 *  pairs of words stands in the other. */
const nearlySame = (a: Read, b: Read): boolean => {
  const first = new Set(runsOf(a.words, 2));
  const second = new Set(runsOf(b.words, 2));
  const both = [...first].filter((run) => second.has(run)).length;
  return both > 0 && both >= SHORT_SHARE * Math.max(first.size, second.size);
};

/** Each two words in a row of a paragraph that are both quoted: neither is its own. */
const quotedPairs = (read: Read): ReadonlySet<number> =>
  new Set(runsOf(read.words, 2).filter((_, at) => !read.own[at] && !read.own[at + 1]));

/** Whether two paragraphs quote different texts: each quotes `LEAST_QUOTED` pairs of words or more,
 *  and less than `QUOTED_SHARE` of either's stands anywhere in the other. A quotation one of them
 *  leaves out or cuts short tells nothing. */
const quoteApart = (a: Read, b: Read): boolean => {
  const quoted = [quotedPairs(a), quotedPairs(b)] as const;
  if (Math.min(quoted[0].size, quoted[1].size) < LEAST_QUOTED) return false;
  const shareOf = (pairs: ReadonlySet<number>, other: Read) => {
    const held = new Set(runsOf(other.words, 2));
    return [...pairs].filter((pair) => held.has(pair)).length / pairs.size;
  };
  return Math.max(shareOf(quoted[0], b), shareOf(quoted[1], a)) < QUOTED_SHARE;
};

/** Whether every word of one paragraph, its numbers too, stands in another. */
const standsWhole = (one: Read, other: Read): boolean => {
  const held = new Set(other.words);
  return one.words.every((word) => held.has(word));
};

/** Whether two paragraphs are kept apart by what they quote: they `quoteApart`, and no printing of
 *  `alike` stands whole in both. Where one does (one of the two, or a third alike to each), the
 *  different quotations are only what a printing adds before or after the text they share. */
const apartIn = (
  reads: readonly Read[],
  alike: readonly (readonly [number, number])[],
): ((a: number, b: number) => boolean) => {
  const kin = new Map<number, Set<number>>();
  for (const [a, b] of alike) {
    kin.set(a, (kin.get(a) ?? new Set([a])).add(b));
    kin.set(b, (kin.get(b) ?? new Set([b])).add(a));
  }
  return (a, b) => {
    const [one, other] = [reads[a], reads[b]];
    if (!one || !other || !quoteApart(one, other)) return false;
    return ![...(kin.get(a) ?? [])].some((place) => {
      const text = reads[place];
      return text && kin.get(b)?.has(place) && standsWhole(text, one) && standsWhole(text, other);
    });
  };
};

/** The paragraphs that are one text printed more than once, each group the places of its
 *  paragraphs in order. Two are alike when `SHARE` or more of each one's own words stands in the
 *  other, in runs of `RUN` words both hold, and one text when they are not kept apart (`apartIn`) too; a word is
 *  a paragraph's own when it is no number, stands outside quotation marks and lies in no
 *  `SCRIPTURE_RUN` words in a row of `scripture`. A paragraph with fewer than `LEAST_OWN` own words
 *  is one text with another only where each stands next to one of two alike or so tied, in
 *  `paragraphs` and its book, and they are `nearlySame`; a page filed under two books, its ref and text the same, is one text whatever its length. A group is one paragraph
 *  and those tied to it, the one with the most ties taken first, less any of a book the group holds
 *  an untied paragraph of or one kept apart from it; so no chain of ties joins two that are not alike. */
export const reprintGroups = (
  paragraphs: readonly Printed[],
  scripture: readonly string[],
): readonly (readonly number[])[] => {
  const read = readerOf(scripture);
  const reads = paragraphs.map((paragraph) => read(paragraph.text));
  const ties = new Map<number, Set<number>>();
  const tie = (a: number, b: number) => {
    ties.set(a, (ties.get(a) ?? new Set()).add(b));
    ties.set(b, (ties.get(b) ?? new Set()).add(a));
  };
  const pages = Map.groupBy(paragraphs.keys(), (place) => {
    const paragraph = paragraphs[place];
    return `${paragraph?.ref}\t${paragraph?.text}`;
  });
  for (const [first = 0, ...filed] of pages.values()) for (const one of filed) tie(first, one);
  const alike = sharedTexts(reads)
    .filter((pair) => Math.min(pair.ofA, pair.ofB) >= SHARE)
    .map(({ a, b }) => [a, b] as const);
  const apart = apartIn(reads, alike);
  for (const [a, b] of alike) if (!apart(a, b)) tie(a, b);
  for (let next = alike; next.length > 0;) {
    next = next.flatMap(([a, b]) =>
      [-1, 1].flatMap((step) => {
        const [first, second] = [a + step, b + step];
        const [one, other] = [reads[first], reads[second]];
        const beside =
          paragraphs[first]?.book === paragraphs[a]?.book &&
          paragraphs[second]?.book === paragraphs[b]?.book;
        if (!one || !other || !beside || first === second || ties.get(first)?.has(second))
          return [];
        if (Math.min(one.owned, other.owned) >= LEAST_OWN || !nearlySame(one, other)) return [];
        tie(first, second);
        return [[first, second] as const];
      }),
    );
  }
  const grouped = new Set<number>();
  const groups: (readonly number[])[] = [];
  const hubs = [...ties.keys()].toSorted(
    (a, b) => (ties.get(b)?.size ?? 0) - (ties.get(a)?.size ?? 0) || a - b,
  );
  for (const hub of hubs) {
    if (grouped.has(hub)) continue;
    const group = [hub];
    for (const place of ties.get(hub) ?? []) {
      const strange = group.some(
        (one) =>
          !ties.get(one)?.has(place) &&
          (paragraphs[one]?.book === paragraphs[place]?.book || apart(one, place)),
      );
      if (!grouped.has(place) && !strange) group.push(place);
    }
    for (const place of group) grouped.add(place);
    if (group.length > 1) groups.push(group.toSorted((a, b) => a - b));
  }
  return groups;
};

/** Everything `reprintGroups` reads a text by, for the stamp an index carries: a changed rule makes
 *  the index stale. */
export const REPRINT_RULE: readonly unknown[] = [
  RUN,
  OWN_IN_RUN,
  SCRIPTURE_RUN,
  LEAST_OWN,
  SHARE,
  SHORT_SHARE,
  QUOTED_SHARE,
  LEAST_QUOTED,
  WINDOW,
  COMMON,
  PLACES,
  WORD,
  NUMBER,
  quotations,
  runsOf,
  readerOf,
  ownRuns,
  landmarks,
  addPairs,
  candidates,
  shareIn,
  sharedTexts,
  nearlySame,
  quotedPairs,
  quoteApart,
  standsWhole,
  apartIn,
  reprintGroups,
];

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

/** The share of the words of the one with fewer that must stand in the other for two paragraphs not
 *  tied to be one text by the printings between them. */
const HELD_SHARE = 0.5;

/** The share of the pairs of words two paragraphs quote below which they quote different texts. */
const QUOTED_SHARE = 0.25;

/** The least pairs of words a paragraph quotes for its quotation to tell it from another. */
const LEAST_QUOTED = 5;

/** How many paragraphs on from one of two alike a short one may stand to be read beside it. The index
 *  holds only paragraphs that cite a verse, so what stands between two of a page varies. */
const REACH = 8;

/** The words at which a paragraph is too long to be a row of a list. */
const LONG_FOR_ROW = 40;

/** A run that more paragraphs than this hold is a form (a price list, a masthead), not a text. */
const COMMON = 60;

const PLACES = 2 ** 20;

const WORD = /[\p{L}\p{N}]+(?:[’'][\p{L}]+)*/gu;
const NUMBER = /^\p{N}+$/u;

/** A paragraph as the grouping reads it: its words, each as an integer, the numbers it prints in
 *  figures, which of its words are its own, and how many are. */
interface Read {
  readonly words: Int32Array;
  readonly numbers: ReadonlySet<string>;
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
    const figures = new Set<string>();
    for (const match of text.matchAll(WORD)) {
      if (NUMBER.test(match[0])) {
        figures.add(match[0]);
        continue;
      }
      const word = match[0].toLowerCase().replace(/[’']/gu, '');
      const known = numbers.get(word) ?? numbers.size + 1;
      if (known > numbers.size) numbers.set(word, known);
      words.push(known);
      places.push(match.index);
    }
    return { words: Int32Array.from(words), places, figures };
  };
  const verses = new Set(
    scripture.flatMap((text) => [...runsOf(wordsOf(text).words, SCRIPTURE_RUN)]),
  );
  return (text: string): Read => {
    const { words, places, figures } = wordsOf(text);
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
    return { words, numbers: figures, own, owned: own.reduce((sum, one) => sum + one, 0) };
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

/** Adds every two paragraphs of `marks`, one run's in order, as `a * PLACES + b`. */
const addPairs = (pairs: Set<number>, marks: Float64Array) => {
  marks.forEach((mark, at) => {
    const first = mark % PLACES;
    for (const other of marks.subarray(at + 1)) {
      if (other !== mark) pairs.add(first * PLACES + (other % PLACES));
    }
  });
};

/** The pairs of paragraphs that hold one run of `ownRuns`, each pair once as `a * PLACES + b`, in order. */
const candidates = (reads: readonly Read[]): Float64Array => {
  const marks = new Float64Array(
    reads.reduce((sum, read) => sum + Math.max(0, read.words.length - RUN + 1), 0),
  );
  let marked = 0;
  reads.forEach((read, place) => {
    if (read.owned < LEAST_OWN) return;
    for (const run of new Set(ownRuns(read))) {
      if (run < 0) continue;
      marks[marked] = (run % 2 ** 33) * PLACES + place;
      marked += 1;
    }
  });
  const sorted = marks.subarray(0, marked).sort();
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

/** Whether two paragraphs are the same nearly word for word: `SHORT_SHARE` of each one's pairs of
 *  words stands in the other. Each paragraph's pairs are read once. */
const nearlySameIn = (reads: readonly Read[]): ((a: number, b: number) => boolean) => {
  const read = new Map<number, Float64Array>();
  const pairsOf = (place: number): Float64Array => {
    const known = read.get(place);
    if (known) return known;
    const all = runsOf(reads[place]?.words ?? new Int32Array(), 2).sort();
    const pairs = all.filter((pair, at) => pair !== all[at - 1]);
    read.set(place, pairs);
    return pairs;
  };
  return (a, b) => {
    const [first, second] = [pairsOf(a), pairsOf(b)];
    const least = Math.max(1, SHORT_SHARE * Math.max(first.length, second.length));
    if (Math.min(first.length, second.length) < least) return false;
    let [both, at] = [0, 0];
    for (const pair of first) {
      while ((second[at] ?? Infinity) < pair) at += 1;
      if (second[at] === pair) both += 1;
    }
    return both >= least;
  };
};

/** Whether the numbers two paragraphs print in figures are those of different rows of a list: at most
 *  half of the numbers of the one with fewer stand in the other. One that prints none tells nothing. */
const numberedApart = (a: Read, b: Read): boolean => {
  const fewest = Math.min(a.numbers.size, b.numbers.size);
  return fewest > 0 && 2 * [...a.numbers].filter((one) => b.numbers.has(one)).length <= fewest;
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

/** Whether two paragraphs hold `HELD_SHARE` of the words of the one with fewer in common. */
const holdAlike = (a: Read, b: Read): boolean => {
  const [first, second] = [new Set(a.words), new Set(b.words)];
  return first.intersection(second).size >= HELD_SHARE * Math.min(first.size, second.size);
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

/** Every two places beside `a` and `b` on one side, up to `REACH` on in each, the nearest first. */
const STEPS: readonly (readonly [number, number])[] = Array.from(
  { length: REACH * REACH },
  (_, at) => [1 + Math.floor(at / REACH), 1 + (at % REACH)] as const,
).toSorted(([a, b], [c, d]) => a + b - c - d || Math.abs(a - b) - Math.abs(c - d));

/** The paragraphs that are one text printed more than once, each group the places of its
 *  paragraphs in order. Two are alike when `SHARE` or more of each one's own words stands in the
 *  other, in runs of `RUN` words both hold; a word is a paragraph's own when it is no number, stands
 *  outside quotation marks and lies in no `SCRIPTURE_RUN` words in a row of `scripture`. Two alike are
 *  tied when they are not kept apart (`apartIn`) and are not two rows of one list: of one book, both
 *  under `LONG_FOR_ROW` words, and `numberedApart`. A paragraph
 *  with fewer than `LEAST_OWN` own words is tied to another only where each stands within `REACH` of
 *  one of two alike or so tied, on the same side in `paragraphs` and its book, and they are nearly
 *  the same (`nearlySameIn`). A page filed under two books, its ref and text the same, is tied
 *  whatever its length. Every tie joins the groups of its two paragraphs unless a paragraph of one is
 *  a stranger to one of the other: not tied to it, and kept apart from it, or sharing too few of its
 *  words (`holdAlike`), or of its book and not nearly the same. So which paragraphs stand between or beside two printings does not part them. */
export const reprintGroups = (
  paragraphs: readonly Printed[],
  scripture: readonly string[],
): readonly (readonly number[])[] => {
  const read = readerOf(scripture);
  const reads = paragraphs.map((paragraph) => read(paragraph.text));
  const nearlySame = nearlySameIn(reads);
  const ties = new Map<number, Set<number>>();
  const tie = (a: number, b: number) => {
    ties.set(a, (ties.get(a) ?? new Set()).add(b));
    ties.set(b, (ties.get(b) ?? new Set()).add(a));
  };
  const oneBook = (a: number, b: number) => paragraphs[a]?.book === paragraphs[b]?.book;
  const listed = (a: number, b: number): boolean => {
    const pair = [...reads.slice(a, a + 1), ...reads.slice(b, b + 1)];
    if (!oneBook(a, b) || pair.some((one) => one.words.length >= LONG_FOR_ROW)) return false;
    const [one, other] = pair;
    if (!one || !other) return false;
    return numberedApart(one, other);
  };
  const short = (place: number) => (reads[place]?.owned ?? LEAST_OWN) < LEAST_OWN;
  const pages = Map.groupBy(paragraphs.keys(), (place) => {
    const paragraph = paragraphs[place];
    return `${paragraph?.ref}\t${paragraph?.text}`;
  });
  for (const [first = 0, ...filed] of pages.values()) for (const one of filed) tie(first, one);
  const alike = sharedTexts(reads)
    .filter((pair) => Math.min(pair.ofA, pair.ofB) >= SHARE)
    .map(({ a, b }) => [a, b] as const);
  const apart = apartIn(reads, alike);
  for (const [a, b] of alike) if (!apart(a, b) && !listed(a, b)) tie(a, b);
  const beside = (a: number, b: number, side: number): readonly (readonly [number, number])[] => {
    for (const [ofA, ofB] of STEPS) {
      const [first, second] = [a + side * ofA, b + side * ofB];
      if (first === second || !oneBook(first, a) || !oneBook(second, b)) continue;
      if (ties.get(first)?.has(second)) return [];
      if (!short(first) && !short(second)) continue;
      if (listed(first, second) || !nearlySame(first, second)) continue;
      tie(first, second);
      return [[first, second]];
    }
    return [];
  };
  for (let next = alike; next.length > 0;)
    next = next.flatMap(([a, b]) => [...beside(a, b, -1), ...beside(a, b, 1)]);
  const stranger = (a: number, b: number): boolean => {
    if (ties.get(a)?.has(b)) return false;
    if (oneBook(a, b) && (listed(a, b) || !nearlySame(a, b))) return true;
    const [one, other] = [reads[a], reads[b]];
    if (!one || !other) return true;
    return apart(a, b) || !holdAlike(one, other);
  };
  const groupOf = new Map<number, readonly number[]>(
    [...ties.keys()].map((place) => [place, [place]]),
  );
  for (const [place, tied] of [...ties].toSorted(([a], [b]) => a - b)) {
    for (const other of tied) {
      const [group = [], joining = []] = [groupOf.get(place), groupOf.get(other)];
      if (group === joining || group.some((a) => joining.some((b) => stranger(a, b)))) continue;
      const joined = [...group, ...joining];
      for (const one of joined) groupOf.set(one, joined);
    }
  }
  return [...new Set(groupOf.values())]
    .filter((group) => group.length > 1)
    .map((group) => group.toSorted((a, b) => a - b));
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
  HELD_SHARE,
  QUOTED_SHARE,
  LEAST_QUOTED,
  REACH,
  LONG_FOR_ROW,
  COMMON,
  PLACES,
  WORD,
  NUMBER,
  quotations,
  runsOf,
  readerOf,
  ownRuns,
  addPairs,
  candidates,
  shareIn,
  sharedTexts,
  nearlySameIn,
  numberedApart,
  quotedPairs,
  quoteApart,
  standsWhole,
  apartIn,
  STEPS,
  holdAlike,
  reprintGroups,
];

/**
 * Compiles one hymn: its text laid on its MIDI file's tune, stanza by
 * stanza, each syllable with the chords that change while it is sung, and
 * each part judged for how far its placement can be trusted.
 *
 * Stanza n is laid, with the refrain's lines after it where the file plays
 * them, on verse n of the sung file (`sung.ts`: the hymn's file, its last
 * verse sung again for each stanza past the verses it plays). The
 * files play each verse as its stanza and the refrain after it, a refrain
 * printed first or before each stanza included (its first singing is in the
 * intro). The refrain is stored once, with where the page sings it
 * (`order`, required: a refrain has no default place), from stanza 1's
 * placement; a refrain sung after the last stanza alone (`first-and-last`,
 * `after-last`) is laid after the last stanza only, where the file plays it,
 * and stored from there.
 *
 * Where a chord goes, at both levels:
 * - A change belongs to the syllable sung when it comes: a syllable owns the
 *   time from its first note's start to the next syllable's start, so a
 *   change under a held note, on a later note of a melisma or in a rest
 *   after it sits on it, `at` quarter-note beats after it starts.
 * - A change after a syllable's start that lasts less than a quarter note is
 *   a passing chord: it folds into the chord before it. A change at a
 *   syllable's start is never folded.
 * - Each line's first syllable carries the chord sounding when it starts;
 *   changes in the rest before a line are dropped. Any other syllable
 *   carries the chord sounding at its start when it differs from the last
 *   one shown (a short chord folded away that runs on into it).
 * - A syllable sharing the note before it carries none.
 * - A guitar change then moves to where a guitarist strikes it, the next
 *   strong beat (`strike`); the full harmony stays where the file plays it.
 *   A line's opening guitar chord can so move later: the reader then shows
 *   the chord held over from the line before over its first syllables. The
 *   strong beats are the file's bars counted from its first tick, so the
 *   chords move only when the hymn's melody confirms those bars
 *   (`Placement.confirms`, judged on stanza 1 and the refrain after it, each
 *   turn heard both as a lean and as notes passed through): a
 *   file whose first tick is not the printed downbeat, or whose meter is not
 *   the printed one, keeps every guitar chord where it plays it. A change
 *   also stays where the file plays it when the move would leave the chord
 *   before it a semitone against a held note no full chord clashes with
 *   (`Placement.leavesClash`).
 * - A guitar chord named by its place that then sounds a semitone against a
 *   held note no full chord clashes with, where the plain guitar does not,
 *   is played plain over the least time that undoes it (`fitted`): in each
 *   reading the hymnal shows, and in each stanza's singing of the refrain.
 * - A hymn read in a major key that closes on its vi minor is in the
 *   relative minor, its chords counted from that tonic (`inClosingKey`).
 *
 * Each hymn carries its timing (`timing.ts`): the sung file's tempo map and
 * when each sung line and syllable starts, from the notes each stanza was
 * laid on. `verses.midi` stays the verses the file itself plays, so a hymn
 * whose file is looped has fewer there than `verses.text`.
 *
 * Pure: no file, Bun or Node access.
 */

import { Array as Arr, Effect, Schema } from 'effect';
import type { Mutable } from 'effect/Types';

import * as Align from './align.js';
import * as Chord from './chord.js';
import * as Harmony from './harmony.js';
import {
  type Fit,
  type Hymn,
  type Order,
  PER_BEAT,
  type Part,
  type Plain,
  type Reason,
  type Syllable,
  sung as sungLines,
} from './hymn.js';
import * as Midi from './midi.js';
import * as Placement from './placement.js';
import type * as Score from './score.js';
import * as PageCount from './page-count.js';
import * as PageSlur from './page-slur.js';
import * as Sung from './sung.js';
import * as Timing from './timing.js';
import * as Tune from './tune.js';

interface Source {
  readonly book: 'sdah-1985';
  readonly number: number;
  readonly title: string;
  /** Independent source-text verses: a negative id is a refrain. SQLite is generated downstream. */
  readonly verses: ReadonlyArray<{ readonly id: number; readonly text: string }>;
  readonly midi: Uint8Array;
  /** Why the hymn is held back: every part is then plain text. */
  readonly held?: string | undefined;
  /** Where the page sings the refrain: given for a hymn with a refrain, and only then. */
  readonly order?: Order | undefined;
  /** The counts the page prints for words sung both ways, at the places it was read (`PageCount`). */
  readonly counts?: ReadonlyArray<PageCount.PageCount> | undefined;
  /** The notes the page gives a syllable, at the places it was read (`PageSlur`). */
  readonly slurs?: ReadonlyArray<PageSlur.PageSlur> | undefined;
  /** The notes the page prints where the reader gives the tune others (`Tune`). */
  readonly tunes?: ReadonlyArray<Tune.Record> | undefined;
  /** The page images that show the hymn, as a record names one: a slur or a tune read off any other is refused. */
  readonly pages?: ReadonlyArray<string> | undefined;
}

/**
 * The bounds of trust, on the notes per syllable (`r`) and the cost per
 * syllable (`c`) of a part's placement. Words alone below the first set,
 * chords per line below the second.
 */
const TRUST = {
  text: { fewNotes: 0.8, manyNotes: 1.75, cost: 0.5, sharedAcross: 1 },
  line: { melismas: 1.3, cost: 0.25 },
} as const;

/** The reasons the compiler gives, in the order it states them. */
const REASONS: readonly Reason[] = ['held', 'notes', 'shared', 'cost', 'melismas', 'inexact'];

const ordered = (reasons: readonly Reason[]): Reason[] =>
  REASONS.filter((reason) => reasons.includes(reason));

const round = (n: number) => Math.round(n * 1000) / 1000;

const linesOf = (text: string): string[] =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '');

type Placed = NonNullable<Syllable['full']>[number];

/** Places one level's chords on a verse's syllables, laid out as `align` gives them. */
const place = (
  score: Score.Score,
  span: Score.Span,
  alignment: Align.Alignment,
  anchors: ReturnType<typeof Align.anchorsOf>,
  spans: readonly Harmony.Span[],
): Array<Array<Placed[]>> => {
  const tpb = score.ticksPerBeat;
  const slack = tpb / 16;
  const sung = alignment.lines.flatMap((line, l) =>
    line.map((syllable, k) => ({
      syllable,
      line: l,
      k,
      start: anchors[l]?.[k]?.start ?? span.start,
      end: anchors[l]?.[k]?.end ?? span.end,
    })),
  );
  const out = alignment.lines.map((line) => line.map((): Placed[] => []));
  let shown: Chord.Chord | undefined;
  let line = -1;
  sung.forEach(({ syllable, line: l, k, start, end: noteEnd }, i) => {
    if (syllable.notes === 0) return;
    const next = sung.slice(i + 1).find((s) => s.syllable.notes > 0);
    const end =
      next === undefined ? span.end : next.line !== l ? Math.min(noteEnd, next.start) : next.start;
    const placed: Placed[] = [];
    const show = (chord: Chord.Chord, at: number) => {
      placed.push({ chord, at: round(Math.max(0, at) / tpb) });
      shown = chord;
    };
    const atStart = spans.find((s) => Math.abs(s.start - start) <= slack);
    const sounding =
      atStart ?? spans.find((s) => s.start <= start + slack && s.end > start + slack);
    if (l !== line) {
      line = l;
      if (sounding !== undefined) show(sounding.chord, 0);
    } else if (
      sounding !== undefined &&
      (shown === undefined || !Chord.equals(shown, sounding.chord))
    ) {
      show(sounding.chord, 0);
    }
    for (const change of spans) {
      if (change.start <= start + slack || change.start >= end - slack) continue;
      if (change.end - change.start < tpb) continue;
      if (shown !== undefined && Chord.equals(shown, change.chord)) continue;
      show(change.chord, change.start - start);
    }
    const target = out[l]?.[k];
    if (target !== undefined) target.push(...placed);
  });
  return out;
};

/**
 * Moves each guitar change to where a guitarist strikes it (`placement.ts`,
 * by the supplied rule): later within the line, never onto or past the next
 * change nor past the end of the line's last note. A line's opening chord moves
 * only when a different chord ends the laying's line before it, so a
 * stanza's first line never moves. Syllables sharing the note before them
 * carry none. The compiler selects the strong-beat readings only when the
 * melody confirms the file's bars; otherwise it uses the original anchors.
 */
const strike = (
  score: Score.Score,
  alignment: Align.Alignment,
  placed: ReadonlyArray<ReadonlyArray<Placed[]>>,
  held: readonly Placement.Note[],
  rule: Placement.RuleId = 'strong',
): Array<Array<Placed[]>> => {
  const tpb = score.ticksPerBeat;
  const grid: Placement.Grid = {
    ticksPerBeat: tpb,
    meters: score.meters,
    tonic: Chord.pitchClass(score.key.tonic),
  };
  const firstStart = (line: ReadonlyArray<Align.Syllable>) => {
    const s = line.find((s) => s.notes > 0);
    return s === undefined ? undefined : alignment.melody[s.note]?.start;
  };
  let before: Chord.Chord | undefined;
  return alignment.lines.map((line, l) => {
    const chords = placed[l] ?? [];
    const sungAt = line.flatMap((s, k) => (s.notes > 0 ? [k] : []));
    const last = line.at(sungAt.at(-1) ?? -1);
    const ends = [
      last === undefined ? undefined : alignment.melody[last.note + last.notes - 1]?.end,
      alignment.lines[l + 1] === undefined ? undefined : firstStart(alignment.lines[l + 1] ?? []),
    ].filter((n) => n !== undefined);
    const input: Placement.Line = {
      syllables: sungAt.map((k) => {
        const s = line[k];
        const note = s === undefined ? undefined : alignment.melody[s.note];
        const end = s === undefined ? undefined : alignment.melody[s.note + s.notes - 1]?.end;
        const start = note?.start ?? 0;
        return { start, length: (end ?? start) - start, key: note?.key };
      }),
      changes: sungAt.flatMap((k, j) =>
        (chords[k] ?? []).map((c) => ({ syllable: j, at: Math.round(c.at * tpb), chord: c.chord })),
      ),
      until: Math.min(...ends),
      before,
      held,
    };
    const originals = sungAt.flatMap((k) => chords[k] ?? []);
    const out = line.map((): Placed[] => []);
    Placement.apply(rule, input, grid).forEach((change) => {
      const k = sungAt[change.syllable];
      if (k === undefined) return;
      out[k]?.push({ chord: change.chord, at: round(change.at / tpb) });
    });
    before = originals.at(-1)?.chord ?? before;
    return out;
  });
};

type Reading = ReadonlyArray<ReadonlyArray<Placed[]>>;

/**
 * The verse's melody notes held half a beat or more that no full chord over
 * them, as placed, clashes with: the notes a struck guitar chord may not be
 * left to clash with (`Placement.leavesClash`).
 */
const heldUnder = (
  score: Score.Score,
  full: Reading,
  anchors: ReadonlyArray<ReadonlyArray<{ readonly start: number }>>,
  span: Score.Span,
): Placement.Note[] => {
  const tpb = score.ticksPerBeat;
  const tonic = Chord.pitchClass(score.key.tonic);
  const fullSounding = sounding(full, anchors, span, tpb);
  const first = anchors[0]?.[0]?.start ?? span.start;
  return score.melody.filter(
    (note) =>
      note.start >= first &&
      note.start < span.end &&
      note.end - note.start >= tpb / 2 &&
      fullSounding.every(
        (f) => overlap(f, note) <= 0 || !Chord.clashesVoiced(f.chord, note.key - tonic),
      ),
  );
};

/**
 * Each chord of a placed reading of one verse with the ticks it sounds: from
 * where it is placed to the next one, the last to the verse's end.
 */
const sounding = (
  reading: Reading,
  anchors: ReadonlyArray<ReadonlyArray<{ readonly start: number }>>,
  span: Score.Span,
  tpb: number,
): Harmony.Span[] => {
  const changes = reading.flatMap((line, l) =>
    line.flatMap((placed, k) =>
      placed.map((p) => ({
        start: (anchors[l]?.[k]?.start ?? span.start) + p.at * tpb,
        chord: p.chord,
      })),
    ),
  );
  return changes.map((change, i) => ({ ...change, end: changes[i + 1]?.start ?? span.end }));
};

const overlap = (a: { start: number; end: number }, b: { start: number; end: number }) =>
  Math.min(a.end, b.end) - Math.max(a.start, b.start);

/**
 * Where a laying's chords are sung: its own verse, or another singing of the
 * refrain it stores (the laying's lines from `line`), each syllable at its
 * time there (`anchors`, one line for each of those lines); `map` takes a
 * time there to the time of the same place in the laying's own verse.
 */
interface Context {
  readonly span: Score.Span;
  readonly anchors: ReadonlyArray<ReadonlyArray<{ readonly start: number }>>;
  readonly line: number;
  readonly map: (tick: number) => number;
}

/**
 * Another singing of the refrain the laying stores, as a `Context`: each
 * stored syllable's chords at the time the timing gives that syllable there,
 * the chord last placed sounding until `end`.
 */
const occurrenceOf = (
  own: ReturnType<typeof Align.anchorsOf>,
  line: number,
  end: number,
  anchors: ReadonlyArray<ReadonlyArray<{ readonly start: number }>>,
): Context => {
  const here = own.slice(line);
  const there = anchors.flatMap((syllables, l) =>
    syllables.map((anchor, k) => ({ anchor, to: here[l]?.[k] })),
  );
  return {
    span: { start: anchors[0]?.[0]?.start ?? end, end },
    anchors,
    line,
    map: (tick) => {
      const k = Math.max(
        0,
        there.findLastIndex(({ anchor }) => anchor.start <= tick),
      );
      const [at, next] = [there[k], there[k + 1]];
      if (at?.to === undefined) return tick;
      return Math.min(at.to.start + tick - at.anchor.start, next?.to?.start ?? Infinity);
    },
  };
};

/**
 * The guitar's readings of one verse (`named`, its chords by their place)
 * with no chord, where the reading places it, sounding a semitone against a
 * melody note held half a beat or more that no full chord over it clashes
 * with (`Chord.clashesVoiced`), unless the plain guitar (`plain`, placed the
 * same way) sounds that chord there too. It is checked in each reading the
 * hymnal shows (`shown`), over this verse and over the other stanzas'
 * singings of the refrain it stores (`echoes`).
 *
 * The guard holds here, on the placed chords, as well as on the chords as the
 * file plays them (`Harmony.guitar`): `place` folds a change shorter than a
 * quarter note into the chord before it and `strike` moves each change to
 * the strong beat, so a chord the guitar named runs on over a later note than
 * the one it was named over, or the chord before it rings on in its place.
 * Each such clash is undone by playing plain (`Harmony.plainOver`) over the
 * least time that undoes it (`undo`), preferring the choice that brings back
 * no clash the plain guitar has; every reading is then placed again.
 */
const fitted = <R extends Record<string, Reading>>(
  score: Score.Score,
  self: Context,
  echoes: readonly Context[],
  full: Reading,
  plain: readonly Harmony.Span[],
  readings: (spans: readonly Harmony.Span[]) => R,
  named: readonly Harmony.Span[],
  shown: ReadonlySet<string>,
): R => {
  const tpb = score.ticksPerBeat;
  const half = tpb / 2;
  const slack = tpb / 16;
  const tonic = Chord.pitchClass(score.key.tonic);
  const contexts = [self, ...echoes].map((context) => {
    const sung = (reading: Reading) => reading.slice(context.line);
    const open = heldUnder(score, sung(full), context.anchors, context.span);
    return { ...context, open, sung };
  });
  /**
   * The notes a reading's guitar clashes with, where this verse sings it and
   * where another stanza sings its refrain, each with the chord that does,
   * their times in this verse.
   */
  const clashes = (reading: Reading) =>
    contexts.flatMap((context, c) => {
      const guitar = sounding(context.sung(reading), context.anchors, context.span, tpb);
      return context.open.flatMap((note) =>
        guitar
          .filter((g) => overlap(g, note) >= half && Chord.clashesVoiced(g.chord, note.key - tonic))
          .map((g) => ({
            key: `${c}:${note.start}:${Chord.format(g.chord, score.key)}`,
            note: { start: context.map(note.start), end: context.map(note.end) },
            chord: { start: context.map(g.start), end: context.map(g.end), chord: g.chord },
          })),
      );
    });
  const placed = readings(named);
  const any = Object.entries(placed).some(
    ([name, reading]) => shown.has(name) && clashes(reading).length > 0,
  );
  if (!any) return placed;
  const base = new Map(
    Object.entries(readings(plain))
      .filter(([name]) => shown.has(name))
      .map(([name, reading]) => [name, new Set(clashes(reading).map(({ key }) => key))] as const),
  );
  /** The readings of `spans`, the clashes they make, and how many the plain guitar makes too. */
  const weigh = (spans: readonly Harmony.Span[], placed = readings(spans)) => {
    const found = Object.entries(placed)
      .filter(([name]) => shown.has(name))
      .flatMap(([name, reading]) =>
        clashes(reading).map((clash) => ({
          ...clash,
          kept: base.get(name)?.has(clash.key) ?? false,
        })),
      );
    const made = found.filter((clash) => !clash.kept);
    return { spans, placed, made, kept: found.length - made.length };
  };
  const first = weigh(named, placed);
  /**
   * The guitar with one clash undone by the least plain playing that undoes it:
   * over the note, the chord it was placed from, or the time the chord placed
   * there sounds; else that time with the chords on either side, whose names
   * decide where the strong beat puts it; else the whole verse.
   */
  const undo = (at: ReturnType<typeof weigh>, clash: (typeof at.made)[number]) => {
    const { note, chord } = clash;
    const source = at.spans.findLast(
      (s) => Chord.equals(s.chord, chord.chord) && s.start <= chord.start + slack,
    );
    const wide = {
      start: Math.min(chord.start, source?.start ?? chord.start),
      end: Math.max(chord.end, source?.end ?? chord.end),
    };
    const under = at.spans.filter((s) => overlap(s, wide) > slack);
    const region = { start: under[0]?.start ?? wide.start, end: under.at(-1)?.end ?? wide.end };
    const before = at.spans.findIndex((s) => s.end > region.start);
    const after = at.spans.findLastIndex((s) => s.start < region.end);
    const around = {
      start: at.spans[Math.max(0, before - 1)]?.start ?? region.start,
      end: at.spans[after + 1]?.end ?? region.end,
    };
    const verse = { start: self.span.start, end: self.span.end };
    for (const regions of [[note, source ?? note, region], [around], [verse]]) {
      const fewer = regions
        .map((r) => weigh(Harmony.plainOver(at.spans, plain, r.start, r.end, slack)))
        .filter((t) => t.made.length < at.made.length)
        .toSorted((a, b) => a.made.length - b.made.length || a.kept - b.kept);
      const next = fewer.find((t) => t.kept <= first.kept) ?? fewer[0];
      if (next !== undefined) return next;
    }
    return undefined;
  };
  let at = first;
  for (;;) {
    let next: ReturnType<typeof weigh> | undefined;
    for (const clash of at.made) {
      next = undo(at, clash);
      if (next !== undefined) break;
    }
    if (next === undefined) return at.placed;
    at = next;
  }
};

interface Laid {
  readonly level: 'syllable' | 'line' | 'text';
  readonly why: Reason[];
  readonly fit: Fit | undefined;
  /** Each line of syllables, the stanza's and then the refrain's, the guitar chords where the file plays them. */
  readonly lines: Syllable[][];
  /** The same lines with each guitar chord where a guitarist strikes it (`strike`). */
  readonly struck: Syllable[][];
  /** Strong-beat anchors with brief changes folded and redundant returns removed. */
  readonly simpler: Syllable[][];
  /** Original anchors with brief changes folded, for an unconfirmed grid. */
  readonly folded: Syllable[][];
  /** Each line's syllable starts in ticks, as `lines`; absent when laid as words alone. */
  readonly starts: number[][] | undefined;
}

/** Judges a placement: words alone, chords per line, or chords on syllables. */
const judge = (fit: Fit | undefined, inexact: boolean): Pick<Laid, 'level' | 'why'> => {
  const notes: Reason[] = inexact ? ['inexact'] : [];
  if (fit === undefined) return { level: 'text', why: ordered(['notes', ...notes]) };
  const r = fit.notes / Math.max(1, fit.syllables);
  const c = fit.cost / Math.max(1, fit.syllables);
  const text: Reason[] = [
    ...(r < TRUST.text.fewNotes || r > TRUST.text.manyNotes ? (['notes'] as const) : []),
    ...(fit.shared.acrossWords > TRUST.text.sharedAcross ? (['shared'] as const) : []),
    ...(c > TRUST.text.cost ? (['cost'] as const) : []),
  ];
  if (text.length > 0) return { level: 'text', why: ordered([...text, ...notes]) };
  const line: Reason[] = [
    ...(r > TRUST.line.melismas ? (['melismas'] as const) : []),
    ...(c > TRUST.line.cost ? (['cost'] as const) : []),
    ...(fit.shared.acrossWords === TRUST.text.sharedAcross ? (['shared'] as const) : []),
  ];
  if (line.length > 0) return { level: 'line', why: ordered([...line, ...notes]) };
  return { level: 'syllable', why: ordered(notes) };
};

/** Stanza n with the refrain after it aligned on its verse of the sung file, and judged. */
const alignOf = (score: Score.Score, n: number, lines: readonly string[], pages: PageSlur.Sung) => {
  const span = score.verses.spans[n] ?? { start: 0, end: 0 };
  const alignment = Align.align(score, n, lines, pages.counts, pages.slurs);
  const syllables = alignment.placed;
  const fit: Fit | undefined = Number.isFinite(alignment.cost)
    ? {
        notes: alignment.melody.length,
        syllables,
        melismas: alignment.melismas,
        shared: alignment.shared,
        cost: round(alignment.cost),
      }
    : undefined;
  const { level, why } = judge(fit, !score.verses.exact);
  return { span, alignment, fit, level, why, anchors: Align.anchorsOf(alignment, span.start) };
};

type Aligned = ReturnType<typeof alignOf>;

/** A syllable as laid, its chords not yet given. */
const syllableOf = (
  s: Align.Syllable,
  anchor: { start: number; end: number } | undefined,
  tpb: number,
): Mutable<Syllable> => ({
  text: s.text,
  word: s.word,
  notes: s.notes,
  beats: s.notes === 0 || anchor === undefined ? 0 : round((anchor.end - anchor.start) / tpb),
});

/** An aligned stanza's syllables with no chords: what the bar grid is judged on (`Placement.confirms`). */
const bare = (score: Score.Score, { fit, level, why, alignment, anchors }: Aligned): Laid => {
  if (level === 'text')
    return { level, why, fit, lines: [], struck: [], simpler: [], folded: [], starts: undefined };
  const lines = alignment.lines.map((line, l) =>
    line.map((s, k) => syllableOf(s, anchors[l]?.[k], score.ticksPerBeat)),
  );
  const starts = anchors.map((line) => line.map((anchor) => anchor.start));
  return { level, why, fit, lines, struck: lines, simpler: lines, folded: lines, starts };
};

type ReadingName = 'played' | 'struck' | 'simpler' | 'folded';

/**
 * Lays an aligned stanza: its chords on its syllables at both levels. The
 * guitar's are guarded where they are placed (`fitted`), over this verse and
 * over `echoes`, the other stanzas' singings of the refrain it stores.
 */
const lay = (
  score: Score.Score,
  { span, alignment, fit, level, why, anchors }: Aligned,
  naming: Naming,
  echoes: readonly Context[],
  shown: ReadonlySet<ReadingName>,
): Laid => {
  if (level === 'text')
    return { level, why, fit, lines: [], struck: [], simpler: [], folded: [], starts: undefined };
  const full = place(
    score,
    span,
    alignment,
    anchors,
    Harmony.chords(score, span.start, span.end, 'full'),
  );
  const held = heldUnder(score, full, anchors, span);
  const readings = (spans: readonly Harmony.Span[]) => {
    const played = place(score, span, alignment, anchors, spans);
    return {
      played,
      struck: strike(score, alignment, played, held),
      simpler: strike(score, alignment, played, held, 'strong+length'),
      folded: strike(score, alignment, played, held, 'length'),
    };
  };
  const plain = Harmony.guitar(score, span.start, span.end, 'all').spans;
  const guitar =
    naming === 'plain'
      ? readings(plain)
      : fitted(
          score,
          { span, anchors, line: 0, map: (tick) => tick },
          echoes,
          full,
          plain,
          readings,
          Harmony.guitar(score, span.start, span.end).spans,
          shown,
        );
  const tpb = score.ticksPerBeat;
  const linesWith = (guitar: ReadonlyArray<ReadonlyArray<Placed[]>>) =>
    alignment.lines.map((line, l) =>
      line.map((s, k): Syllable => {
        const f = full[l]?.[k] ?? [];
        const g = guitar[l]?.[k] ?? [];
        const syllable = syllableOf(s, anchors[l]?.[k], tpb);
        if (Arr.isArrayNonEmpty(f)) syllable.full = f;
        if (Arr.isArrayNonEmpty(g)) syllable.guitar = g;
        return syllable;
      }),
    );
  return {
    level,
    why,
    fit,
    lines: linesWith(guitar.played),
    struck: linesWith(guitar.struck),
    simpler: linesWith(guitar.simpler),
    folded: linesWith(guitar.folded),
    starts: anchors.map((line) => line.map((anchor) => anchor.start)),
  };
};

/** A part from a placement's lines in [from, to), or the text's own lines when it is plain. */
const partOf = (laid: Laid, text: readonly string[], from: number, to: number): Part => {
  const plain: [string, ...string[]] = [text[0] ?? '', ...text.slice(1)];
  const why: [Reason, ...Reason[]] = [laid.why[0] ?? 'notes', ...laid.why.slice(1)];
  const lines = laid.lines.slice(from, to).filter(Arr.isArrayNonEmpty);
  if (laid.level === 'text' || laid.fit === undefined || !Arr.isArrayNonEmpty(lines)) {
    const part: Mutable<Plain> = { _tag: 'Plain', lines: plain, why };
    if (laid.fit !== undefined) part.fit = laid.fit;
    return part;
  }
  return { _tag: 'Sung', level: laid.level, lines, fit: laid.fit, why: laid.why };
};

const held = (lines: readonly string[]): Part => ({
  _tag: 'Plain',
  lines: [lines[0] ?? '', ...lines.slice(1)],
  why: ['held'],
});

/** Why a text's verses cannot be read in printed order. */
const VerseLayoutReason = Schema.Literals([
  'no stanza',
  'stanza ids are not 0, 1, … n - 1',
  'more than one refrain',
  'a verse has no words',
  'a refrain order with no refrain',
  'a refrain with no order',
]);
type VerseLayoutReason = typeof VerseLayoutReason.Type;

/** A text whose verses the compiler cannot read in printed order. */
class VerseLayoutError extends Schema.TaggedError<VerseLayoutError>()('VerseLayoutError', {
  ids: Schema.Array(Schema.Int),
  reason: VerseLayoutReason,
}) {}

/**
 * The text's stanzas in printed order and its refrain. The order is known
 * only when the stanzas' ids are 0, 1, … n - 1 and at most one verse, the
 * refrain, has a negative id, and every verse has a letter; a refrain comes
 * with the order its page sings it in, and an order only with a refrain: any
 * other layout is refused.
 */
const versesOf = (source: Source) => {
  const ids = source.verses.map((verse) => verse.id);
  const stanzas = source.verses.filter((verse) => verse.id >= 0).toSorted((a, b) => a.id - b.id);
  const choruses = source.verses.filter((verse) => verse.id < 0);
  const refuse = (reason: VerseLayoutReason) => Effect.fail(VerseLayoutError.make({ ids, reason }));
  if (!Arr.isArrayNonEmpty(stanzas)) return refuse('no stanza');
  if (stanzas.some((verse, n) => verse.id !== n)) return refuse('stanza ids are not 0, 1, … n - 1');
  if (choruses.length > 1) return refuse('more than one refrain');
  if (source.verses.some((verse) => !/\p{L}/u.test(verse.text)))
    return refuse('a verse has no words');
  const chorus = choruses[0];
  const order = source.order;
  if (chorus === undefined && order !== undefined) return refuse('a refrain order with no refrain');
  if (chorus !== undefined && order === undefined) return refuse('a refrain with no order');
  return Effect.succeed({
    stanzas: Arr.map(stanzas, (verse) => linesOf(verse.text)),
    refrain:
      chorus === undefined || order === undefined
        ? undefined
        : { order, lines: linesOf(chorus.text) },
  });
};

/**
 * How the guitar names its chords: by their place (`strum`, what the hymnal
 * shows), or every one by its plain name (`plain`, the reading a rename is
 * measured against).
 */
export type Naming = 'strum' | 'plain';

/** The qualities of a minor chord on its root: a hymn closing on one on its vi closes in the minor key. */
const MINOR: ReadonlySet<Chord.Quality> = new Set(['m', 'm7', 'm6']);

/** The degree, above a major tonic, of the tonic of the minor key on its signature. */
const RELATIVE_MINOR = 9;

/** The last chord a hymn sings, in its full harmony: the last chord of its last sung line that has one. */
const closingChord = (hymn: Hymn): Chord.Chord | undefined =>
  sungLines(hymn)
    .flatMap((line) => (line.part._tag === 'Sung' ? (line.part.lines[line.line] ?? []) : []))
    .flatMap((syllable) => syllable.full ?? [])
    .at(-1)?.chord;

/** Whether a major-keyed hymn closes on its relative minor, the chord on its vi. */
const closesMinor = (hymn: Hymn): boolean => {
  const last = closingChord(hymn);
  return (
    !hymn.key.minor && last !== undefined && last.root === RELATIVE_MINOR && MINOR.has(last.quality)
  );
};

/** A part with each chord's degrees counted from the relative minor's tonic. */
const fromMinorTonic = (part: Part): Part => {
  if (part._tag === 'Plain') return part;
  const placed = (chords: Syllable['full']) =>
    chords === undefined
      ? undefined
      : Arr.map(chords, (one) => ({ ...one, chord: Chord.rebase(one.chord, RELATIVE_MINOR) }));
  return {
    ...part,
    lines: Arr.map(part.lines, (line) =>
      Arr.map(line, (syllable): Syllable => {
        const out: Mutable<Syllable> = { ...syllable };
        const full = placed(syllable.full);
        const guitar = placed(syllable.guitar);
        if (full !== undefined) out.full = full;
        if (guitar !== undefined) out.guitar = guitar;
        return out;
      }),
    ),
  };
};

/**
 * The hymn in the key its music closes in. A file's key signature says
 * major or minor, but the hymnal's files leave the minor flag unset, so a
 * hymn read in a major key that closes on its vi minor (`closes`, decided
 * on the hymn as the file plays it) is in the relative minor: the
 * signature's other key, each chord's degrees counted from its tonic, so
 * every chord sounds and transposes as before.
 */
const inClosingKey = (hymn: Hymn, closes: boolean): Hymn => {
  if (!closes) return hymn;
  const out: Mutable<Hymn> = {
    ...hymn,
    key: Chord.relativeMinor(hymn.key),
    stanzas: Arr.map(hymn.stanzas, fromMinorTonic),
  };
  if (hymn.refrain !== undefined)
    out.refrain = { ...hymn.refrain, part: fromMinorTonic(hymn.refrain.part) };
  return out;
};

/** Compiles three placement readings from one melody and alignment per stanza. */
export const compilePlacements = (
  source: Source,
  naming: Naming = 'strum',
): Effect.Effect<
  Record<Placement.Placement, Hymn>,
  | Midi.MidiParseError
  | VerseLayoutError
  | PageCount.PageCountError
  | PageSlur.PageSlurError
  | Tune.TuneError
> =>
  Effect.gen(function* () {
    const { stanzas, refrain } = yield* versesOf(source);
    const parts = { stanzas, refrain: refrain?.lines };
    const counts = yield* PageCount.placesOf(source.counts ?? [], parts, Align.wordsOf);
    const slurs = yield* PageSlur.placesOf(
      source.slurs ?? [],
      counts,
      parts,
      Align.wordsOf,
      source.pages ?? [],
    );
    const lastOnly = refrain?.order === 'first-and-last' || refrain?.order === 'after-last';
    const from = lastOnly ? stanzas.length - 1 : 0;
    const tail = (n: number) =>
      refrain === undefined || (lastOnly && n !== from) ? [] : refrain.lines;
    const sung = Sung.of(
      yield* Midi.parse(source.midi),
      stanzas.length,
      Sung.need([...stanzas[0], ...tail(0)]),
    );
    const { midi } = sung;
    const words = [...Arr.lastNonEmpty(stanzas), ...tail(stanzas.length - 1)];
    yield* Tune.check(source.tunes ?? [], stanzas.length, source.pages ?? [], words);
    const score = yield* Tune.correct(sung.score, source.tunes ?? []);
    const spans = score.verses.spans;
    /** The hymn with its timing: each stanza on its verse of the sung file. */
    const timed = (hymn: Mutable<Hymn>, starts: (n: number) => number[][] | undefined): Hymn => {
      const layings = stanzas.map((lines, n): Timing.Laying => ({
        span: spans[n] ?? { start: 0, end: midi.lastTick },
        stanza: lines.length,
        tail: tail(n).length,
        starts: starts(n),
      }));
      hymn.timing = Timing.timingOf(hymn, midi, layings);
      return hymn;
    };
    const head = {
      version: 1,
      book: source.book,
      number: source.number,
      title: source.title,
      key: score.key,
      meter: score.meter,
      verses: {
        text: stanzas.length,
        midi: sung.played,
        exact: score.verses.exact,
      },
    } as const;
    if (source.held !== undefined) {
      const plain: Mutable<Hymn> = { ...head, stanzas: Arr.map(stanzas, held) };
      if (refrain !== undefined)
        plain.refrain = { order: refrain.order, part: held(refrain.lines) };
      const hymn = timed(plain, () => undefined);
      return { beat: hymn, simpler: hymn, file: hymn };
    }
    const aligned = Arr.map(stanzas, (lines, n) =>
      alignOf(
        score,
        n,
        [...lines, ...tail(n)],
        PageSlur.sungOf(slurs, counts, n, lines.length, tail(n).length > 0),
      ),
    );
    for (const [n, { alignment }] of aligned.entries()) {
      if (Number.isFinite(alignment.cost)) continue;
      const keys = alignment.melody.map((note) => note.key);
      const refused = PageSlur.refusal(slurs, n, tail(n).length > 0, keys);
      if (refused !== undefined) return yield* refused;
    }
    const grid: Placement.Grid = {
      ticksPerBeat: PER_BEAT,
      meters: score.meters.map((meter) => ({
        ...meter,
        tick: (meter.tick * PER_BEAT) / score.ticksPerBeat,
      })),
      tonic: Chord.pitchClass(score.key.tonic),
    };
    /** The hymn with each laying's lines `pick` chooses. */
    const build = (
      laid: Arr.NonEmptyReadonlyArray<Laid>,
      pick: (one: Laid) => Syllable[][],
    ): Hymn => {
      const chosen = Arr.map(laid, (one): Laid => ({ ...one, lines: pick(one) }));
      const parts = Arr.map(chosen, (one, n) => {
        const lines = stanzas[n] ?? [];
        return partOf(one, lines, 0, lines.length);
      });
      const hymn: Mutable<Hymn> = { ...head, stanzas: parts };
      const stored = chosen[from];
      const start = stanzas[from]?.length ?? 0;
      if (refrain !== undefined && stored !== undefined) {
        const part = partOf(stored, refrain.lines, start, start + refrain.lines.length);
        hymn.refrain = { order: refrain.order, part };
      }
      return timed(hymn, (n) => laid[n]?.starts);
    };
    const unlaid = Arr.map(aligned, (one) => bare(score, one));
    const outline = build(unlaid, (one) => one.lines);
    const melody = score.melody.map((note) => ({
      start: Math.round((note.start * PER_BEAT) / score.ticksPerBeat),
      end: Math.round((note.end * PER_BEAT) / score.ticksPerBeat),
    }));
    const confirmed = Placement.confirms(grid, Placement.judgedLines(outline, melody));
    const stored = aligned[from];
    const own = stanzas[from]?.length ?? 0;
    const tick = (time: number) => (time * score.ticksPerBeat) / PER_BEAT;
    /**
     * For stanza `from`, every other singing of the refrain it stores, at the
     * times the hymn's timing gives each syllable there: those of the notes it
     * is laid on, or even shares of its line where that stanza laid the line
     * on other syllables, or the intro's for a refrain sung first.
     */
    const echoes = (n: number): Context[] => {
      const timing = outline.timing;
      if (n !== from || stored === undefined || timing === undefined) return [];
      const lines = sungLines(outline);
      const first = stored.anchors[own]?.[0]?.start;
      return lines.flatMap((line, i) => {
        const time = timing.lines[i];
        if (line.verse !== 'refrain' || line.line !== 0 || time === undefined) return [];
        if (first !== undefined && Math.abs(tick(time.start) - first) < score.ticksPerBeat / 16) {
          return [];
        }
        const run = (refrain?.lines ?? []).map((_, l) => timing.lines[i + l]);
        const anchors = run.map((one) => (one?.syllables ?? []).map((t) => ({ start: tick(t) })));
        const end = tick(run.at(-1)?.until ?? time.until);
        return [occurrenceOf(stored.anchors, own, end, anchors)];
      });
    };
    const shown = new Set<ReadingName>(
      confirmed ? ['played', 'struck', 'simpler'] : ['played', 'folded'],
    );
    const laid = Arr.map(aligned, (one, n) => lay(score, one, naming, echoes(n), shown));
    const built = (pick: (one: Laid) => Syllable[][]) => build(laid, pick);
    const asPlayed = built((one) => one.lines);
    const closes = closesMinor(asPlayed);
    return {
      beat: inClosingKey(confirmed ? built((one) => one.struck) : asPlayed, closes),
      simpler: inClosingKey(
        built((one) => (confirmed ? one.simpler : one.folded)),
        closes,
      ),
      file: inClosingKey(asPlayed, closes),
    };
  });

/** The default guitar reading, derived from the same alignment as the other placements. */
export const compile = (
  source: Source,
): Effect.Effect<
  Hymn,
  | Midi.MidiParseError
  | VerseLayoutError
  | PageCount.PageCountError
  | PageSlur.PageSlurError
  | Tune.TuneError
> => compilePlacements(source).pipe(Effect.map((modes) => modes.beat));

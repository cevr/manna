/**
 * A verse's words laid on its melody: each syllable on the note it starts
 * on and the notes it holds through (a melisma), as a hymnal prints the
 * words under the notes.
 *
 * The placement is the cheapest of all that keep the words in order and
 * give every note a syllable. A note continues the syllable before it most
 * cheaply where the other voices hold (the tune moves alone), where it ends
 * an even pair of short notes, and off the bar's first beat; never across a
 * rest. The tune pauses (a rest or a long note) where the words do: after a
 * line, and less surely after a comma or a stop inside one. An unstressed
 * syllable (the, a-far) starts off the bar's strong beats. When the
 * words have more syllables than the tune has notes, a word sung shorter
 * (glo-rious) puts two of its syllables on one note. A vowel drops (ev'ry)
 * only where the phrase cannot carry its words with it sung (`dropsFor`), so a
 * tune that has the note keeps it (ev-er-y).
 */

import type { Note } from './midi.js';
import type { Score } from './score.js';
import * as Syllables from './syllables.js';

export interface Syllable {
  /** The piece printed under the note, punctuation kept: "Al", "might", "y,". */
  readonly text: string;
  /** The word's place in its line. */
  readonly word: number;
  /** The first note it is sung on, by its place in the verse's melody. */
  readonly note: number;
  /** The notes it is sung on: more than one for a melisma, none when it shares the note before. */
  readonly notes: number;
}

export interface Alignment {
  readonly lines: ReadonlyArray<ReadonlyArray<Syllable>>;
  /** The verse's melody, one note per place. */
  readonly melody: readonly Note[];
  /** The syllables the placement laid, each held "-ed" counted apart as the placement weighed it. */
  readonly placed: number;
  /** Notes that continue a syllable as placed, before a held "-ed" joins its word. */
  readonly melismas: number;
  /** Syllables sung on the note before them, within a word and across words. */
  readonly shared: { readonly inWord: number; readonly acrossWords: number };
  /** The placement's cost: lower is likelier. */
  readonly cost: number;
}

/** Numeric anchors shared by chord placement and timing. Shared syllables
 * retain their predecessor's onset; at a line opening they use that line's
 * first owned note, or the preceding anchor when the whole line shares.
 * A melisma ends at its last assigned note, including internal rests.
 */
export const anchorsOf = (alignment: Alignment, start: number) => {
  let before = start;
  return alignment.lines.map((line) => {
    const own = line.map((s) => (s.notes > 0 ? alignment.melody[s.note]?.start : undefined));
    let last = own.find((tick) => tick !== undefined) ?? before;
    const anchors = line.map((s, i) => {
      last = own[i] ?? last;
      return {
        note: s.note,
        notes: s.notes,
        start: last,
        end: s.notes > 0 ? (alignment.melody[s.note + s.notes - 1]?.end ?? last) : last,
      };
    });
    before = last;
    return anchors;
  });
};

interface Planned {
  readonly line: number;
  readonly word: number;
  readonly text: string;
  readonly lineStart: boolean;
  /** Whether it begins its word. */
  readonly wordStart: boolean;
  /** Whether the words pause after it: its word ends in a comma or a stop. */
  readonly pauses: boolean;
  /** Whether it is stressed, when the dictionary knows. */
  readonly stressed: boolean | undefined;
  /** Whether it may share the note before: a later syllable of a word that may be sung shorter, of a word that drops a vowel only its last, one for each vowel it may drop. */
  readonly mayShare: boolean;
  /** Whether that share drops an unstressed vowel (ev'ry), which only a phrase too short for its words asks for (`dropsFor`). */
  readonly syncope: boolean;
  /** Whether it is an unmarked "-ed" the word before it holds on any note it takes (`Syllables.heldEnding`). */
  readonly held: boolean;
  /** The pitch classes of the notes the page prints it on, when it was read there: it takes exactly those. */
  readonly printed: readonly number[] | undefined;
}

const COST = {
  hold: 1,
  alone: -0.6,
  evenPair: -0.3,
  short: -0.2,
  repeat: 1,
  downbeat: 0.5,
  lineInPhrase: 0.8,
  pauseInPhrase: 0,
  breakInWords: 0,
  restInWords: 0.6,
  weakOnStrong: 0.2,
  shareInWord: 0.5,
  shareAcross: 3,
} as const;

/** A line's words: tokens with letters, punctuation-only tokens kept on the word before. */
export const wordsOf = (line: string): string[] =>
  line
    .split(/\s+/)
    .filter((token) => token !== '')
    .reduce<string[]>((words, token) => {
      const last = words.length - 1;
      if (!/[a-z]/i.test(token) && last >= 0) words[last] = `${words[last]} ${token}`;
      else words.push(token);
      return words;
    }, []);

/**
 * The lines' syllables as the aligner lays them. A word the page was read at
 * (`pages`, keyed `line:word`) is sung in the page's count there and no
 * other; any other word in each count it may have. A syllable the page was
 * read at (`slurs`, keyed `line:word:syllable`) carries its printed notes.
 */
const plan = (
  lines: readonly string[],
  pages: ReadonlyMap<string, number>,
  slurs: ReadonlyMap<string, readonly number[]>,
): Planned[] =>
  lines.flatMap((line, l) =>
    wordsOf(line).flatMap((word, w) => {
      const page = pages.get(`${l}:${w}`);
      const counts = page === undefined ? Syllables.counts(word) : [page];
      const ending = page === undefined && Syllables.heldEnding(word);
      const pieces = Syllables.split(word, page ?? Math.max(1, ...Syllables.sungCounts(word)));
      const held = ending && pieces.length > 1 && /^ed\W*$/i.test(pieces.at(-1) ?? '');
      const shorter = counts.some((count) => count < pieces.length);
      const merges =
        page === undefined && Syllables.withoutSyncope(word).some((count) => count < pieces.length);
      const drops = pieces.length - Math.min(...counts);
      const stresses = Syllables.stresses(word, pieces.length);
      return pieces.map((text, p) => ({
        line: l,
        word: w,
        text,
        lineStart: w === 0 && p === 0,
        wordStart: p === 0,
        pauses: p === pieces.length - 1 && /[,;:.!?]["'’”)]*$/.test(word),
        stressed: stresses?.[p],
        mayShare: shorter && p >= (merges ? 1 : pieces.length - drops),
        syncope: shorter && !merges && p > 0,
        held: held && p > 0 && p === pieces.length - 1,
        printed: slurs.get(`${l}:${w}:${p}`),
      }));
    }),
  );

/**
 * How strong a beat a tick falls on: 2 the bar's first, 1 the middle of a
 * bar of two or four beats, 0.5 another beat, 0 between beats. The files
 * pad a pickup with silence, so bars count from the file's first tick, and
 * from each change of meter.
 */
const strength = (score: Score, tick: number): number => {
  const beat = score.ticksPerBeat;
  const meter = score.meters.findLast((m) => m.tick <= tick) ?? { ...score.meter, tick: 0 };
  const { numerator, denominator } = meter;
  const compound = denominator === 8 && numerator % 3 === 0;
  const pulse = compound ? 1.5 * beat : (4 / denominator) * beat;
  const pulses = compound ? numerator / 3 : numerator;
  const bar = (beat * 4 * numerator) / denominator;
  const near = (at: number) => Math.abs(at - Math.round(at)) * pulse < beat / 16;
  const place = ((tick - meter.tick) % bar) / pulse;
  if (!near(place)) return 0;
  const at = Math.round(place) % pulses;
  if (at === 0) return 2;
  return pulses % 2 === 0 && at === pulses / 2 ? 1 : 0.5;
};

/**
 * A verse's notes and, for each, whether a phrase ends before it and what
 * holding it costs. A held "-ed" sung on a note of its own costs what
 * holding that note costs without the repeat price (`sustain`): the page
 * prints such an "-ed" under the word that holds the note, and a re-struck
 * pitch is where it is sung.
 */
const notesOf = (score: Score, verse: number, end: number) => {
  const { start } = score.verses.spans[verse] ?? { start: 0 };
  const beat = score.ticksPerBeat;
  const melody = score.melody.filter((note) => note.start >= start && note.start < end);
  const long = score.meter.denominator === 8 ? 1.5 * beat : 2 * beat;
  const rests = melody.map((note, j) => {
    const before = melody[j - 1];
    return before !== undefined && note.start - before.end >= beat / 4;
  });
  const breaks = melody.map((note, j) => {
    const before = melody[j - 1];
    return before === undefined || rests[j] === true || note.start - before.start >= long;
  });
  const alone = melody.map(
    (note) =>
      !score.harmony.some(
        (other) =>
          other !== note && Math.abs(other.start - note.start) <= beat / 16 && other.key < note.key,
      ),
  );
  const sustain = melody.map((note, j) => {
    const before = melody[j - 1];
    if (before === undefined || rests[j] === true) return Number.POSITIVE_INFINITY;
    const length = note.end - note.start;
    const even = length <= beat && Math.abs(before.end - before.start - length) < beat / 8;
    const downbeat = strength(score, note.start) === 2;
    return (
      COST.hold +
      (alone[j] === true ? COST.alone : 0) +
      (even ? COST.evenPair : 0) +
      (length < beat ? COST.short : 0) +
      (downbeat ? COST.downbeat : 0)
    );
  });
  const hold = sustain.map((cost, j) => {
    const [note, before] = [melody[j], melody[j - 1]];
    return note !== undefined && before?.key === note.key ? cost + COST.repeat : cost;
  });
  const strong = melody.map((note) => strength(score, note.start));
  return { melody, rests, breaks, alone, hold, sustain, strong };
};

type Step = 'hold' | 'start' | 'share';
type Notes = ReturnType<typeof notesOf>;

/**
 * What starting a syllable on note j costs, after the syllable before it:
 * the tune should pause there exactly when the words do, and its strong
 * beats carry stressed syllables.
 */
const startCost = (notes: Notes, before: Planned | undefined, syllable: Planned, j: number) => {
  const weak = syllable.stressed === false ? COST.weakOnStrong * (notes.strong[j] ?? 0) : 0;
  if (before === undefined) return weak;
  if (notes.breaks[j] !== true) {
    if (syllable.lineStart) return weak + COST.lineInPhrase;
    return weak + (before.pauses ? COST.pauseInPhrase : 0);
  }
  if (syllable.lineStart || before.pauses) return weak;
  return weak + (notes.rests[j] === true ? COST.restInWords : COST.breakInWords);
};

/**
 * The table of cheapest placements: cost(i, j) sings i syllables on j notes,
 * the i-th ending at note j - 1, and step[i][j] is the move that got there.
 */
class Table {
  readonly best: Float64Array[];
  readonly step: Array<Array<Step | undefined>>;
  constructor(syllables: number, notes: number) {
    this.best = Array.from({ length: syllables + 1 }, () =>
      new Float64Array(notes + 1).fill(Number.POSITIVE_INFINITY),
    );
    this.step = Array.from({ length: syllables + 1 }, () => new Array<Step | undefined>(notes + 1));
  }
  cost(i: number, j: number): number {
    return this.best[i]?.[j] ?? Number.POSITIVE_INFINITY;
  }
  /** Keeps the move when it is cheaper than the one there. */
  offer(i: number, j: number, cost: number, how: Step): void {
    const [row, steps] = [this.best[i], this.step[i]];
    if (row === undefined || steps === undefined || cost >= (row[j] ?? Number.POSITIVE_INFINITY))
      return;
    row[j] = cost;
    steps[j] = how;
  }
}

/** Where a laying may drop a vowel: in which lines, and the note each line's first syllable must start on. */
interface Drops {
  readonly lines: ReadonlySet<number>;
  readonly starts: ReadonlyMap<number, number>;
}

/**
 * What a syllable sung on the note before it costs. A share only a dropped
 * vowel allows (heav'n-ly) is free in a line `dropsFor` opens, since the
 * phrase there cannot carry the word whole, and barred in every other line.
 */
const shareCost = (syllable: Planned, drops: Drops) => {
  if (syllable.syncope)
    return syllable.mayShare && drops.lines.has(syllable.line) ? 0 : Number.POSITIVE_INFINITY;
  return syllable.mayShare ? COST.shareInWord : COST.shareAcross;
};

/** Whether the notes from j on are the ones the page prints a syllable on. */
const playsPrinted = (notes: Notes, j: number, printed: readonly number[]) =>
  printed.every((pitch, k) => {
    const note = notes.melody[j + k];
    return note !== undefined && note.key % 12 === pitch;
  });

/**
 * The table filled move by move. A syllable read off the page starts only
 * where its printed notes are and takes them all in one move, so it neither
 * holds a further note nor shares one, and its notes cost no hold: they are
 * known, not guessed.
 */
const fill = (planned: readonly Planned[], notes: Notes, drops: Drops) => {
  const [S, N] = [planned.length, notes.melody.length];
  const table = new Table(S, N);
  table.offer(0, 0, 0, 'start');
  const moves = (i: number, j: number, here: number) => {
    const syllable = planned[i];
    if (i > 0 && j < N && planned[i - 1]?.printed === undefined)
      table.offer(i, j + 1, here + (notes.hold[j] ?? Number.POSITIVE_INFINITY), 'hold');
    if (syllable === undefined) return;
    const pinned = syllable.lineStart ? drops.starts.get(syllable.line) : undefined;
    const start = syllable.held
      ? (notes.sustain[j] ?? Number.POSITIVE_INFINITY)
      : startCost(notes, planned[i - 1], syllable, j);
    const { printed } = syllable;
    if (
      j < N &&
      (pinned === undefined || pinned === j) &&
      (printed === undefined || playsPrinted(notes, j, printed))
    )
      table.offer(i + 1, j + (printed?.length ?? 1), here + start, 'start');
    if (printed !== undefined) return;
    if (i > 0 && j > 0 && pinned === undefined)
      table.offer(i + 1, j, here + shareCost(syllable, drops), 'share');
  };
  for (let i = 0; i <= S; i++) {
    for (let j = 0; j <= N; j++) {
      const here = table.cost(i, j);
      if (here !== Number.POSITIVE_INFINITY) moves(i, j, here);
    }
  }
  return { cost: table.cost(S, N), step: table.step };
};

/** Walks the table back from all syllables on all notes: each syllable's first note and how many it holds, a start taking all the notes the page prints it on. */
const walk = (
  step: ReadonlyArray<ReadonlyArray<Step | undefined>>,
  planned: readonly Planned[],
  N: number,
) => {
  const S = planned.length;
  const first = new Array<number>(S).fill(0);
  const held = new Array<number>(S).fill(0);
  let [i, j] = [S, N];
  for (let how = step[i]?.[j]; i > 0 && how !== undefined; how = step[i]?.[j]) {
    const taken = how === 'start' ? (planned[i - 1]?.printed?.length ?? 1) : 1;
    if (how !== 'hold') first[i - 1] = j - taken;
    if (how !== 'share') held[i - 1] = (held[i - 1] ?? 0) + taken;
    if (how !== 'hold') i -= 1;
    if (how !== 'share') j -= taken;
  }
  return { first, held };
};

type Laid = ReturnType<typeof walk> & { readonly cost: number };

interface Miss {
  /** The line too long for its phrase. */
  readonly long: number;
  /** The line whose first syllable missed its break, and that break's note. */
  readonly line: number;
  readonly note: number;
  /** Whether the line's first word fell back on the phrase before (else the line before's last word ran on). */
  readonly late: boolean;
}

/** The lines a laying lays one note off a phrase break they could drop a vowel to meet. */
const missesOf = (planned: readonly Planned[], notes: Notes, laid: Laid): Miss[] => {
  const { first, held } = laid;
  const opens = (j: number) => notes.breaks[j] === true && notes.alone[j] !== true;
  const word = (k: number) => held[k] === 1 && planned[k]?.wordStart === true;
  const dropsIn = (line: number) => planned.some((s) => s.line === line && s.syncope);
  return planned.flatMap((syllable, k): Miss[] => {
    const j = first[k] ?? 0;
    if (!syllable.lineStart || k === 0 || (held[k] ?? 0) === 0 || opens(j)) return [];
    const late = word(k) && first[k + 1] === j + 1 && word(k + 1) && opens(j + 1);
    const early = word(k - 1) && first[k - 1] === j - 1 && opens(j - 1);
    if (late && dropsIn(syllable.line))
      return [{ long: syllable.line, line: syllable.line, note: j + 1, late: true }];
    if (early && dropsIn(syllable.line - 1))
      return [{ long: syllable.line - 1, line: syllable.line, note: j - 1, late: false }];
    return [];
  });
};

/**
 * Where a vowel may drop, read from the verse laid with none dropped
 * (`whole`): a phrase cannot carry its words with every vowel sung when that
 * laying sings a syllable on the note before it where no dropped vowel
 * allows it, across words or inside a word whose vowel the dictionary keeps
 * (be-low on one note; the verse is short of notes), or when
 * a line misses the phrase break it starts on by one note, its first word on
 * the closing note of the phrase before (All | the heav-en-ly) or the line
 * before's last word on the opening note of its own (treach-er-ous | shoal,
 * Chart). A break is a phrase's only where the other voices strike again,
 * and a word held across one (morn—ing) misses none. A short verse may drop
 * a vowel in any line. A missed break lets the line too long for its phrase
 * drop one, with that line on its break and the lines on the far side of it
 * from the miss kept on the breaks they start on; the lines on the near side,
 * which the miss pushed, lay again. A laying that then misses another break
 * the same way repairs that one too.
 */
const dropsFor = (
  planned: readonly Planned[],
  notes: Notes,
  whole: Laid,
  lay: (drops: Drops) => Laid,
): Laid => {
  if (planned.some((syllable, k) => !syllable.mayShare && whole.held[k] === 0))
    return lay({ lines: new Set(planned.map((syllable) => syllable.line)), starts: new Map() });
  const opens = (j: number) => notes.breaks[j] === true && notes.alone[j] !== true;
  const anchors = planned.flatMap((syllable, k) => {
    const j = whole.first[k] ?? 0;
    return syllable.lineStart && (whole.held[k] ?? 0) > 0 && opens(j)
      ? [[syllable.line, j] as const]
      : [];
  });
  let laid = whole;
  let missed: Miss[] = [];
  for (;;) {
    const found = missesOf(planned, notes, laid).filter(
      (m) => !missed.some((n) => n.line === m.line),
    );
    if (found.length === 0) return laid;
    missed = [...missed, ...found];
    const next = lay({
      lines: new Set(missed.map((m) => m.long)),
      starts: new Map([
        ...anchors.filter(([line]) =>
          missed.every((m) => (m.late ? line > m.long : line <= m.long)),
        ),
        ...missed.map((m) => [m.line, m.note] as const),
      ]),
    });
    if (!Number.isFinite(next.cost)) return laid;
    laid = next;
  }
};

/**
 * Where a verse's words end in the score: at its span's end, or at the
 * tune's closing Amen (`Score.Verses.amen`) inside the span when the words
 * do not end on "Amen", which the organ then plays alone.
 */
const wordsEnd = (score: Score, verse: number, lines: readonly string[]) => {
  const end = score.verses.spans[verse]?.end ?? 0;
  const amen = score.verses.amen;
  const sungAmen = /\bamen\W*$/iu.test(lines.join(' '));
  return amen !== undefined && amen < end && !sungAmen ? amen : end;
};

/**
 * Lays one verse's lines (its refrain's after them, as sung) on that verse
 * of the score's melody, by its place among the score's verses: first with
 * every vowel sung, then, where that laying shows a phrase too short for its
 * words (`dropsFor`), with a vowel dropped there. What the page was read to
 * print, a word's count (`pages`) and a syllable's notes (`slurs`), is kept
 * as printed; the cost is infinite when no laying keeps it.
 */
export const align = (
  score: Score,
  verse: number,
  lines: readonly string[],
  pages: ReadonlyMap<string, number> = new Map(),
  slurs: ReadonlyMap<string, readonly number[]> = new Map(),
): Alignment => {
  const planned = plan(lines, pages, slurs);
  const notes = notesOf(score, verse, wordsEnd(score, verse, lines));
  const lay = (drops: Drops): Laid => {
    const { cost, step } = fill(planned, notes, drops);
    return { cost, ...walk(step, planned, notes.melody.length) };
  };
  const whole = lay({ lines: new Set(), starts: new Map() });
  const { cost, first, held } = dropsFor(planned, notes, whole, lay);
  const sung = planned.map((syllable, k) => ({
    ...syllable,
    note: first[k] ?? 0,
    notes: held[k] ?? 0,
  }));
  const shared = sung.filter((syllable) => syllable.notes === 0);
  const cut = lines.map((_, l) => recut(sung.filter((syllable) => syllable.line === l)));
  const placed = lines.map((_, l) =>
    recut(sung.filter((syllable) => syllable.line === l).map((s) => ({ ...s, held: false }))),
  );
  return {
    lines: cut,
    melody: notes.melody,
    placed: placed.reduce((n, line) => n + line.length, 0),
    melismas: sung.reduce((n, syllable) => n + Math.max(0, syllable.notes - 1), 0),
    shared: {
      inWord: shared.filter((syllable) => syllable.mayShare).length,
      acrossWords: shared.filter((syllable) => !syllable.mayShare).length,
    },
    cost,
  };
};

type Sung = Planned & { note: number; notes: number };

/** A word's pieces with its held "-ed" joined to the piece before: one syllable over both their notes (saved). */
const hold = (pieces: readonly Sung[]): Sung[] => {
  const out: Sung[] = [];
  for (const piece of pieces) {
    const before = out.at(-1);
    if (!piece.held || before === undefined) {
      out.push(piece);
      continue;
    }
    out[out.length - 1] = {
      ...before,
      text: `${before.text}${piece.text}`,
      pauses: piece.pauses,
      note: before.notes > 0 ? before.note : piece.note,
      notes: before.notes + piece.notes,
    };
  }
  return out;
};

/**
 * A word's pieces as sung: a held "-ed" joined to its stem, and a word two of
 * whose syllables share a note cut again into as many pieces as it has notes
 * (glo-rious).
 */
const recut = (line: readonly Sung[]): Syllable[] => {
  const words = [...new Set(line.map((syllable) => syllable.word))];
  return words.flatMap((w) => {
    const pieces = hold(line.filter((syllable) => syllable.word === w));
    const sounding = pieces.filter((syllable) => syllable.notes > 0);
    if (sounding.length === pieces.length || sounding.length === 0) {
      return pieces.map(({ text, word, note, notes }) => ({ text, word, note, notes }));
    }
    const whole = pieces.map((syllable) => syllable.text).join('');
    const again = Syllables.split(whole, sounding.length);
    return sounding.map((syllable, k) => ({
      text: again[k] ?? '',
      word: w,
      note: syllable.note,
      notes: syllable.notes,
    }));
  });
};

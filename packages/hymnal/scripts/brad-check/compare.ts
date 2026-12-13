/**
 * Brad Warden's hymn chord charts (bradwarden.com/music/hymnchords, his
 * ChordPro files) held against the chords the compiled hymnal reads from
 * MIDI: his chart read into lines of chords and words, his letters laid on
 * ours, and each of his chords compared with the chord ours sounds there.
 */

import { Option } from 'effect';

import * as Chord from '../../src/chord.js';
import type { Hymn, Part } from '../../src/hymn.js';

/** One chord of his chart and the words after it up to the next; a line's opening words carry none. */
export interface Segment {
  readonly chord: string | undefined;
  readonly lyric: string;
}

/** One of his charts: the hymnal number and title from its `{title: n. Title}`, and its sung lines. */
export interface Chart {
  readonly number: number;
  readonly title: string;
  readonly lines: ReadonlyArray<ReadonlyArray<Segment>>;
}

/**
 * Reads one of his ChordPro files: the title directive gives the number,
 * each other line that is neither blank, a `#` comment nor a directive is a
 * sung line cut at each `[chord]`. None when the file has no numbered title.
 */
export const parseChart = (text: string): Option.Option<Chart> => {
  const title = /\{title:\s*(\d+)\.\s*(.*?)\}/.exec(text);
  if (title === null) return Option.none();
  const lines = text
    .split('\n')
    .map((raw) => raw.trimEnd())
    .filter((line) => line !== '' && !line.startsWith('#') && !line.startsWith('{'))
    .map((line) => {
      const parts = line.split(/\[([^\]]*)\]/);
      const opening = (parts[0] ?? '').trim();
      const segments: Segment[] = opening === '' ? [] : [{ chord: undefined, lyric: opening }];
      for (let i = 1; i < parts.length; i += 2) {
        segments.push({ chord: parts[i] ?? '', lyric: (parts[i + 1] ?? '').trim() });
      }
      return segments;
    });
  return Option.some({ number: Number(title[1]), title: title[2] ?? '', lines });
};

/** A chord by pitch classes: its root, its quality, the bass when one is named, and its name as written. */
export interface Named {
  readonly root: number;
  readonly quality: Chord.Quality;
  readonly bass: number | undefined;
  readonly name: string;
}

/** His quality suffixes, each as the quality ours names. */
const SUFFIX = new Map<string, Chord.Quality>(
  Object.entries({
    '': '',
    m: 'm',
    '7': '7',
    m7: 'm7',
    maj7: 'maj7',
    M7: 'maj7',
    '6': '6',
    m6: 'm6',
    dim: 'dim',
    dim7: 'dim7',
    dim6: 'dim7',
    aug: 'aug',
    '.aug': 'aug',
    '+': 'aug',
    sus: 'sus4',
    sus4: 'sus4',
    sus2: 'sus2',
    '2': 'sus2',
    sus7: '7sus4',
    '7sus': '7sus4',
    m7b5: 'm7b5',
  } as const),
);

/** One of his chord names read: a chord, one of his no-chord marks (`x`, `N.C.`), or a name not read. */
export type Read =
  | { readonly _tag: 'chord'; readonly chord: Named }
  | { readonly _tag: 'silent' }
  | { readonly _tag: 'unread' };

/** Reads one of his chord names. */
export const parseName = (name: string): Read => {
  if (name === 'x' || name === 'N.C.') return { _tag: 'silent' };
  const m = /^([A-G][#b]?)(.*?)(?:\/([A-G][#b]?))?$/.exec(name);
  const quality = m === null ? undefined : SUFFIX.get(m[2] ?? '');
  if (m === null || quality === undefined) return { _tag: 'unread' };
  return {
    _tag: 'chord',
    chord: {
      root: Chord.pitchClass(m[1] ?? ''),
      quality,
      bass: m[3] === undefined ? undefined : Chord.pitchClass(m[3]),
      name,
    },
  };
};

/** The kind a quality belongs to: a guitarist strums C, C7, Cmaj7 and C6 as one C, and so on. */
const KIND: Readonly<Record<Chord.Quality, string>> = {
  '': 'major',
  '7': 'major',
  maj7: 'major',
  '6': 'major',
  m: 'minor',
  m7: 'minor',
  m6: 'minor',
  dim: 'diminished',
  dim7: 'diminished',
  m7b5: 'diminished',
  aug: 'augmented',
  sus4: 'suspended',
  sus2: 'suspended',
  '7sus4': 'suspended',
};

const mod12 = (n: number) => ((n % 12) + 12) % 12;

/** His chord, raised `transpose` semitones, has our chord's root. */
const sameRoot = (his: Named, ours: Named, transpose: number) =>
  mod12(his.root + transpose) === ours.root;

/**
 * The agreement rule: his chord, raised `transpose` semitones, has our
 * chord's root and kind (C7 agrees with C, Cm does not); a bass is not compared.
 */
export const agrees = (his: Named, ours: Named, transpose: number): boolean =>
  sameRoot(his, ours, transpose) && KIND[his.quality] === KIND[ours.quality];

/** Where a chord of ours comes: its syllable, beats after that syllable starts, and the chord. */
export interface Placed {
  readonly syllable: number;
  readonly at: number;
  readonly chord: Named;
}

/** A syllable of our stanza or refrain; a plain part's words count as one syllable each. */
export interface OurSyllable {
  readonly part: 'stanza' | 'refrain';
  readonly line: number;
  readonly text: string;
  readonly guitar: ReadonlyArray<Placed>;
  readonly full: ReadonlyArray<Placed>;
}

/** Our stanza and refrain as letters, each letter's syllable and its place in it, and the stanza's level. */
export interface OurText {
  readonly syllables: ReadonlyArray<OurSyllable>;
  readonly letters: string;
  readonly syllableOf: ReadonlyArray<number>;
  readonly offsetOf: ReadonlyArray<number>;
  readonly level: 'syllable' | 'line' | 'text';
}

/** The letters a and z hold, accents and everything else dropped. */
const lettersOf = (text: string) =>
  [...text.toLowerCase().normalize('NFD')].filter((c) => c >= 'a' && c <= 'z').join('');

/** Our stanza `at` (stanza 1 by default) and refrain, the parts his charts give, laid out letter by letter. */
export const ourText = (hymn: Hymn, at = 0): OurText => {
  const stanza = hymn.stanzas[at] ?? hymn.stanzas[0];
  const tonic = Chord.pitchClass(hymn.key.tonic);
  const named = (c: Chord.Chord): Named => ({
    root: mod12(tonic + c.root),
    quality: c.quality,
    bass: c.bass === undefined ? undefined : mod12(tonic + c.bass),
    name: Chord.format(c, hymn.key),
  });
  const parts: ReadonlyArray<readonly ['stanza' | 'refrain', Part]> = [
    ['stanza', stanza],
    ...(hymn.refrain === undefined ? [] : [['refrain', hymn.refrain.part] as const]),
  ];
  const syllables: OurSyllable[] = [];
  let letters = '';
  const syllableOf: number[] = [];
  const offsetOf: number[] = [];
  const add = (syllable: OurSyllable) => {
    const at = syllables.length;
    syllables.push(syllable);
    const own = lettersOf(syllable.text);
    letters += own;
    for (let k = 0; k < own.length; k++) {
      syllableOf.push(at);
      offsetOf.push(k);
    }
  };
  for (const [name, part] of parts) {
    if (part._tag === 'Plain') {
      for (const [line, text] of part.lines.entries()) {
        for (const word of text.split(/\s+/))
          add({ part: name, line, text: word, guitar: [], full: [] });
      }
      continue;
    }
    for (const [line, row] of part.lines.entries()) {
      for (const s of row) {
        const syllable = syllables.length;
        const placed = (
          list: ReadonlyArray<{ readonly chord: Chord.Chord; readonly at: number }> | undefined,
        ) => (list ?? []).map((p) => ({ syllable, at: p.at, chord: named(p.chord) }));
        add({ part: name, line, text: s.text, guitar: placed(s.guitar), full: placed(s.full) });
      }
    }
  }
  return {
    syllables,
    letters,
    syllableOf,
    offsetOf,
    level: stanza._tag === 'Plain' ? 'text' : stanza.level,
  };
};

/**
 * For each letter of `a`, the letter of `b` it is matched to in a longest
 * common subsequence of the two, or -1.
 */
export const matchLetters = (a: string, b: string): Int32Array => {
  const n = a.length;
  const m = b.length;
  const width = m + 1;
  const dp = new Uint16Array((n + 1) * width);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i * width + j] =
        a[i] === b[j]
          ? (dp[(i + 1) * width + j + 1] ?? 0) + 1
          : Math.max(dp[(i + 1) * width + j] ?? 0, dp[i * width + j + 1] ?? 0);
    }
  }
  const map = new Int32Array(n).fill(-1);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      map[i] = j;
      i++;
      j++;
    } else if ((dp[(i + 1) * width + j] ?? 0) >= (dp[i * width + j + 1] ?? 0)) i++;
    else j++;
  }
  return map;
};

/** One of his chords as written: its line, its name, and the letter of his words it starts on. */
interface Written {
  readonly line: number;
  readonly raw: string;
  readonly read: Read;
  /** Written with no words after it: a change under the syllable before. */
  readonly hold: boolean;
  /** His letter it lands on; for a hold, the last letter before it (-1 at the very start). */
  readonly letter: number;
  /** The letters of the words after it. */
  readonly span: number;
  readonly lyric: string;
}

/** His chords in order over his words read as letters. */
const writtenOf = (chart: Chart) => {
  let letters = '';
  const written: Written[] = [];
  for (const [line, segments] of chart.lines.entries()) {
    for (const segment of segments) {
      const own = lettersOf(segment.lyric);
      if (segment.chord !== undefined) {
        const hold = own.length === 0;
        written.push({
          line,
          raw: segment.chord,
          read: parseName(segment.chord),
          hold,
          letter: hold ? letters.length - 1 : letters.length,
          span: own.length,
          lyric: segment.lyric,
        });
      }
      letters += own;
    }
  }
  return { letters, written };
};

/**
 * The chords of ours sounding where one of his lands: for a hold, the changes
 * ours makes after the syllable starts, if any; else the last chord placed
 * at or before the syllable's start.
 */
const sounding = (
  list: ReadonlyArray<Placed>,
  syllable: number,
  hold: boolean,
): ReadonlyArray<Placed> => {
  if (hold) {
    const later = list.filter((p) => p.syllable === syllable && p.at > 0);
    if (later.length > 0) return later;
  }
  let last: Placed | undefined;
  for (const p of list) {
    if (p.syllable < syllable || (p.syllable === syllable && p.at === 0)) last = p;
    else break;
  }
  return last === undefined ? [] : [last];
};

/** What one of his chords was held against: compared, or why not. */
export type Outcome = 'compared' | 'silent' | 'unread' | 'unaligned' | 'chordless';

/** One of his chords beside ours. */
export interface Position {
  readonly line: number;
  readonly raw: string;
  readonly lyric: string;
  readonly hold: boolean;
  readonly outcome: Outcome;
  /** Our syllable it lands on, when his words align with ours there. */
  readonly syllable: string | undefined;
  readonly guitar: ReadonlyArray<string>;
  readonly full: ReadonlyArray<string>;
  readonly guitarAgrees: boolean;
  readonly fullAgrees: boolean;
}

/** A tally: how many agree of how many compared. */
export interface Tally {
  readonly agree: number;
  readonly of: number;
}

/** One hymn of his held against ours. */
export interface Compared {
  readonly number: number;
  readonly title: string;
  readonly level: OurText['level'];
  /** Our stanza his chart is held against, from 1: the one whose words his match best. */
  readonly stanza: number;
  /** The semitones his chords are raised by to fit ours best; 0 for the same key. */
  readonly transpose: number;
  readonly guitar: Tally;
  readonly full: Tally;
  readonly positions: ReadonlyArray<Position>;
}

/**
 * Holds his chart against our hymn: against our stanza (with the refrain)
 * whose letters match the most of his, the first on a tie, as he charts one
 * stanza, mostly the first; his letters are matched to ours; each
 * chord of his lands on the syllable its first letter matches (a chord whose
 * first letter is unmatched, on the first matched letter of its words), and
 * is compared with the chord each of our levels sounds there. His chords are
 * first raised by the semitones that put the most of them on our guitar
 * chord's root, the lowest on a tie. A chord is compared when ours sounds a
 * guitar chord there; it agrees by `agrees`.
 */
export const compare = (chart: Chart, hymn: Hymn): Compared => {
  const his = writtenOf(chart);
  const tried = hymn.stanzas.map((_, at) => {
    const text = ourText(hymn, at);
    const letters = matchLetters(his.letters, text.letters);
    return { at, text, letters, matched: letters.filter((to) => to >= 0).length };
  });
  const best = tried.reduce((a, b) => (b.matched > a.matched ? b : a));
  const { text: ours, letters: map } = best;
  const landed = his.written.map((w) => {
    let at = w.letter >= 0 ? (map[w.letter] ?? -1) : -1;
    if (at < 0 && !w.hold) {
      for (let k = w.letter; k < w.letter + w.span && k < his.letters.length; k++) {
        const to = map[k] ?? -1;
        if (to >= 0) {
          at = to;
          break;
        }
      }
    }
    return { w, syllable: at < 0 ? undefined : ours.syllableOf[at] };
  });
  const guitar = ours.syllables.flatMap((s) => s.guitar);
  const full = ours.syllables.flatMap((s) => s.full);
  const onRoot = (t: number) =>
    landed.filter(({ w, syllable }) => {
      const read = w.read;
      return (
        read._tag === 'chord' &&
        syllable !== undefined &&
        sounding(guitar, syllable, w.hold).some((p) => sameRoot(read.chord, p.chord, t))
      );
    }).length;
  let transpose = 0;
  if (guitar.length > 0) {
    let most = -1;
    for (let t = 0; t < 12; t++) {
      const n = onRoot(t);
      if (n > most) {
        most = n;
        transpose = t;
      }
    }
  }
  const positions = landed.map(({ w, syllable }): Position => {
    const base = {
      line: w.line,
      raw: w.raw,
      lyric: w.lyric,
      hold: w.hold,
      syllable: syllable === undefined ? undefined : ours.syllables[syllable]?.text,
      guitar: [],
      full: [],
      guitarAgrees: false,
      fullAgrees: false,
    };
    if (w.read._tag !== 'chord') return { ...base, outcome: w.read._tag };
    if (syllable === undefined) return { ...base, outcome: 'unaligned' };
    const chord = w.read.chord;
    const g = sounding(guitar, syllable, w.hold);
    const f = sounding(full, syllable, w.hold);
    return {
      ...base,
      outcome: g.length === 0 ? 'chordless' : 'compared',
      guitar: g.map((p) => p.chord.name),
      full: f.map((p) => p.chord.name),
      guitarAgrees: g.some((p) => agrees(chord, p.chord, transpose)),
      fullAgrees: f.some((p) => agrees(chord, p.chord, transpose)),
    };
  });
  const compared = positions.filter((p) => p.outcome === 'compared');
  return {
    number: chart.number,
    title: chart.title,
    level: ours.level,
    stanza: best.at + 1,
    transpose,
    guitar: { agree: compared.filter((p) => p.guitarAgrees).length, of: compared.length },
    full: { agree: compared.filter((p) => p.fullAgrees).length, of: compared.length },
    positions,
  };
};

/** How many syllables open our stanza 1 with no guitar chord: 0 when its first syllable has one, or it is plain. */
export const chordlessOpening = (hymn: Hymn): number => {
  const first = hymn.stanzas[0];
  if (first._tag === 'Plain') return 0;
  const line = first.lines[0];
  const at = line.findIndex((s) => s.guitar !== undefined);
  return at < 0 ? line.length : at;
};

/** Stems whose "-ed" a hymnal sings as its own syllable. */
const SUNG_ED = /^(bless|wick|belov|learn|nak|rag|crook)$/;

/**
 * Our words, in every sung part, cut with "-ed" as their own last syllable
 * after a stem that ends in neither t nor d (`pro-mis-ed`, `sav-ed`), written
 * cut; words a hymnal sings so (blessed, wicked, beloved) are left out.
 */
export const edSplits = (hymn: Hymn): ReadonlyArray<string> => {
  const parts = [...hymn.stanzas, ...(hymn.refrain === undefined ? [] : [hymn.refrain.part])];
  return parts.flatMap((part) =>
    part._tag === 'Plain'
      ? []
      : part.lines.flatMap((line) => {
          const words: string[][] = [];
          let previous = -1;
          for (const s of line) {
            const clean = s.text.toLowerCase().replace(/[^a-z']/g, '');
            const last = words.at(-1);
            if (s.word === previous && last !== undefined) last.push(clean);
            else words.push([clean]);
            previous = s.word;
          }
          return words
            .filter((w) => {
              const stem = w.slice(0, -1);
              return (
                w.length >= 2 &&
                w.at(-1) === 'ed' &&
                !/[td]$/.test(stem.at(-1) ?? '') &&
                !SUNG_ED.test(stem.join(''))
              );
            })
            .map((w) => w.join('-'));
        }),
  );
};

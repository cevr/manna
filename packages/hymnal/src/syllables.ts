/**
 * A hymn's words as a singer sings them: how many syllables each word may
 * take, and the word cut into that many pieces to print under the notes.
 *
 * Counts come from the CMU pronouncing dictionary, with the contractions a
 * singer makes (fire, our and power in one syllable, glo-rious in two), the
 * hymnal's elisions (o'er, heav'n, vict'ry), its archaic endings (-eth,
 * -est, didst) and compounds built from known words. A word none of these
 * reach is counted by rule.
 */

import { dictionary } from 'cmu-pronouncing-dictionary';
import { syllable } from 'syllable';

const DICTIONARY: Readonly<Record<string, string>> = dictionary;

/** Archaic forms the dictionary lacks, each one syllable. */
const ARCHAIC = new Set([
  'canst',
  'couldst',
  'didst',
  'dost',
  'doth',
  'hadst',
  'nought',
  'shouldst',
  'wast',
  'wert',
  'wouldst',
]);

/**
 * Words a hymnal sings with "-ed" as its own syllable though they are spoken
 * in one (bless-ed, be-lov-ed, learn-ed). Any other "-ed" is sung apart only
 * where the text marks it, as "lovèd".
 */
const SUNG_ED = new Set(['blessed', 'beloved', 'learned']);

/**
 * Sung forms the hymnal prints with one vowel fewer than the dictionary
 * gives, taken, as a dropped vowel (`SYNCOPES`) is, only where the phrase
 * rule opens the line. An entry needs a page that prints it: abraham is
 * A-braham in two on engraving 011 (stanzas 1 and 2, and A-braham's in 3);
 * heaven is one note on 565 (stanza 3, "Thee in heaven") and 199; given is
 * one dotted half on 199 (stanza 4, "is given"); hasten is has-teneth in two
 * on 598 (stanza 4).
 */
export const SUNG_FEWER: ReadonlySet<string> = new Set(['abraham', 'heaven', 'given', 'hasten']);

/** The endings a stem takes, and the syllables each adds to it. */
const ENDINGS: ReadonlyArray<readonly [RegExp, (stem: string) => number]> = [
  [/eth$/, () => 1],
  [/est$/, () => 1],
  [/'s$/, (stem) => (/(s|z|x|ch|sh)$/.test(stem) ? 1 : 0)],
  [/s$/, () => 0],
  [/ed$/, (stem) => (/[td]$/.test(stem) ? 1 : 0)],
  [/ness$/, () => 1],
  [/less$/, () => 1],
  [/ful$/, () => 1],
  [/ly$/, () => 1],
  [/(?<=c)y$/, () => 1],
  [/er$/, () => 1],
  [/ing$/, () => 1],
  [/some$/, () => 1],
  [/st$/, () => 0],
];

const vowelsIn = (phonemes: string) => (phonemes.match(/\d/g) ?? []).length;

/**
 * Vowels a singer may run together: a diphthong before an unstressed R
 * (fire, our, power) and an unstressed I before a schwa (glorious,
 * obedience). Each is one count fewer the aligner may choose.
 */
const MERGES = /(?:AY|AW|OW)\d (?:[A-Z]+ )?ER0|(?:IY|IH)\d (?:AH|ER)0/g;

/**
 * Vowels a singer may drop (syncope): an unstressed R or schwa after a
 * stressed vowel and its consonants, before another unstressed vowel
 * (ev'ry, vict'ry, conqu'ring, wand'rers, rev'rence, Cal-vary) or before
 * -nly (heav'nly). An unstressed first syllable keeps its vowel (for-ev-er),
 * and so does one before a stress (ad-o-ra-tion, re-sur-rec-tion,
 * glo-ri-fy). Each is
 * one count fewer the aligner may choose, never one it must: the tune
 * decides whether a page sings ev-ery in two or in three.
 */
const SYNCOPES = /(?<=[12](?: [A-Z]+)+ )(?:(?:ER|AH)0 (?=[A-Z]{2}0)|AH0 (?=N L ))/g;

/** The counts the dictionary gives a word: its own first, then fewer as sung or as its variants say. */
const known = (word: string, syncope = true): readonly number[] | undefined => {
  const phonemes = DICTIONARY[word];
  if (phonemes === undefined) return undefined;
  const own = vowelsIn(phonemes);
  const counts = [own];
  for (let i = 2; i <= 4; i++) {
    const variant = DICTIONARY[`${word}(${i})`];
    if (variant !== undefined && vowelsIn(variant) < own) counts.push(vowelsIn(variant));
  }
  const fewer =
    (phonemes.match(MERGES)?.length ?? 0) +
    (syncope ? (phonemes.match(SYNCOPES)?.length ?? 0) + Number(SUNG_FEWER.has(word)) : 0);
  for (let k = 1; k <= fewer; k++) counts.push(own - k);
  return [...new Set(counts)];
};

const nuclei = (word: string) => word.replace(/e$/, '').match(/[aeiouy]+/g)?.length ?? 1;

const stemmed = (word: string, syncope = true): readonly number[] | undefined => {
  for (const [ending, adds] of ENDINGS) {
    if (!ending.test(word)) continue;
    const stem = word.replace(ending, '');
    const stems = [stem, `${stem}e`, stem.replace(/(.)\1$/, '$1'), stem.replace(/i$/, 'y')];
    for (const candidate of stems.filter((s) => s.length >= 2)) {
      const counts = known(candidate, syncope);
      if (counts !== undefined) return counts.map((n) => n + adds(candidate));
    }
  }
  for (let cut = 3; cut <= word.length - 3; cut++) {
    const [head, tail] = [known(word.slice(0, cut), syncope), known(word.slice(cut), syncope)];
    if (head?.[0] !== undefined && tail?.[0] !== undefined) return [head[0] + tail[0]];
  }
  return undefined;
};

/** The words a hyphen joins in a token (Self-fed, harvest-time), each kept with its hyphen and counted on its own; one part for any other token. */
const compoundParts = (token: string): readonly string[] =>
  token
    .split(/(?<=[a-zèé'’])-(?=[a-zèé'’])/i)
    .map((part, i, all) => (i < all.length - 1 ? `${part}-` : part));

/** Every total of one count from each part, the total of each part's likeliest first. */
const sums = (parts: ReadonlyArray<readonly number[]>): readonly number[] => [
  ...new Set(
    parts.reduce<number[]>(
      (totals, counts) => totals.flatMap((total) => counts.map((count) => total + count)),
      [0],
    ),
  ),
];

/** One count for each part, each part's likeliest first, that together make `total`; undefined when none does. */
const shares = (
  parts: ReadonlyArray<readonly number[]>,
  total: number,
): readonly number[] | undefined => {
  const [head, ...rest] = parts;
  if (head === undefined) return total === 0 ? [] : undefined;
  for (const count of head) {
    const tail = shares(rest, total - count);
    if (tail !== undefined) return [count, ...tail];
  }
  return undefined;
};

/** A word as the dictionary keys it: lower case, letters and inner apostrophes. */
const normal = (word: string): string =>
  word
    .toLowerCase()
    .replace(/[èé]/g, 'e')
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z']/g, '')
    .replace(/^'+|'+$/g, '');

/** The counts of a word the text elides (heav'n, ope'd, Calvary's), `word` normalized and holding an apostrophe the dictionary lacks. */
const elidedCounts = (word: string, syncope: boolean): readonly number[] => {
  const joined = word.replace(/([aeiou])'e([rn])/g, '$1$2').replace(/'s$/, '');
  if (joined.endsWith("'d")) return [Math.min(...countsOf(joined.slice(0, -2), syncope))];
  if (joined.includes("'")) return [nuclei(joined.replace(/'/g, ''))];
  const own = known(joined, syncope) ?? stemmed(joined, syncope);
  if (own === undefined) return [nuclei(joined)];
  if (word.indexOf("'") !== word.length - 2 || !word.endsWith("'s")) return [Math.min(...own)];
  const fewest = Math.min(...(known(joined, false) ?? stemmed(joined, false) ?? own));
  return [fewest, ...own.filter((count) => count < fewest)];
};

const countsOf = (token: string, syncope: boolean): readonly number[] => {
  const parts = compoundParts(token);
  if (parts.length > 1) return sums(parts.map((part) => countsOf(part, syncope)));
  const word = normal(token);
  if (word === '') return [];
  if (word.includes("'") && DICTIONARY[word] === undefined) return elidedCounts(word, syncope);
  const own = known(word, syncope) ??
    known(word.replace(/our$/, 'or'), syncope) ??
    (ARCHAIC.has(word) ? [1] : undefined) ??
    stemmed(word, syncope) ?? [syllable(word)];
  const sungEd =
    /[èé]d$/i.test(token.replace(/[^a-zèé]+$/i, '')) ||
    (SUNG_ED.has(word) && / [DT]$/.test(DICTIONARY[word] ?? ''));
  const first = own[0];
  return sungEd && first !== undefined ? [...new Set([...own, first + 1])] : own;
};

/**
 * The syllables a word may be sung in, the likeliest first; an empty list
 * for a token with no letters. A word the text elides (heav'n, o'er) is
 * sung in its fewest, and an elided -ed (ope'd) adds none; a possessive in
 * its stem's fewest spoken count (vic-tory's), or one fewer by syncope
 * (Calvary's in three or two); a hyphened word (Self-fed) its parts' counts
 * summed.
 */
export const counts = (token: string): readonly number[] => countsOf(token, true);

/**
 * The syllables a word may be sung in with no vowel dropped by syncope
 * (`SYNCOPES`): the aligner asks more of the tune before it drops one than
 * before it runs two vowels together.
 */
export const withoutSyncope = (token: string): readonly number[] => countsOf(token, false);

/**
 * Whether a word's "-ed", spoken in one with its stem and unmarked by the
 * text, may still fall on a note of its own: the tune gives saved two notes
 * where an older hymnal printed "sav-ed". The word then holds that note.
 */
export const heldEnding = (token: string): boolean => {
  const word = normal(token);
  return (
    /[^aeiouytd]ed$/.test(word) &&
    / [DT]$/.test(DICTIONARY[word] ?? '') &&
    !/(?:IH|AH)0 [DT]$/.test(DICTIONARY[word] ?? '') &&
    !counts(token).includes((counts(token)[0] ?? 0) + 1)
  );
};

const sungOf = (token: string, own: readonly number[]): readonly number[] =>
  heldEnding(token) && own.length > 0 ? [...own, Math.max(...own) + 1] : own;

/**
 * The notes a word may be sung on, the likeliest first: its syllables
 * (`counts`), and one note more when it may hold an unmarked "-ed" on a
 * note of its own (`heldEnding`). The aligner lays a word on these.
 */
export const sungCounts = (token: string): readonly number[] => sungOf(token, counts(token));

/**
 * The notes a word may be sung on with no vowel dropped by syncope: the
 * census holds a line to its metre by these, since a dropped vowel is the
 * tune's to ask for, and counting it would let a word moved over a line
 * break pass the metre (My faith looks up to / Thee, Thou Lamb of Calvary).
 */
export const sungWithoutSyncope = (token: string): readonly number[] =>
  sungOf(token, withoutSyncope(token));

/** Words of one syllable spoken without stress: articles, prepositions, conjunctions, possessives. */
const WEAK = new Set([
  'a',
  'an',
  'the',
  'of',
  'to',
  'in',
  'on',
  'at',
  'by',
  'for',
  'with',
  'from',
  'as',
  'and',
  'but',
  'or',
  'nor',
  'my',
  'thy',
  'his',
  'her',
  'its',
  'our',
  'your',
  'their',
]);

/** Endings that add an unstressed syllable to a stem (reign-eth, glo-ri-fied). */
const WEAK_ENDINGS = /(?:eth|est|ing|ness|less|ful|ly|er|ed)$/;

/** Each syllable's stress as the dictionary marks it, when one of its entries has `count` vowels. */
const marked = (word: string, count: number): readonly boolean[] | undefined => {
  for (const key of [word, `${word}(2)`, `${word}(3)`, `${word}(4)`]) {
    const digits = DICTIONARY[key]?.match(/\d/g);
    if (digits?.length === count) return digits.map((digit) => digit !== '0');
  }
  return undefined;
};

/**
 * Which of a token's syllables are stressed, sung in `count` syllables: from
 * the dictionary, or a stem's and an unstressed ending's; undefined when
 * neither knows the word in that many.
 */
export const stresses = (token: string, count: number): readonly boolean[] | undefined => {
  const word = normal(token);
  if (word === '' || count < 1) return undefined;
  if (count === 1) return [!WEAK.has(word)];
  const own = marked(word, count);
  if (own !== undefined || !WEAK_ENDINGS.test(word)) return own;
  const stem = word.replace(WEAK_ENDINGS, '');
  const stems = [stem, `${stem}e`, stem.replace(/(.)\1$/, '$1'), stem.replace(/i$/, 'y')];
  const found = stems.map((candidate) => marked(candidate, count - 1)).find((s) => s !== undefined);
  return found === undefined ? undefined : [...found, false];
};

/**
 * Consonant pairs and triples that open a syllable together, as "bl" in
 * "bless". An s before a stop stays behind inside a word (sus-tain, mas-ter,
 * dis-tress), as hymnals print it.
 */
const ONSETS = new Set([
  'bl',
  'br',
  'ch',
  'cl',
  'cr',
  'dr',
  'dw',
  'fl',
  'fr',
  'gl',
  'gr',
  'kn',
  'ph',
  'pl',
  'pr',
  'qu',
  'sh',
  'sl',
  'sm',
  'sn',
  'sw',
  'th',
  'tr',
  'tw',
  'wh',
  'wr',
  'chr',
  'shr',
  'thr',
]);

/** Vowel pairs that may be two syllables (cre-a-tion, glo-ri-ous, al-le-lu-ia). */
const HIATUS = new Set(['ia', 'io', 'iu', 'ea', 'eo', 'ua', 'uo', 'ue', 'ui', 'ie', 'oe', 'ai']);

/**
 * Endings printed as their own syllable when what is left is a word
 * (reign-eth, sing-ing), never after a doubled consonant no word ends in
 * (rug-ged, not rugg-ed).
 */
const SYLLABIC = [
  'ing',
  'eth',
  'est',
  'ness',
  'less',
  'ful',
  'ment',
  'ly',
  'er',
  'ed',
  'en',
  'some',
];

/** Words of a stem and "-en" printed apart (gold-en); any other "-en" (bur-den, bro-ken) divides by its vowels. */
const STEMMED_EN = new Set([
  'golden',
  'wooden',
  'earthen',
  'olden',
  'leaden',
  'silken',
  'oaken',
  'ashen',
]);

/**
 * Words whose ending is part of the word: the dictionary knows the stem only
 * as a name (Harv, Temp), so the word divides by its vowels (har-vest).
 */
const ROOTED = new Set(['harvest', 'tempest']);

/** Endings that add no syllable: they stay on the stem's last piece (crea-tures). */
const SILENT = ["'s", 's', 'ed', 'st'];

/**
 * Vowels that close their syllable over one consonant when stressed (ev-er,
 * moth-er, hon-or: a short o is AA spelled o), and R-coloured ones (for-ev-er).
 * An R-coloured o closes only the word's first syllable: inside a word it
 * stays open (ad-o-ra-tion, vic-to-ry).
 */
const closes = (vowel: string | undefined, spelled: string, first: boolean) =>
  vowel !== undefined &&
  (/^(?:AE|EH|IH|AH|UH)[12]$/.test(vowel) ||
    (/^ER\d$/.test(vowel) && spelled !== 'a' && (spelled !== 'o' || first)) ||
    (/^AA[12]$/.test(vowel) && spelled === 'o'));

interface Nucleus {
  readonly start: number;
  readonly end: number;
}

const isKnown = (stem: string) =>
  DICTIONARY[stem] !== undefined || DICTIONARY[`${stem}e`] !== undefined;

const unstressed = (phonemes: string | undefined) => phonemes?.replace(/\d/g, '');

/** Every way the dictionary sounds a word, stress marks dropped. */
const sounds = (word: string): readonly string[] =>
  ['', '(2)', '(3)', '(4)'].flatMap((n) => {
    const phonemes = unstressed(DICTIONARY[`${word}${n}`]);
    return phonemes === undefined ? [] : [phonemes];
  });

/**
 * Whether a word is its stem and an ending: an unknown word (reigneth) on a
 * known stem, or a known one that sounds as its stem does (redeem-er, but
 * not fath-er). An e-stem ending in a consonant and l (troubl-ed, trembl-ing)
 * is none, as hymnals print them: trou-bled, not troubl-ed.
 */
const isEnding = (word: string, stem: string): boolean => {
  if (!isKnown(stem)) return false;
  if (DICTIONARY[stem] === undefined && /[^aeiou]l$/.test(stem)) return false;
  const own = unstressed(DICTIONARY[word]);
  if (own === undefined) return true;
  const base = unstressed(DICTIONARY[stem] ?? DICTIONARY[`${stem}e`]);
  return base !== undefined && own.startsWith(`${base} `);
};

/**
 * Whether a word sounds as its stem and an ending in any of the ways the
 * dictionary sounds them: `stem` on the stem as spelled (lead-er, wound-ed),
 * `e` on the stem with its silent e (hid-ing from hide). An e-stem ending in
 * a consonant and l (sparkl-ing) or a soft g or c before -er (stran-ger) is
 * none, as hymnals print them.
 */
const soundsEnding = (word: string, stem: string, ending: string): 'stem' | 'e' | undefined => {
  if (sounds(word).length === 0) return undefined;
  const begins = (base: string) => sounds(word).some((own) => own.startsWith(`${base} `));
  if (sounds(stem).some(begins)) return 'stem';
  const soft = ending === 'er' && /[gc]$/.test(stem);
  if (soft || /[^aeiou]l$/.test(stem)) return undefined;
  return sounds(`${stem}e`).some(begins) ? 'e' : undefined;
};

const vowelGroups = (letters: string): Nucleus[] => {
  const groups: Nucleus[] = [];
  for (const match of letters.matchAll(/[aeiouy]+(?:gh)?/g)) {
    const consonantY = match.index === 0 && /^y[aeiou]/.test(match[0]);
    groups.push({ start: match.index + (consonantY ? 1 : 0), end: match.index + match[0].length });
  }
  const last = groups.at(-1);
  const silentE =
    last !== undefined &&
    groups.length > 1 &&
    last.start === letters.length - 1 &&
    letters.endsWith('e') &&
    !/[^aeiouy]le$/.test(letters);
  return silentE ? groups.slice(0, -1) : groups;
};

/**
 * Splits vowel groups at hiatus pairs, leftmost first, until there are
 * `count` nuclei. Where the hiatus pairs give too few, a second pass opens
 * the pairs a count of more syllables can only mean sounded apart, as the
 * page prints them: ia or ie after t, c, s or x (sci-ence, Mes-si-ah; such
 * an i is palatal in pre-cious, which the count keeps whole), a y between
 * vowels (taking the next vowel after e or i, be-yond; staying with the
 * vowel before after a, o or u, roy-al, joy-ous), a y before i (ly-ing), and
 * ae or ei (Is-ra-el, De-i-ty). Without it the word prints in fewer pieces
 * than it is counted, and the line loses a syllable to its neighbours.
 */
const splitGroups = (letters: string, groups: readonly Nucleus[], count: number): Nucleus[] => {
  const out = [...groups];
  const pass = (cutAt: (pair: string, cut: number) => number | undefined) => {
    for (let i = 0; i < out.length && out.length < count; i++) {
      const group = out[i];
      if (group === undefined) continue;
      for (let cut = group.start + 1; cut < group.end; cut++) {
        const at = cutAt(letters.slice(cut - 1, cut + 1), cut);
        if (at === undefined || at <= group.start || at >= group.end) continue;
        out.splice(i, 1, { start: group.start, end: at }, { start: at, end: group.end });
        break;
      }
    }
  };
  const palatal = (pair: string, cut: number) =>
    /^i/.test(pair) && /[tcsx]/.test(letters[cut - 2] ?? '');
  pass((pair, cut) => (HIATUS.has(pair) && !palatal(pair, cut) ? cut : undefined));
  pass((pair, cut) => {
    if (pair === 'ia' || pair === 'ie' || pair === 'ae' || pair === 'ei') return cut;
    if (pair[1] === 'y' && /[aeiou]/.test(letters[cut + 1] ?? ''))
      return /[ei]/.test(pair[0] ?? '') ? cut : cut + 1;
    if (pair[1] === 'i' && pair[0] === 'y') return cut;
    return undefined;
  });
  return out;
};

/** Joins the two nuclei with the fewest letters between them until there are `count`. */
const joinGroups = (groups: readonly Nucleus[], count: number): Nucleus[] => {
  const out = [...groups];
  const gap = (i: number) => (out[i + 1]?.start ?? 0) - (out[i]?.end ?? 0);
  while (out.length > count && out.length > 1) {
    let best = 0;
    for (let i = 1; i < out.length - 1; i++) if (gap(i) <= gap(best)) best = i;
    const [a, b] = [out[best], out[best + 1]];
    if (a === undefined || b === undefined) break;
    out.splice(best, 2, { start: a.start, end: b.end });
  }
  return out;
};

/**
 * Where a hymnal divides the consonants between two nuclei against the
 * general rule: a p and h sounded apart (shep-herd), a consonant before a
 * palatal i (pre-cious, na-tion), a v before -ior (Sav-ior), and a consonant
 * with the l of a final -le (lit-tle, can-dle, but sick-le).
 */
const printedCut = (
  letters: string,
  left: Nucleus,
  right: Nucleus,
  phonemes: string | undefined,
): number | undefined => {
  const between = letters.slice(left.end, right.start);
  const next = letters.slice(right.start, right.end);
  if (between === 'ph' && phonemes !== undefined && !/(?:^| )F(?: |$)/.test(phonemes)) {
    return left.end + 1;
  }
  if (/^[cgst]$/.test(between) && /^i[aeou]/.test(next)) return left.end;
  if (between === 'v' && /^iou?$/.test(next) && letters[right.end] === 'r') return right.start;
  const finalLe = right.start === letters.length - 1 && letters.endsWith('le');
  if (finalLe && between.length >= 2 && between.endsWith('l') && !between.endsWith('ckl')) {
    return right.start - 2;
  }
  return undefined;
};

/**
 * Where the consonants between two nuclei divide: one consonant opens the
 * next syllable unless the vowel before is short and stressed; more divide
 * before an onset they can begin together, else before the last.
 */
const boundary = (
  letters: string,
  left: Nucleus,
  right: Nucleus,
  vowel: string | undefined,
  first: boolean,
  phonemes: string | undefined,
) => {
  const between = letters.slice(left.end, right.start);
  if (between.length === 0) return right.start;
  const printed = printedCut(letters, left, right, phonemes);
  if (printed !== undefined) return printed;
  if (between.length === 1 || /^[tscp]h$/.test(between)) {
    const closed = letters.slice(left.end - 2, left.end) === 'gh' || between === 'x';
    const spelled = letters.slice(left.start, left.end);
    return closed || closes(vowel, spelled, first) ? left.end + between.length : left.end;
  }
  if (between === 'ck') return right.start;
  for (const size of [3, 2]) {
    if (between.length >= size && ONSETS.has(between.slice(-size))) return right.start - size;
  }
  return right.start - 1;
};

/** Cuts a word into at most `count` pieces by its vowels, its apostrophes kept with the letters before them. */
const byVowels = (word: string, count: number): string[] => {
  const kept = [...word].flatMap((c, i) => (c === "'" ? [] : [i]));
  const letters = kept
    .map((i) => word[i] ?? '')
    .join('')
    .toLowerCase();
  let groups = vowelGroups(letters);
  if (groups.length < count) groups = splitGroups(letters, groups, count);
  if (groups.length > count) groups = joinGroups(groups, count);
  const entries = [letters, `${letters}e`].flatMap((w) =>
    ['', '(2)', '(3)', '(4)'].map((n) => DICTIONARY[`${w}${n}`]),
  );
  const spoken = entries.find((phonemes) => phonemes !== undefined);
  const aligned = entries
    .map((phonemes) => phonemes?.split(' ').filter((p) => /\d$/.test(p)))
    .find((vowels) => vowels?.length === groups.length);
  const cuts: number[] = [];
  for (let i = 1; i < groups.length; i++) {
    const [left, right] = [groups[i - 1], groups[i]];
    if (left !== undefined && right !== undefined) {
      cuts.push(boundary(letters, left, right, aligned?.[i - 1], i === 1, spoken));
    }
  }
  const at = (cut: number) => kept[cut] ?? word.length;
  return [0, ...cuts]
    .map((from, i) =>
      word.slice(i === 0 ? 0 : at(from), i < cuts.length ? at(cuts[i] ?? 0) : word.length),
    )
    .filter((p) => p !== '');
};

/**
 * Whether a cut by a word's parts has as many pieces as its vowels give: such
 * a cut moves where the word divides but never adds a piece, as a piece added
 * would move the words that follow onto other notes.
 */
const keepsPieces = (word: string, count: number, pieces: readonly string[]) =>
  pieces.length === byVowels(word, count).length;

/** A word cut as its stem and an ending: the ending its own piece, or kept on the stem's last. */
const byEnding = (word: string, count: number): string[] | undefined => {
  const lower = word.toLowerCase();
  if (/[^aeiouy]{2}es$/.test(lower)) {
    const stem = lower.slice(0, -1);
    if (isKnown(stem) && counts(stem).includes(count - 1)) {
      return [...cut(word.slice(0, -2), count - 1), word.slice(-2)];
    }
  }
  for (const ending of SILENT) {
    const stem = lower.slice(0, -ending.length);
    if (
      lower.endsWith(ending) &&
      stem.length >= 3 &&
      isEnding(lower, stem) &&
      counts(stem).includes(count)
    ) {
      const pieces = cut(word.slice(0, -ending.length), count);
      return [...pieces.slice(0, -1), `${pieces.at(-1) ?? ''}${word.slice(-ending.length)}`];
    }
  }
  for (const ending of SYLLABIC) {
    const pieces = bySyllabic(word, count, ending);
    if (pieces !== undefined) return pieces;
  }
  return undefined;
};

/**
 * A stem's pieces with its ending: the ending a piece of its own (reign-eth),
 * or, where the stem is sung a vowel short before an ending that opens on a
 * vowel, kept on the stem's spoken last piece, as the page prints has-teneth;
 * before ly the stem stays whole (heaven-ly).
 */
const withEnding = (head: string, tail: string, stem: string, count: number): string[] => {
  const spoken = withoutSyncope(stem);
  if (
    /^[aeiouy]/.test(tail.toLowerCase()) &&
    !spoken.includes(count - 1) &&
    spoken.includes(count)
  ) {
    const pieces = cut(head, count);
    return [...pieces.slice(0, -1), `${pieces.at(-1) ?? ''}${tail}`];
  }
  return [...cut(head, count - 1), tail];
};

/**
 * A word cut as its stem and `ending`, an ending printed as a syllable of its
 * own (reign-eth) or kept on a stem sung short (`withEnding`).
 */
const bySyllabic = (word: string, count: number, ending: string): string[] | undefined => {
  const lower = word.toLowerCase();
  const stem = lower.slice(0, -ending.length);
  const cluster =
    ending === 'er' && (stem.length < 4 || (/[^aeiouy]{2}$/.test(stem) && !stem.endsWith('ng')));
  const doubled = stem.length >= 4 && /([^lsfz])\1$/.test(stem);
  if (
    !lower.endsWith(ending) ||
    stem.length < 2 ||
    cluster ||
    doubled ||
    ROOTED.has(lower) ||
    !counts(stem).includes(count - 1)
  ) {
    return undefined;
  }
  const head = word.slice(0, -ending.length);
  const tail = word.slice(-ending.length);
  if (ending !== 'en' && isEnding(lower, stem)) return withEnding(head, tail, stem, count);
  if (ending === 'en' && !STEMMED_EN.has(lower)) return undefined;
  const sounded = soundsEnding(lower, stem, ending);
  if (sounded === undefined) return undefined;
  const stemmed =
    sounded === 'e'
      ? cut(`${head}e`, count - 1).map((piece, i, all) =>
          i === all.length - 1 ? piece.slice(0, -1) : piece,
        )
      : cut(head, count - 1);
  const pieces = [...stemmed, tail];
  return keepsPieces(word, count, pieces) ? pieces : undefined;
};

/** A word the dictionary does not know, cut as two words it does (for-ev-er-more). */
const byCompound = (word: string, count: number): string[] | undefined => {
  const lower = word.toLowerCase();
  if (DICTIONARY[lower] !== undefined) return undefined;
  for (let at = 3; at <= lower.length - 3; at++) {
    const [head, tail] = [known(lower.slice(0, at))?.[0], known(lower.slice(at))?.[0]];
    if (head !== undefined && tail !== undefined && head + tail === count) {
      return [...cut(word.slice(0, at), head), ...cut(word.slice(at), tail)];
    }
  }
  return undefined;
};

/** Words that open on a Latin prefix (ad-dress, im-plore, re-fuse, trans-port): their parts are no English words. */
const PREFIXED = /^(?:ad|com|con|de|dis|ex|im|in|pre|pro|re|sub|trans)/;

/**
 * A word the dictionary sounds as two words it knows, one after the other,
 * the second stressed, cut between them (foot-steps, up-on, with-in,
 * fore-taste) when each cuts into its own share of the pieces. An ending
 * (wat-er) is `byEnding`'s to cut, not a word, and an unstressed second
 * part (pad-re) is no word of its own.
 */
const bySound = (word: string, count: number): string[] | undefined => {
  const lower = word.toLowerCase();
  const owns = ['', '(2)', '(3)', '(4)'].flatMap((n) => DICTIONARY[`${lower}${n}`] ?? []);
  const vowels = (phonemes: string) => phonemes.split(' ').filter((p) => /^[AEIOU]/.test(p));
  if (PREFIXED.test(lower)) return undefined;
  for (let at = 2; at <= lower.length - 2; at++) {
    const [head, tail] = [lower.slice(0, at), lower.slice(at)];
    if (SYLLABIC.includes(tail)) continue;
    for (const a of sounds(head)) {
      for (const b of sounds(tail)) {
        const [first, second] = [vowels(a).length, vowels(b).length];
        const own = owns.find((phonemes) => unstressed(phonemes) === `${a} ${b}`);
        const stressed = own !== undefined && !vowels(own)[first]?.endsWith('0');
        if (first + second !== count || first === 0 || second === 0 || !stressed) continue;
        const pieces = [...cut(word.slice(0, at), first), ...cut(word.slice(at), second)];
        if (keepsPieces(word, count, pieces)) return pieces;
      }
    }
  }
  return undefined;
};

/** Cuts a word of letters and apostrophes into at most `count` pieces. */
const cut = (word: string, count: number): string[] => {
  if (count <= 1) return [word];
  const elided = word.toLowerCase().search(/e'(?:er|en)$/);
  if (elided > 0) return [...cut(word.slice(0, elided), count - 1), word.slice(elided)];
  if (word.includes("'")) return byVowels(word, count);
  if (/[èé]d$/i.test(word)) return [...cut(word.slice(0, -2), count - 1), word.slice(-2)];
  return (
    byEnding(word, count) ??
    bySound(word, count) ??
    byCompound(word, count) ??
    byVowels(word, count)
  );
};

/**
 * Cuts a token into at most `count` pieces to print under its notes,
 * punctuation kept on the first and last: "glorious" in three is glo-ri-ous.
 * A word cut into fewer pieces than it has notes holds its last piece over
 * the rest (fire on two notes).
 */
export const split = (token: string, count: number): readonly string[] => {
  const parts = compoundParts(token);
  if (parts.length > 1 && count > 1) {
    const options = parts.map((part) => counts(part));
    const each = shares(options, count) ?? options.map((own) => Math.max(1, ...own));
    const pieces = parts.flatMap((part, i) => split(part, each[i] ?? 1));
    return pieces.length <= count
      ? pieces
      : [...pieces.slice(0, count - 1), pieces.slice(count - 1).join('')];
  }
  const match = /^([^a-zèé']*)([a-zèé'’]*[a-zèé]*[a-z])([^a-z]*)$/i.exec(token);
  if (match === null || count <= 1) return [token];
  const [, lead = '', word = '', trail = ''] = match;
  const pieces = cut(word.replace(/’/g, "'"), count);
  return pieces.map(
    (piece, i) => `${i === 0 ? lead : ''}${piece}${i === pieces.length - 1 ? trail : ''}`,
  );
};

/**
 * Whether the words end on a sung "Amen", whole ("Amen.") or broken for
 * singing ("A-men.", "A - men.", "Ah-men."). Its syllables are parted by
 * dashes or spaces alone, and "Ah" is joined by a dash, so "Ah, men" is two
 * words.
 */
export const endsOnAmen = (lines: ReadonlyArray<string>): boolean =>
  /(?<!\p{L})(?:a[\s\p{Pd}]*|ah(?:\s*\p{Pd}+\s*)?)men\P{L}*$/iu.test(lines.join(' '));

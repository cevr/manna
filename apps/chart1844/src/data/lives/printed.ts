/**
 * What the tables print beside the sentences of `line/grounds.json`: the notes, the labels and the printer's own words.
 *
 * A note is held as a sentence is, part by part, to what it rests on, under one digest. A name or a label says who or what
 * a row is and rests on nothing, so each kind is held whole. A digest says that the text was read as it stands; whether it
 * is true is what a review of `readings.md` asks, and no law here answers it.
 */
import { Option, Schema } from 'effect';

import { events } from '../events/index.ts';
import { landmarks } from '../landmarks/index.ts';
import { present, unless } from './check.ts';
import { birth } from './line/birth.ts';
import { genealogies } from './line/genealogies.ts';
import { counting, israel, synchronisms } from './line/israel.ts';
import { nthYear } from './line/counting.ts';
import { namesOf } from './line/persons.ts';
import type { Reign } from './line/schema.ts';
import { reigns, rowsApart } from './line/reigns.ts';
import { DENIED_IN, leavesOut, isWholeClause, type Grounded } from './line/grounds.ts';
import { undated } from './line/undated.ts';
import * as lists from './line/words.ts';
import { numbersIn } from './figures.ts';
import { once } from './line/namesakes.ts';
import { lives } from './lives.ts';
import { cuts, speakers } from './quoted.ts';
import type { Printer } from './printers.ts';
import type { PrintedRecord } from './records.ts';
import type { AxisYear, Reading, Reference } from './schema.ts';
import { steps } from './table.ts';

/**
 * What a part of a note rests on: a `verse`, whole clauses of it; a `quote` of a pioneer or a chronologer, word for word
 * at its reference; a sum on the `axis`, as "reign-asa.from - 1", and what it comes to; an `nth` year of a reign, as
 * "row-manasseh in 677 BC", and which year of it that is by the tables' rule of counting; the `age` of a
 * life in a year, as "noah in shem.born"; a `count` the part prints, as a sum
 * and what it comes to; a reference history `outside` the
 * committed sources, by its title; or our `own` word for a silence, a comparison or a count, said why.
 */
const Rest = Schema.Struct({
  on: Schema.String,
  ref: Schema.String,
  words: Schema.String,
});
export type Rest = typeof Rest.Type;

/**
 * One printed note: the records it is printed with, what is printed beside it, its parts in order, each with what it rests
 * on, and the digest of them all as they stood when they were last read against each other.
 */
export const ReadNote = Schema.Struct({
  kind: Schema.String,
  of: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  beside: Schema.String,
  says: Schema.String,
  parts: Schema.Array(
    Schema.Struct({
      says: Schema.String,
      rests: Schema.Array(Rest).check(Schema.isMinLength(1)),
    }),
  ),
  digest: Schema.String,
});
export type ReadNote = typeof ReadNote.Type;

/**
 * The file printed.json: the digest of each thing that is read whole (each kind of label, the word lists, each printer), of
 * each record with all its fields, and the notes.
 */
export const ReadFile = Schema.Struct({
  whole: Schema.Record(Schema.String, Schema.String),
  records: Schema.Record(Schema.String, Schema.String),
  notes: Schema.Array(ReadNote),
});
export type ReadFile = typeof ReadFile.Type;
export const PrintedFile = Schema.fromJsonString(ReadFile);

/** A note as the tables print it. */
export type Printed = {
  readonly kind: string;
  readonly of: string;
  readonly beside: string;
  readonly says: string;
  readonly references: ReadonlyArray<string>;
};
const ruling: ReadonlyArray<Reign> = [...reigns, ...israel];
const titles = (references: ReadonlyArray<Reference> = []) => references.map((each) => each.title);
const readingNotes = (
  kind: string,
  id: string,
  readings: ReadonlyArray<Reading> = [],
): ReadonlyArray<Printed> =>
  readings.map((reading, index) => ({
    kind: `${kind} reading`,
    of: `${id} ${index}`,
    beside: `${reading.figure}: ${reading.axis} on the axis, ${reading.reads} by ${reading.by}`,
    says: reading.note,
    references: [],
  }));
const referenceNotes = (
  kind: string,
  id: string,
  references: ReadonlyArray<Reference> = [],
): ReadonlyArray<Printed> =>
  references.map((reference, index) => ({
    kind: `${kind} reference`,
    of: `${id} ${index}`,
    beside: `${reference.title} (${reference.source}, read ${reference.read})`,
    says: reference.note,
    references: [reference.title],
  }));
const note = (
  kind: string,
  of: string,
  beside: string,
  says: Option.Option<string>,
  references: ReadonlyArray<Reference> = [],
): ReadonlyArray<Printed> =>
  Option.toArray(says).map((said) => ({
    kind,
    of,
    beside,
    says: said,
    references: titles(references),
  }));
const yearOf = (at: AxisYear) =>
  [`A.M. ${at.am}`, ...Option.toArray(present(at.year)), ...Option.toArray(present(at.era))].join(
    ' ',
  );

/** Every note the tables print, less the sentences grounds.json holds. */
export const printedNotes: ReadonlyArray<Printed> = [
  ...lives.flatMap((life) => [
    ...note('life unplaced', life.id, '', present(life.unplaced)),
    ...readingNotes('life', life.id, life.readings),
  ]),
  ...steps.flatMap((step) => readingNotes('row', step.id, step.readings)),
  ...events.flatMap((event) => [
    ...note(
      'event what',
      event.id,
      `${event.name}, ${yearOf(event.at)}, by ${event.by}`,
      Option.some(event.what),
    ),
    ...note('event reckoned', event.id, '', present(event.reckoned?.why)),
    ...readingNotes('event', event.id, event.readings),
    ...referenceNotes('event', event.id, event.references),
  ]),
  ...landmarks.flatMap((landmark) => [
    ...note(
      'landmark what',
      landmark.id,
      [
        landmark.name,
        `${landmark.at.year} ${landmark.at.era} ${landmark.at.date ?? ''}`.trim(),
        landmark.kind,
        ...landmark.pillars.map((pillar) => `${pillar.role} of ${pillar.period}`),
        ...landmark.fulfils,
      ].join(', '),
      Option.some(landmark.what),
      landmark.references,
    ),
    ...readingNotes('landmark', landmark.id, landmark.readings),
    ...referenceNotes('landmark', landmark.id, landmark.references),
  ]),
  ...ruling.flatMap((reign) => [
    ...readingNotes('reign', reign.id, reign.readings),
    ...referenceNotes('reign', reign.id, reign.references),
    ...(reign.byReference ?? []).map((each, index) => ({
      kind: 'reign byReference',
      of: `${reign.id} ${index}`,
      beside: `${each.figure}: ${each.axis} by Miller, ${each.reads} by ${each.reference}`,
      says: each.note,
      references: [each.reference],
    })),
  ]),
  ...rowsApart.flatMap((apart) => [
    ...note('apart reason', apart.row, apart.printed, Option.some(apart.reason)),
    ...readingNotes('apart', apart.row, apart.readings),
  ]),
  ...synchronisms.flatMap((each) =>
    note(
      'synchronism differs',
      each.id,
      `year ${each.nth} of ${each.of} begins ${each.begins}`,
      present(each.differs),
    ),
  ),
  ...note('counting rule', 'counting', '', Option.some(counting.rule)),
  ...genealogies.flatMap((genealogy) => [
    ...note(
      'division note',
      genealogy.id,
      `${genealogy.divisions?.generations ?? ''}`,
      present(genealogy.divisions?.note),
    ),
    ...genealogy.differs.flatMap((differ, index) =>
      note(
        'differs note',
        `${genealogy.id} ${index}`,
        `${differ.at.name} (${differ.at.ref})`,
        Option.some(differ.note),
      ),
    ),
  ]),
  ...readingNotes('birth', birth.id, birth.readings),
  ...undated.flatMap((person) =>
    note(
      'person length',
      person.id,
      person.name,
      Option.map(present(person.years), (years) => `${years} years`),
    ),
  ),
];

const lines = (label: string, rows: ReadonlyArray<ReadonlyArray<string>>) =>
  [label, rows.map((row) => row.join(' | '))] as const;
/** The names and labels the tables print, by kind: they say who or what a row is, and rest on no words of their own. */
export const labels: ReadonlyArray<readonly [string, ReadonlyArray<string>]> = [
  lines(
    'names of lives',
    lives.map((life) => [life.id, life.name]),
  ),
  lines(
    'names of rows',
    steps.map((step) => [step.id, step.name]),
  ),
  lines(
    'names of reigns',
    ruling.map((reign) => [
      reign.id,
      reign.name,
      reign.kind,
      reign.length ?? `${reign.years} years`,
      `by the ${reign.lengthBy}`,
      reign.source ?? '',
      ...Object.values(reign.placed).map(String),
    ]),
  ),
  lines(
    'names of persons',
    undated.map((person) => [
      person.id,
      person.name,
      person.role,
      ...person.under.map((tie) => `under ${tie.reign} as ${tie.as}`),
    ]),
  ),
  lines(
    'names of genealogies',
    genealogies.map((genealogy) => [genealogy.id, genealogy.name]),
  ),
  lines('name of the birth', [[birth.id, birth.name]]),
];
/** The word lists the sentences are read with, one line to an entry. */
export const wordLists: ReadonlyArray<readonly [string, ReadonlyArray<string>]> = [
  lines(
    'words alike',
    [...lists.wordsFor].map(([ours, theirs]) => [ours, ...theirs]),
  ),
  lines(
    'phrases alike',
    lists.phrases.map(({ ours, theirs }) => [ours, ...theirs]),
  ),
  lines(
    'one "he" to another',
    lists.told.map((each) => [each.ref, each.words, `by ${each.by}`, `to ${each.to}`]),
  ),
  lines(
    'names that follow their pronoun',
    lists.namedAfter.map((each) => [each.ref, each.words, each.known]),
  ),
  lines(
    'words on no verse',
    lists.silent.map((each) => [each]),
  ),
  lines('nouns and joining words', [[[...lists.bare].join(' ')]]),
  lines(
    'denials that leave the act standing',
    lists.undenied.map((each) => [each.ref, each.words]),
  ),
  lines(
    'speakers in the books of others',
    speakers.map((each) => [each.ref, each.by, `named at ${each.at}`, each.words]),
  ),
  lines(
    'verses cut inside a clause',
    cuts.map((each) => [each.ref, each.text]),
  ),
];

const shaOf = (lines: ReadonlyArray<string>) =>
  Bun.CryptoHasher.hash('sha256', lines.join('\n'), 'hex').slice(0, 16);
/** The digest of a note and what it rests on. `read-grounds.ts` alone writes it, for a record that was read again. */
export const digestOfNote = ({ kind, of, beside, says, parts }: Omit<ReadNote, 'digest'>): string =>
  shaOf([
    kind,
    ...of,
    beside,
    says,
    ...parts.flatMap((part) => [
      part.says,
      ...part.rests.flatMap((rest) => [rest.on, rest.ref, rest.words]),
    ]),
  ]);
/** The digest of each record the tables print, over every field it has. */
export const digestsOfRecords = (
  records: ReadonlyArray<PrintedRecord>,
): Readonly<Record<string, string>> =>
  Object.fromEntries(records.map(({ key, fields }) => [key, shaOf(fields)]));
const PRINTER = 'printer ';
/** The digest of each thing that is read whole: every list of labels or words, and the text of each module that prints. */
export const wholeOf = (printers: ReadonlyArray<Printer>): Readonly<Record<string, string>> =>
  Object.fromEntries([
    ...[...labels, ...wordLists].map(([label, each]) => [label, shaOf(each)] as const),
    ...printers.map(({ name, source }) => [`${PRINTER}${name}`, shaOf([source])] as const),
  ]);

const axisYears = new Map<string, number>([
  ...lives.flatMap((life) => [
    ...Option.toArray(present(life.born)).map((at) => [`${life.id}.born`, at.am] as const),
    ...Option.toArray(present(life.died)).map((at) => [`${life.id}.died`, at.am] as const),
  ]),
  ...[...steps, ...ruling].flatMap((each) => [
    [`${each.id}.years`, each.years] as const,
    ...(['from', 'to'] as const).flatMap((edge) => [
      [`${each.id}.${edge}`, each[edge].am] as const,
      ...Option.toArray(present(each[edge].year)).map(
        (year) => [`${each.id}.${edge}BC`, year] as const,
      ),
    ]),
  ]),
  [`${birth.id}.at`, birth.at.am],
]);
/** The place of each name in its genealogy, the first being 1, as "matthew.Josias". */
const places = new Map<string, number>(
  genealogies.flatMap((genealogy) =>
    namesOf(genealogy).map(({ name }, index) => [`${genealogy.id}.${name}`, index + 1] as const),
  ),
);
/** What a sum on the axis comes to: terms of a record's year, a name's place or a number, with + and - between them. */
export const axisOf = (sum: string): number =>
  `+ ${sum}`
    .split(/ (?=[+-] )/)
    .map((term) => {
      const [sign, name = ''] = term.split(' ');
      const value = axisYears.get(name) ?? places.get(name) ?? Number(name);
      return Number(`${sign}1`) * value;
    })
    .reduce((left, value) => left + value, 0);

/** A year on the axis: a year before Christ, "677 BC", counted from a row that has one, or a sum. */
const yearNamed = (year: string): number =>
  Option.match(present(/^(\d+) BC$/.exec(year)?.[1]), {
    onNone: () => axisOf(year),
    onSome: (before) => axisOf(`row-cyrus.from + row-cyrus.fromBC - ${before}`),
  });
/**
 * Whether a year is the nth of a reign, by the rule the tables print and count by: "row-manasseh in 677 BC", or where the
 * reign is counted from another year, "row-jehoiakim.to in 586 BC".
 */
const isNth = (named: string, nth: number): boolean => {
  const [reign = '', year = ''] = named.split(' in ');
  return nthYear(axisOf(reign.replace(/^[\w-]+$/, '$&.from')), nth) === yearNamed(year);
};
/** Whether a life is so many years old in a year, "noah in shem.born", as Genesis 7:6 and 7:11 count Noah's six hundredth. */
const isAge = (named: string, age: number): boolean => {
  const [life = '', year = ''] = named.split(' in ');
  return axisOf(`${life}.born + ${age}`) === yearNamed(year);
};
const numbersOf = once(numbersIn);
const prints = (text: string, value: number, ordinal: boolean): boolean =>
  numbersOf(text).some((figure) => figure.value === value && figure.ordinal === ordinal);

/** Miller's table is figures in rows, with no clauses to keep whole. */
const IN_ROWS = /^(?:MWV1 3[6-9]|1850 c50-[\w-]+)$/;
const BREAK = /[,;:.?!—“”"()[\]]/;
/** Whether words of a paragraph run from one mark of punctuation to another. */
export const isWholePart = (paragraph: string, words: string): boolean => {
  const at = paragraph.indexOf(words);
  if (at < 0) return false;
  const lead = paragraph.slice(0, at).trimEnd();
  const rest = paragraph.slice(at + words.length).trimStart();
  return (
    (lead === '' || BREAK.test(lead.slice(-1))) &&
    (rest === '' || BREAK.test(rest.slice(0, 1)) || BREAK.test(words.slice(-1)))
  );
};

/** The committed sources a note is read against: each verse and each paragraph by its reference. */
export type Held = {
  readonly verses: ReadonlyMap<string, string>;
  readonly paragraphs: ReadonlyMap<string, ReadonlyArray<{ readonly text: string }>>;
};
const restProblems = (
  { on, ref, words }: Rest,
  says: string,
  printed: Printed,
  held: Held,
): ReadonlyArray<string> => {
  const verse = held.verses.get(ref) ?? '';
  const paragraphs = held.paragraphs.get(ref) ?? [];
  const paragraph = paragraphs[0]?.text ?? '';
  if (on === 'verse')
    return [
      ...unless(
        isWholeClause(verse, words),
        `${ref}: "${words}" is not whole clauses of the verse`,
      ),
      ...unless(
        !leavesOut(ref, words, says),
        `"${says}" leaves out a "not" of "${words}": ${DENIED_IN}`,
      ),
    ];
  if (on === 'quote')
    return [
      ...unless(paragraphs.length === 1, `${ref}: no one paragraph`),
      ...unless(paragraph.includes(words), `${ref}: not word for word: ${words}`),
      ...unless(
        IN_ROWS.test(ref) || isWholePart(paragraph, words),
        `${ref}: "${words}" is cut inside a clause`,
      ),
      ...unless(
        !leavesOut(ref, words, says),
        `"${says}" leaves out a "not" of "${words}": ${DENIED_IN}`,
      ),
    ];
  if (on === 'axis')
    return unless(String(axisOf(ref)) === words, `${ref} is ${axisOf(ref)}, not ${words}`);
  if (on === 'nth')
    return [
      ...unless(isNth(ref, Number(words)), `${ref}: not year ${words} of the reign`),
      ...unless(prints(says, Number(words), true), `"${says}" does not print year ${words}`),
    ];
  if (on === 'age')
    return [
      ...unless(isAge(ref, Number(words)), `${ref}: not ${words} years old`),
      ...unless(prints(says, Number(words), true), `"${says}" does not print year ${words}`),
    ];
  if (on === 'count')
    return [
      ...unless(String(axisOf(ref)) === words, `${ref} is ${axisOf(ref)}, not ${words}`),
      ...unless(prints(says, Number(words), false), `"${says}" does not print ${words}`),
    ];
  if (on === 'outside')
    return unless(printed.references.includes(ref), `"${ref}" is no reference printed with it`);
  return unless(on === 'own' && words.trim() !== '', `"${says}" is ours, and no word why`);
};
/**
 * A place a part prints, as "nineteenth", that nothing it rests on numbers: no verse or quotation that prints it, no `nth`
 * year and no `age`, a sum on the axis being no count of years; nor our own word, where the part speaks of no year or rests
 * on nothing else.
 */
const unnumbered = ({ says, rests }: ReadNote['parts'][number]): ReadonlyArray<string> => {
  const isOrder = !/\byears?\b/.test(says);
  const numbers = ({ on, words }: Rest, value: number): boolean => {
    if (on === 'nth' || on === 'age') return Number(words) === value;
    if (on === 'own') return isOrder || rests.every((each) => each.on === on);
    if (on === 'verse' || on === 'quote')
      return numbersOf(words).some((each) => each.value === value);
    return on === 'outside';
  };
  return numbersOf(says)
    .filter(({ ordinal, value }) => ordinal && !rests.some((rest) => numbers(rest, value)))
    .map(({ text }) => `"${says}": "${text}" is numbered by nothing it rests on`);
};
const REFERENCES = /(?:\d )?[A-Z][a-z]+ \d+:\d+(?:[-, ]+(?:and )?\d+)*/g;
/** A number a part prints on our own word, or as so many more or fewer, that no figure, verse, quotation or `count` it rests on has. */
const uncounted = ({ says, rests }: ReadNote['parts'][number]): ReadonlyArray<string> => {
  const has = (value: number, among: ReadonlyArray<Rest>) =>
    among.some(({ words }) => numbersOf(words).some((each) => each.value === value));
  const ours = rests.some(({ on }) => on === 'own');
  const counted = numbersOf(says.replace(REFERENCES, ''))
    .filter(({ value, ordinal }) => ours && !ordinal && value > 1)
    .filter(
      ({ value }) =>
        !has(
          value,
          rests.filter(({ on }) => on !== 'own'),
        ),
    );
  const differing = numbersOf(/[\w-]+(?= (?:more|fewer) than)/.exec(says)?.[0] ?? '').filter(
    ({ value }) =>
      !has(
        value,
        rests.filter(({ on }) => on === 'count'),
      ),
  );
  return [...counted, ...differing].map(
    ({ text }) => `"${says}": "${text}" is counted by nothing it rests on`,
  );
};
/** The length of a person's rule that a verse it rests on does not print. */
const unlike = (kind: string, { says, rests }: ReadNote['parts'][number]): ReadonlyArray<string> =>
  numbersOf(says)
    .filter(() => kind === 'person length')
    .flatMap(({ value, text }) =>
      rests
        .filter(({ words }) => !prints(words, value, false))
        .map(({ ref, words }) => `${ref}: "${words}" does not print ${text}`),
    );
const JOINER = /^[\s,;:.]*(?:(?:and|but)(?= ))?[\s,;:.]*$/;
/** The words of a note that stand in no part of it, the marks and the "and" between two parts left out. */
const unread = (says: string, parts: ReadNote['parts']): ReadonlyArray<string> => {
  const read = parts.reduce<{ readonly left: string; readonly loose: ReadonlyArray<string> }>(
    ({ left, loose }, part) => {
      const at = left.indexOf(part.says);
      if (at < 0) return { left, loose: [...loose, `no part "${part.says}"`] };
      return { left: left.slice(at + part.says.length), loose: [...loose, left.slice(0, at)] };
    },
    { left: says, loose: [] },
  );
  return [...read.loose, read.left].filter((loose) => !JOINER.test(loose));
};
/**
 * What is wrong with the notes as they were read: one with no reading, or changed since; a part that rests on nothing, on
 * words its source has not, on words cut out of a clause or on a sum that comes to something else.
 */
export const noteProblems = (
  file: Pick<ReadFile, 'notes'>,
  printed: ReadonlyArray<Printed>,
  held: Held,
): ReadonlyArray<string> => {
  const known = new Map(printed.map((each) => [`${each.kind} ${each.of}`, each]));
  const keys = file.notes.flatMap((each) => each.of.map((of) => `${each.kind} ${of}`));
  const read = new Set(keys);
  return [
    ...unless(read.size === keys.length, 'a note is read twice'),
    ...keys.filter((key) => !known.has(key)).map((key) => `${key}: no such note`),
    ...[...known]
      .filter(([key]) => !read.has(key))
      .map(([key, each]) => `${key}: "${each.says}" was never read`),
    ...file.notes.flatMap((each) => [
      ...unless(
        each.digest === digestOfNote(each),
        `${each.kind} ${each.of.join(', ')}: changed since it was read: run read-grounds.ts`,
      ),
      ...unread(each.says, each.parts).map(
        (loose) => `${each.kind} ${each.of.join(', ')}: "${loose}" rests on nothing`,
      ),
      ...each.of.flatMap((of) =>
        Option.toArray(present(known.get(`${each.kind} ${of}`))).flatMap((here) =>
          [
            ...unless(here.says === each.says, `"${here.says}" is not the note that was read`),
            ...unless(
              here.beside === each.beside,
              `"${here.beside}" was not beside it when it was read`,
            ),
            ...each.parts.flatMap((part) => [
              ...unnumbered(part),
              ...uncounted(part),
              ...unlike(here.kind, part),
              ...part.rests.flatMap((rest) => restProblems(rest, part.says, here, held)),
            ]),
          ].map((problem) => `${here.kind} ${here.of}: ${problem}`),
        ),
      ),
    ]),
  ];
};
type Digests = Readonly<Record<string, string>>;
const changed = (now: Digests, read: Digests): ReadonlyArray<string> =>
  [...new Set([...Object.keys(now), ...Object.keys(read)])]
    .filter((label) => now[label] !== read[label])
    .map((label) => `${label}: changed since it was read: run read-grounds.ts`);
/** What changed among the things read whole since they were last read. */
export const wholeProblems = (
  file: Pick<ReadFile, 'whole'>,
  printers: ReadonlyArray<Printer>,
): ReadonlyArray<string> => changed(wholeOf(printers), file.whole);
/** The records changed in any field since they were last read. */
export const recordProblems = (
  file: Pick<ReadFile, 'records'>,
  records: ReadonlyArray<PrintedRecord>,
): ReadonlyArray<string> => changed(digestsOfRecords(records), file.records);
/** The denials read to leave an act standing that their source has not, or that no sentence and no note rests on. */
export const undeniedProblems = (
  grounds: ReadonlyArray<Grounded>,
  file: Pick<ReadFile, 'notes'>,
  held: Held,
): ReadonlyArray<string> => {
  const used = [
    ...grounds.flatMap((each) => each.claims),
    ...file.notes.flatMap((each) => each.parts.flatMap((part) => part.rests)),
  ];
  return lists.undenied.flatMap(({ ref, words }) =>
    unless(
      [
        held.verses.get(ref) ?? '',
        ...(held.paragraphs.get(ref) ?? []).map((each) => each.text),
      ].some((text) => text.includes(words)) &&
        used.some((each) => each.ref === ref && each.words.includes(words)),
      `${ref} "${words}": nothing rests on it`,
    ),
  );
};

const quoted = (words: string) => `"${words}"`;
const slotText = (label: string, slot: Grounded['claims'][number]['by']) =>
  Option.toArray(present(slot)).map((each) =>
    [
      `${label} ${quoted(each.words)}`,
      ...Option.toArray(present(each.who)),
      ...Option.toArray(present(each.known)).map(
        (known) => `named ${quoted(known.words)} in ${known.ref}`,
      ),
    ].join(', '),
  );
const claimText = (claim: Grounded['claims'][number]) =>
  [
    `${quoted(claim.says)} on ${claim.ref} ${quoted(claim.words)}`,
    ...slotText('by', claim.by),
    ...Option.toArray(present(claim.does)).map((does) => `does ${quoted(does.words)}`),
    ...slotText('to', claim.to),
    ...(claim.beside ?? []).flatMap((slot) => slotText('beside', slot)),
    ...(claim.alike ?? []).map((row) => `alike ${row}`),
  ].join('; ');
const restText = ({ on, ref, words }: Rest) =>
  new Map([
    ['axis', `the axis, ${ref} = ${words}`],
    ['age', `the age, ${ref} = year ${words}`],
    ['nth', `the rule of counting, ${ref} = year ${words}`],
    ['count', `the count, ${ref} = ${words}`],
    ['outside', `no committed source: ${ref}`],
    ['own', `our own word: ${words}`],
  ]).get(on) ?? `${ref} ${quoted(words)}`;
const block = (text: ReadonlyArray<string>) => ['', '```text', ...text, '```', ''];

/**
 * The page readings.md: every printed sentence beside the words it rests on, for a reader to read the pair. Each line of a
 * pair carries the digest of its sentence, so a digest written anew always shows the pair it was written for.
 */
export const readingsPage = (
  grounds: ReadonlyArray<Grounded>,
  file: ReadFile,
  records: ReadonlyArray<PrintedRecord>,
): string =>
  [
    '# Every sentence the tables print, beside the words it rests on',
    '',
    'Written by `read-grounds.ts` from `line/grounds.json` and `printed.json`. A digest says only that the pair was read as it stands here; whether the sentence is true to the words is for the reader of this page.',
    '',
    '## The sentences of the persons, the reigns and the birth',
    ...block(
      grounds.flatMap((each) => [
        `${each.digest} ${each.of}: ${each.says}`,
        ...each.claims.map((claim) => `${each.digest}   ${claimText(claim)}`),
      ]),
    ),
    '## The notes',
    ...block(
      file.notes.flatMap((each) => [
        `${each.digest} ${each.kind}, ${each.of.join(', ')}: [${each.beside}] ${each.says}`,
        ...each.parts.flatMap((part) =>
          part.rests.map((rest) => `${each.digest}   ${quoted(part.says)} on ${restText(rest)}`),
        ),
      ]),
    ),
    '## The records, with every field a table can print',
    ...block(
      records.flatMap(({ key, fields }) =>
        [key, ...fields].map((line) => `${file.records[key] ?? ''} ${line}`),
      ),
    ),
    '## The modules that print the tables, each read whole',
    ...block(
      Object.entries(file.whole)
        .filter(([label]) => label.startsWith(PRINTER))
        .map(([label, digest]) => `${digest} ${label.slice(PRINTER.length)}`),
    ),
    '## The labels and the word lists, read whole',
    ...[...labels, ...wordLists].flatMap(([label, each]) => [
      '',
      `### ${label}`,
      ...block([`${file.whole[label] ?? ''}`, ...each]),
    ]),
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()
    .concat('\n');

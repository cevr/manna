import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Match, Option, Path, Predicate, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { loadSources, sourcesDir } from '../../corpus.ts';
import type { Quote } from '../../schema.ts';
import { periods, works } from '../index.ts';
import { CHRIST_AM } from './axis.ts';
import {
  axisProblems,
  edgeOf,
  present,
  quoteProblems,
  scriptureProblems,
  unless,
} from './check.ts';
import { anchors, birth, lives, reigns, rowsApart, steps } from './index.ts';
import { lineQuotes, lineScriptures } from './line/cited.ts';
import grounds from './line/grounds.json' with { type: 'json' };
import printed from './printed.json' with { type: 'json' };
import { laidOut } from './laid.ts';
import { pagesOf } from './pages.ts';
import {
  digestOfNote,
  noteProblems,
  printedNotes,
  readingsPage,
  recordProblems,
  undeniedProblems,
  wholeProblems,
  type Held,
  type Rest,
} from './printed.ts';
import { importsOf, isRecords, printers } from './printers.ts';
import { authorProblems, cutProblems, isCutAtMarks, quotesIn, versesIn } from './quoted.ts';
import {
  isFields,
  printedFrom,
  recordsOf,
  type Field,
  type PrintedFrom,
  type PrintedRecord,
} from './records.ts';
import { Anchor, Life, Step, type AxisYear } from './schema.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const [sources, chart, page, printing, printedText] = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const read = (name: string) => fs.readFileString(new URL(name, import.meta.url).pathname);
    return [
      yield* loadSources,
      yield* fs.readFileString(path.join(sourcesDir(path), 'charts', '1850.transcription.md')),
      yield* read('readings.md'),
      yield* printers,
      yield* read('printed.json'),
    ] as const;
  }).pipe(Effect.provide(BunServices.layer)),
);
const held: Held = {
  verses: new Map(sources.verses.map((verse) => [verse.ref, verse.text])),
  paragraphs: Map.groupBy(
    [
      ...[...sources.byWork.values()].flat(),
      ...[...chart.matchAll(/^- (c50-\S+) \| (.*)$/gm)].map(([, item = '', text = '']) => ({
        ref: `1850 ${item}`,
        text,
      })),
    ],
    (each) => each.ref,
  ),
};

const records = recordsOf(printedFrom);
const [quotes, verses] = [quotesIn(printedFrom), versesIn(printedFrom)];
const workById = new Map(works.map((work) => [work.id, work]));
const lifeById = new Map(lives.map((life) => [life.id, life]));
const stepById = new Map(steps.map((step) => [step.id, step]));
const periodById = new Map(periods.map((period) => [period.id, period]));
const strict = { onExcessProperty: 'error' } as const;

const placed = (life: Life): Option.Option<{ born: AxisYear; died: AxisYear }> =>
  Option.all({ born: present(life.born), died: present(life.died) });

describe('the lives from Adam', () => {
  test('every life, row and anchor is what its schema says, with no key it does not declare', () => {
    const bad = [
      ...lives.filter((life) => Schema.decodeExit(Life, strict)(life)._tag === 'Failure'),
      ...steps.filter((step) => Schema.decodeExit(Step, strict)(step)._tag === 'Failure'),
      ...anchors.filter((anchor) => Schema.decodeExit(Anchor, strict)(anchor)._tag === 'Failure'),
    ];
    expect(bad).toEqual([]);
  });

  test('ids are unique among the lives and the rows', () => {
    const ids = [...lives, ...steps].map((record) => record.id);
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  test('the line runs from Adam, born in the year of creation, through Genesis 5 and 11 to Moses, Aaron and Joshua', () => {
    expect(lives[0]?.id).toBe('adam');
    expect(lives[0]?.born?.am).toBe(0);
    const named = [
      'adam',
      'seth',
      'enos',
      'cainan',
      'mahalaleel',
      'jared',
      'enoch',
      'methuselah',
      'lamech',
      'noah',
      'shem',
      'arphaxad',
      'salah',
      'eber',
      'peleg',
      'reu',
      'serug',
      'nahor',
      'terah',
      'abraham',
      'isaac',
      'jacob',
      'joseph',
      'levi',
      'kohath',
      'amram',
      'moses',
      'aaron',
      'joshua',
    ];
    expect(named.filter((id) => !lifeById.has(id))).toEqual([]);
  });

  test('every year on the axis is the year of the era its year from creation gives', () => {
    const problems = [
      ...lives.flatMap((life) => [
        ...Option.toArray(present(life.born)).flatMap((born) =>
          axisProblems(`${life.id} born`, born),
        ),
        ...Option.toArray(present(life.died)).flatMap((died) =>
          axisProblems(`${life.id} died`, died),
        ),
      ]),
      ...steps.flatMap((step) => [
        ...axisProblems(`${step.id} from`, step.from),
        ...axisProblems(`${step.id} to`, step.to),
      ]),
    ];
    expect(problems).toEqual([]);
  });

  test('born + life = died for every life with a year; a life with none says why', () => {
    const problems = lives.flatMap((life) => {
      const year = placed(life);
      if (Option.isNone(year)) {
        if (life.unplaced && !life.born && !life.died) return [];
        return [`${life.id}: neither placed nor said why`];
      }
      if (life.unplaced) return [`${life.id}: placed and unplaced`];
      const at = year.value;
      return unless(
        at.born.am + life.years === at.died.am,
        `${life.id}: ${at.born.am} + ${life.years} != ${at.died.am}`,
      );
    });
    expect(problems).toEqual([]);
  });

  test("each son's birth = his father's birth + the father's age at it, and each line link runs both ways", () => {
    const problems = lives.flatMap((life) => {
      const named = present(life.father);
      const father = Option.flatMap(named, (id) => present(lifeById.get(id)));
      const out: string[] = [];
      for (const id of Option.toArray(named))
        if (Option.isNone(father)) out.push(`${life.id}: no father ${id}`);
      for (const son of Option.toArray(present(life.son)))
        if (lifeById.get(son)?.father !== life.id)
          out.push(`${life.id}: son ${son} does not name him`);
      for (const [dad, age] of Option.toArray(Option.all([father, present(life.fatherAge)]))) {
        if (!dad.born || !life.born) out.push(`${life.id}: an age at birth with no year`);
        else if (dad.born.am + age !== life.born.am)
          out.push(`${life.id}: ${dad.id} ${dad.born.am} + ${age} != ${life.born.am}`);
      }
      return out;
    });
    expect(problems).toEqual([]);
  });

  test("a life with a year and no father with one is placed by its age at a row of Miller's table", () => {
    const problems = lives.flatMap((life) => {
      if (!life.born || Option.isSome(present(life.fatherAge))) return [];
      if (life.id === 'adam') return [];
      const by = life.placedBy;
      if (!by) return [`${life.id}: placed by nothing`];
      const step = stepById.get(by.step);
      if (!step) return [`${life.id}: no row ${by.step}`];
      return unless(
        step[by.edge].am - by.age === life.born.am,
        `${life.id}: ${step[by.edge].am} - ${by.age} != ${life.born.am}`,
      );
    });
    expect(problems).toEqual([]);
  });

  test('Methuselah dies in the year of the flood, and Moses at the end of the forty years', () => {
    const flood = stepById.get('row-noah-to-flood')?.to.am;
    expect(flood).toBe(1656);
    expect(lifeById.get('methuselah')?.died?.am).toBe(flood);
    expect(lifeById.get('moses')?.died?.am).toBe(stepById.get('row-wilderness')?.to.am);
  });

  test("Abraham leaves Haran at seventy-five in the year Terah dies, where Miller's sojourn of 430 years begins", () => {
    const exode = stepById.get('row-exode');
    const left = Option.map(present(lifeById.get('abraham')?.born?.am), (born) => born + 75);
    expect([lifeById.get('terah')?.died?.am, Option.getOrNull(left)]).toEqual([
      exode?.from.am,
      exode?.from.am,
    ]);
  });
});

describe("Miller's table, row by row", () => {
  test('the rows run on from creation without a gap, each its years long, to the birth of Christ and to 1843', () => {
    const problems = steps.flatMap((step, index) => {
      const out: string[] = [];
      const before = steps[index - 1];
      const from = Option.getOrElse(
        Option.map(present(before), (row) => row.to.am),
        () => 0,
      );
      if (step.from.am !== from)
        out.push(`${step.id}: starts ${step.from.am}, the row before ends ${from}`);
      if (step.from.am + step.years !== step.to.am)
        out.push(`${step.id}: ${step.from.am} + ${step.years} != ${step.to.am}`);
      return out;
    });
    expect(problems).toEqual([]);
    expect(steps.some((step) => step.to.am === CHRIST_AM)).toBe(true);
    expect(steps.at(-1)?.to).toEqual({ am: 6000, year: 1843, era: 'AD' });
  });

  test('every row is quoted as Miller printed it, with its year from creation and its year B.C. run together', () => {
    const problems = steps.flatMap((step) => {
      const printed = Match.value(step.to.era).pipe(
        Match.when('BC', () => `${step.to.am}${step.to.year}`),
        Match.orElse(() => `${step.years}${step.to.am}`),
      );
      const out = [...quoteProblems(sources, step.row)];
      if (step.row.work !== 'mwv1') out.push(`${step.id}: not from Miller's table`);
      if (!step.row.text.replace(/\s/g, '').includes(printed))
        out.push(`${step.id}: the row does not print ${printed}`);
      return out;
    });
    expect(problems).toEqual([]);
  });

  test('every year a period starts with or ends at, inside the table, lies in a row of the table at the same year, or the difference is stated with its source', () => {
    const covered = new Set(anchors.map((anchor) => `${anchor.edge.period}:${anchor.edge.role}`));
    const due = periods.flatMap((period) =>
      (['start', 'end'] as const)
        .filter((role) => {
          const at = edgeOf(period, role);
          return period.id.startsWith('6000') || (at.era === 'BC' && at.year >= 457);
        })
        .map((role) => `${period.id}:${role}`),
    );
    expect(due.filter((key) => !covered.has(key))).toEqual([]);
    const problems = anchors.flatMap((anchor) => {
      const period = periodById.get(anchor.edge.period);
      if (!period) return [`no period ${anchor.edge.period}`];
      const at = edgeOf(period, anchor.edge.role);
      const reached = steps.some((step) => step.from.am <= anchor.am && anchor.am <= step.to.am);
      const same = axisProblems('', { am: anchor.am, ...at }).length === 0;
      const out: string[] = [];
      if (!reached) out.push(`${anchor.edge.period}: A.M. ${anchor.am} lies in no row`);
      if (!same && (!anchor.differs || anchor.differs.quotes.length === 0))
        out.push(
          `${anchor.edge.period} ${anchor.edge.role}: ${at.year} ${at.era} is not A.M. ${anchor.am}, and no difference is stated`,
        );
      if (same && anchor.differs)
        out.push(`${anchor.edge.period} ${anchor.edge.role}: states a difference where none is`);
      return out;
    });
    expect(problems).toEqual([]);
  });

  test('every quotation is found word for word in the committed sources, and every verse in the KJV', () => {
    const quotes = [
      ...lives.flatMap((life) => [
        ...life.quotes,
        ...life.readings.flatMap((reading) => reading.quotes),
      ]),
      ...steps.flatMap((step) => step.readings.flatMap((reading) => reading.quotes)),
      ...anchors.flatMap((anchor) => anchor.differs?.quotes ?? []),
    ];
    const scriptures = [
      ...lives.flatMap((life) => [
        ...life.scriptures,
        ...life.readings.flatMap((reading) => reading.scriptures),
      ]),
      ...steps.flatMap((step) => [
        ...step.scriptures,
        ...step.readings.flatMap((reading) => reading.scriptures),
      ]),
    ];
    expect([
      ...quotes.flatMap((quote) => quoteProblems(sources, quote)),
      ...scriptures.flatMap((each) => scriptureProblems(sources, each)),
    ]).toEqual([]);
  });

  test('every quotation and verse of the line from Joshua to Christ is word for word in its committed source', () => {
    expect([
      ...new Set([
        ...lineQuotes.flatMap((quote) => quoteProblems(sources, quote)),
        ...lineScriptures.flatMap((each) => scriptureProblems(sources, each)),
      ]),
    ]).toEqual([]);
  });

  test('every record of a row names it as his table prints it, on the page of its row', () => {
    const pages = new Map(
      (sources.byWork.get('mwv1') ?? []).map((paragraph) => [paragraph.ref, paragraph.text]),
    );
    const claims = [
      ...reigns.flatMap(({ placed, printed }) => {
        if (placed.by !== 'row') return [];
        return [{ row: placed.row, printed }];
      }),
      ...rowsApart,
    ];
    const problems = claims.flatMap(({ row, printed }) => {
      const page = pages.get(stepById.get(row)?.row.ref ?? '') ?? '';
      return unless(
        Option.exists(present(printed), (name) => name.length > 0 && page.includes(name)),
        `${row}: ${printed} is not printed there`,
      );
    });
    expect(problems).toEqual([]);
  });

  test('a reading that differs records a different figure', () => {
    const same = [...lives, ...steps].flatMap((record) =>
      record.readings
        .filter((reading) => reading.axis === reading.reads)
        .map((reading) => `${record.id}: ${reading.figure}`),
    );
    expect(same).toEqual([]);
  });
});

/** An id or a kind, which the printer compares as well as prints: it is traced by being read, not by its place on the page. */
const ID = /^[a-z][a-z0-9-]*$/;
const TAG = /⟦([^⟧]*)⟧/g;
/**
 * The records with each text put in a tag that names its field, as "⟦lives.0.name⟧", and the figures and ids that are read.
 * What prints them shows, by the tags on its page, which field each printed text comes from.
 */
const traced = <A extends object>(data: A) => {
  const read = new Map<string, string>();
  const field = (value: Field, path: string) => {
    if (isFields(value)) return within(value, path);
    if (Predicate.isString(value) && !ID.test(value)) return `⟦${path}⟧`;
    read.set(path, String(value));
    return value;
  };
  const within = <B extends object>(record: B, path: string): B =>
    new Proxy(record, {
      get: (target, name) => {
        const value: Field = Reflect.get(Object(target), name);
        const own =
          Predicate.isString(name) &&
          Object.hasOwn(target, name) &&
          !(Array.isArray(target) && name === 'length');
        return Option.getOrElse(
          Option.liftPredicate(value, () => !own || Predicate.isUndefined(value)),
          () => field(value, `${path}${String(name)}.`),
        );
      },
    });
  return { from: within(data, ''), read };
};
const tagsIn = (text: string) => [...text.matchAll(TAG)].map(([, path = '']) => path);
const wordsIn = (text: string): ReadonlyArray<string> => text.match(/[A-Za-z]+/g) ?? [];

const print = (from: PrintedFrom) => Object.values(pagesOf(from)).join('\n');
const tagged = traced(printedFrom);
const digest = traced(printedFrom);
const [text, taggedRecords] = [print(tagged.from), recordsOf(digest.from)];
/** The modules whose own words stand on the pages. The others print a record's words or none. */
const WORDED = /\/(?:pages|counting|lives-table)\.ts$/;
const own = new Set([
  ...printing.filter(({ name }) => WORDED.test(name)).flatMap(({ source }) => wordsIn(source)),
  ...[...tagged.read.values()].flatMap(wordsIn),
]);

/**
 * What a table prints that no digest holds: a field that is in no record's lines, and a word that is in no field and not
 * among the printer's own, as one from data the printer was not handed.
 */
const unheld = (printed: string, digested: ReadonlyArray<PrintedRecord>): ReadonlyArray<string> => {
  const held = new Set([
    ...digested.flatMap(({ key, fields }) => tagsIn([key, ...fields].join('\n'))),
    ...digest.read.keys(),
  ]);
  return [
    ...[...new Set([...tagsIn(printed), ...tagged.read.keys()])]
      .filter((path) => !held.has(path))
      .map((path) => `${path} is printed and under no digest`),
    ...[...new Set(wordsIn(printed.replace(TAG, ' ')))]
      .filter((word) => !own.has(word))
      .map((word) => `"${word}" is printed from no field of a record`),
  ];
};

describe('the string a table prints and the field it comes from', () => {
  test('every field the six tables print is under the digest of its record, and every other word is the printer own', () => {
    expect(unheld(text, taggedRecords)).toEqual([]);
  });

  test('the page of tags is the printed page, each tag being the text of its field', () => {
    const told = (path: string): string =>
      String(
        path
          .split('.')
          .filter((name) => name !== '')
          .reduce<unknown>((value, name) => Reflect.get(Object(value), name), printedFrom),
      );
    const parts = (printed: string) => printed.split(/\n|; | \| /);
    const filled = new Set(
      parts(text.replace(TAG, (_, path: string) => told(path).replaceAll('|', '\\|'))),
    );
    expect(parts(print(printedFrom)).filter((part) => !filled.has(part))).toEqual([]);
  });

  test('a newly printed field is found when no digest holds it, and a word from other data when no record has it', () => {
    const title = works.find((work) => work.id === 'mwv1')?.title ?? '';
    expect(unheld(`${text} ${title}`, taggedRecords)).toContainEqual(
      expect.stringContaining('is printed from no field of a record'),
    );
    const withoutPeople = taggedRecords.filter(({ key }) => !key.endsWith(' person'));
    expect(unheld(text, withoutPeople)).toContain('undated.0.name. is printed and under no digest');
  });
});

describe('what the tables print beside the sentences', () => {
  test('every note rests part by part on whole clauses of a verse or a quotation, on the axis or on a stated word of ours, as it was last read', () => {
    expect(noteProblems(printed, printedNotes, held)).toEqual([]);
  });

  test('the labels, the word lists and each module that prints are as they were last read', () => {
    expect(wholeProblems(printed, printing)).toEqual([]);
  });

  test('a module a printer takes a value from is itself a printer, unless it gives the records alone', () => {
    const lib = (name: string) => `packages/reckonings/src/data/lives/${name}`;
    expect(printing.map(({ name }) => name)).toEqual(
      expect.arrayContaining(['pages.ts', 'records.ts', 'line/persons.ts'].map(lib)),
    );
    expect(printing.map(({ name }) => name)).not.toContain(lib('line/birth.ts'));
    expect(isRecords([birth, reigns])).toBe(true);
    expect(isRecords([birth, 'Christ'])).toBe(false);
    expect(isRecords([])).toBe(false);
    const from = (source: string) =>
      importsOf(new URL('pages.ts', import.meta.url).pathname, source).map((file) =>
        file.replace(/^.*\//, ''),
      );
    expect(
      from(
        "import { Option } from 'effect'; import type { Life } from './schema.ts'; import { axis } from './axis.ts'; import './laid.ts'; export * from './works.ts'; const said = await import('./said.ts'); console.log(axis, Option);",
      ),
    ).toEqual(['axis.ts', 'laid.ts', 'works.ts', 'said.ts']);
    expect(wholeProblems(printed, [...printing, { name: 'helper.ts', source: '' }])).toEqual([
      expect.stringContaining('printer helper.ts: changed since it was read'),
    ]);
  });

  test('every record is as it was last read, in each field it has', () => {
    expect(recordProblems(printed, records)).toEqual([]);
  });

  test('the script lays a note out as the formatter leaves it', () => {
    const notes = printed.notes.slice(0, 8);
    const moved = notes.filter(
      (each) => !printedText.includes(`\n    ${laidOut(each, '    ', 1)},\n`),
    );
    expect(moved).toEqual([]);
  });

  test('a denial read to leave an act standing is in its source, and a sentence or a note rests on it', () => {
    expect(undeniedProblems(grounds, printed, held)).toEqual([]);
    expect(undeniedProblems([], { notes: [] }, held)).not.toEqual([]);
  });

  test('the name printed beside a quotation is the author of its book, its paper, or the speaker its paragraph was read to have', () => {
    expect(authorProblems(quotes, workById, held.paragraphs)).toEqual([]);
  });

  test('a name of another author, a name kept from a letter by the paper, and a reading no quotation needs are each found', () => {
    const named = (ref: string, by: string) =>
      authorProblems(
        quotes.map((quote): Quote =>
          Option.getOrElse(
            Option.liftPredicate({ ...quote, by }, (each) => each.ref === ref),
            () => quote,
          ),
        ),
        workById,
        held.paragraphs,
      );
    const found = (problem: string) => [expect.stringContaining(problem)];
    expect(named('MWV1 39', 'Sylvester Bliss')[0]).toBe(
      "MWV1 39 is William Miller's, not Sylvester Bliss's",
    );
    expect(named('HST November 27,  1844, page 123.1', 'William Miller')).toEqual(
      found("is Josiah Litch's"),
    );
    expect(named('MWV1 244.1', 'William Miller')).toEqual(found("is James Ferguson's"));
    expect(authorProblems([], workById, held.paragraphs)).toContainEqual(
      found('needs its speaker')[0],
    );
  });

  test('a printed verse is cut at its marks, or was read as it is cut', () => {
    expect(cutProblems(verses, held.verses)).toEqual([]);
  });

  test('a verse cut inside a clause, or before the "but not" that denies its end, is found', () => {
    const cutAt = (ref: string, words: string) => isCutAtMarks(held.verses.get(ref) ?? '', words);
    expect(
      cutAt(
        '1 Kings 15:28',
        'Even in the third year of Asa king of Judah did Baasha slay him, and reigned',
      ),
    ).toBe(false);
    expect(
      cutAt('1 Kings 15:28', 'Even in the third year of Asa king of Judah did Baasha slay him'),
    ).toBe(true);
    expect(
      cutAt(
        'Daniel 8:22',
        'Now that being broken, whereas four stood up for it, four kingdoms shall stand up out of the nation',
      ),
    ).toBe(false);
    expect(cutProblems([], held.verses)).not.toEqual([]);
  });

  test('a year of a reign, an age, a count and the length of a person are each worked by the rule, not only stated', () => {
    const manasseh = (nth: number, word: string) => {
      const rest: Rest = { on: 'nth', ref: 'row-manasseh in 677 BC', words: String(nth) };
      const note = {
        kind: 'row reading',
        of: ['row-manasseh 0'],
        beside: '',
        says: `its ${word} year`,
      };
      const read = { ...note, parts: [{ says: note.says, rests: [rest] }] };
      return noteProblems(
        { notes: [{ ...read, digest: digestOfNote(read) }] },
        [{ ...note, of: 'row-manasseh 0', references: [] }],
        held,
      );
    };
    expect(manasseh(19, 'nineteenth')).toEqual([]);
    expect(manasseh(18, 'eighteenth')).toEqual([
      expect.stringContaining('not year 18 of the reign'),
    ]);
    expect(manasseh(19, 'eighteenth')).toEqual([
      expect.stringContaining('is numbered by nothing it rests on'),
      expect.stringContaining('does not print year 19'),
    ]);
    const ahab = printed.notes.filter((each) => each.of.includes('reign-ahab-of-israel 1'));
    const fewer = (word: string) => {
      const edit = (text: string) => text.replace('two fewer', `${word} fewer`);
      const read = ahab.map((each) => ({
        ...each,
        says: edit(each.says),
        parts: each.parts.map((part) => ({ ...part, says: edit(part.says) })),
      }));
      return noteProblems(
        { notes: read.map((each) => ({ ...each, digest: digestOfNote(each) })) },
        printedNotes
          .filter((each) => each.of === 'reign-ahab-of-israel 1' && each.kind === 'reign reading')
          .map((each) => ({ ...each, says: edit(each.says) })),
        held,
      );
    };
    expect(fewer('two')).toEqual([]);
    expect(fewer('three')).toContainEqual(expect.stringContaining('is counted by nothing'));
    const length = (years: string) => {
      const notes = printed.notes.filter(
        (each) => each.of.includes('judge-samson') && each.kind === 'person length',
      );
      const read = notes.map((each) => ({
        ...each,
        says: years,
        parts: each.parts.map((part) => ({ ...part, says: years })),
      }));
      return noteProblems(
        { notes: read.map((each) => ({ ...each, digest: digestOfNote(each) })) },
        printedNotes
          .filter((each) => each.kind === 'person length' && each.of === 'judge-samson')
          .map((each) => ({ ...each, says: years })),
        held,
      );
    };
    expect(length('20 years')).toEqual([]);
    expect(length('40 years')).toEqual([expect.stringContaining('does not print 40')]);
  });

  test('readings.md prints every sentence beside what it rests on, as the two files have it', () => {
    expect(page).toBe(readingsPage(grounds, printed, records));
  });

  test('a note edited alone, a part of it left out, words cut from a clause or left out of the source, a dropped "not", a wrong sum and an unnamed reference are each found', () => {
    const problemsOf = (
      of: string,
      edit: (rest: Rest, part: string) => Rest,
      says: (words: string) => string = (words) => words,
      partSays = says,
    ): ReadonlyArray<string> => {
      const notes = printed.notes
        .filter((note) => note.kind.endsWith('reading') && note.of.includes(of))
        .map((note) => ({
          ...note,
          says: partSays(note.says),
          parts: note.parts.map((part) => ({
            says: partSays(part.says),
            rests: part.rests.map((rest) => edit(rest, part.says)),
          })),
        }))
        .map((note) => ({ ...note, digest: digestOfNote(note) }));
      const here = printedNotes
        .filter((note) => note.kind.endsWith('reading') && note.of === of)
        .map((note) => ({ ...note, says: says(note.says) }));
      return noteProblems({ notes }, here, held);
    };
    const same = (rest: Rest) => rest;
    const swap = (from: string, to: string) => (words: string) => words.replace(from, to);
    const words = (from: string, to: string) => (rest: Rest) => ({
      ...rest,
      words: rest.words.replace(from, to),
    });
    const found = (problem: string) => expect.stringContaining(problem);
    const jotham = 'reign-jotham 0';
    const kept = (text: string) => text;
    expect(problemsOf(jotham, same)).toEqual([]);
    expect(problemsOf(jotham, same, swap('sixteen', 'sixty'), kept)).toContainEqual(
      found('is not the note that was read'),
    );
    expect(problemsOf(jotham, words('and he reigned', 'reigned'))).toContainEqual(
      found('is not whole clauses of the verse'),
    );
    expect(problemsOf('league-158 0', words('League', 'Treaty'))).toContainEqual(
      found('not word for word'),
    );
    expect(problemsOf('reign-jehoram 1', words('Archbishop ', ''))).toContainEqual(
      found('is cut inside a clause'),
    );
    expect(problemsOf('reign-cyrus 0', words('526', '536'))).toContainEqual(
      found('row-captivity.toBC is 526, not 536'),
    );
    expect(
      problemsOf(jotham, (rest) => ({ ...rest, on: 'outside', ref: 'A History' })),
    ).toContainEqual(found('is no reference printed with it'));
    expect(noteProblems({ notes: [] }, printedNotes.slice(0, 1), held)).toEqual([
      found('was never read'),
    ]);
  });
});

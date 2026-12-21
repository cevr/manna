import { Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { events } from '../../events/index.ts';
import { CHRIST_AM } from '../axis.ts';
import { axisProblems, present, referenceProblems, unless } from '../check.ts';
import { numbersIn } from '../figures.ts';
import {
  beginsAt,
  birth,
  genealogies,
  israel,
  lives,
  namesOf,
  reigns,
  rowsApart,
  steps,
  synchronisms,
  undated,
  undatedRuns,
} from '../index.ts';
import { Birth, Genealogy, Reign, RowApart, Synchronism, Undated, type Named } from './schema.ts';

const strict = { onExcessProperty: 'error' } as const;
const printed = Schema.encodeUnknownSync(Schema.fromJsonString(Schema.Unknown));
const stepById = new Map(steps.map((step) => [step.id, step]));
const all = [...reigns, ...israel];
const reignById = new Map(all.map((reign) => [reign.id, reign]));
const eventById = new Map(events.map((event) => [event.id, event]));
const named = (text: string, name: string) =>
  new RegExp(`(^|[^\\p{L}])${name}(?!\\p{L})`, 'u').test(text);
/** The row of Miller's table a record is placed by, or none. */
const rowOf = (reign: Reign): ReadonlyArray<string> => {
  if (reign.placed.by !== 'row') return [];
  return [reign.placed.row];
};
/** The years from creation of the persons a genealogy's names are linked to, a link with no year as -1. */
const yearsOf = (names: ReadonlyArray<Named>): ReadonlyArray<number> =>
  names
    .flatMap((each) => Option.toArray(present(each.person)))
    .map((person) => Option.match(beginsAt(person), { onNone: () => -1, onSome: (at) => at.am }));
const printsNumber = (texts: ReadonlyArray<{ readonly text: string }>, value: number) =>
  texts.some((each) => numbersIn(each.text).some((figure) => figure.value === value));

describe('the line from Joshua to Christ', () => {
  test('every record is what its schema says, with no key it does not declare, and no id is used twice', () => {
    const bad = [
      ...all.filter((each) => Schema.decodeExit(Reign, strict)(each)._tag === 'Failure'),
      ...rowsApart.filter((each) => Schema.decodeExit(RowApart, strict)(each)._tag === 'Failure'),
      ...synchronisms.filter(
        (each) => Schema.decodeExit(Synchronism, strict)(each)._tag === 'Failure',
      ),
      ...undated.filter((each) => Schema.decodeExit(Undated, strict)(each)._tag === 'Failure'),
      ...genealogies.filter(
        (each) => Schema.decodeExit(Genealogy, strict)(each)._tag === 'Failure',
      ),
      ...[birth].filter((each) => Schema.decodeExit(Birth, strict)(each)._tag === 'Failure'),
    ];
    expect(bad).toEqual([]);
    const ids = [...lives, ...steps, ...events, ...all, ...synchronisms, ...undated].map(
      (record) => record.id,
    );
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  test("every row of Miller's table from Joshua on is claimed by one record or set apart once, in his order", () => {
    const from = steps.findIndex((step) => step.id === 'row-joshua');
    const due = steps.slice(from).map((step) => step.id);
    const claims = [...reigns.flatMap(rowOf), ...rowsApart.map((apart) => apart.row)];
    expect(due.length).toBeGreaterThan(50);
    expect(claims.toSorted()).toEqual(due.toSorted());
    const claimed = reigns.flatMap(rowOf);
    expect(claimed).toEqual(due.filter((row) => claimed.includes(row)));
  });

  test("a record's span is its row's, and a life it names is the person's own", () => {
    const problems = reigns.flatMap((reign) => {
      if (reign.placed.by !== 'row') return [];
      const step = stepById.get(reign.placed.row);
      if (!step) return [`${reign.id}: no row ${reign.placed.row}`];
      return [
        ...unless(
          reign.from.am === step.from.am &&
            reign.to.am === step.to.am &&
            reign.years === step.years,
          `${reign.id}: ${reign.from.am}-${reign.to.am}, its row ${step.from.am}-${step.to.am}`,
        ),
        ...unless(reign.quotes.includes(step.row), `${reign.id}: Miller's line is not quoted`),
        ...unless(
          !reign.life ||
            lives.some((life) => life.id === reign.life && life.died?.am === step.to.am),
          `${reign.id}: no life ${reign.life} ending with the row`,
        ),
      ];
    });
    expect(problems).toEqual([]);
  });

  test('every year on the axis is the year of the era it gives, and start + years = end', () => {
    const problems = [
      ...all.flatMap((reign) => [
        ...axisProblems(`${reign.id} from`, reign.from),
        ...axisProblems(`${reign.id} to`, reign.to),
        ...unless(
          reign.from.am + reign.years === reign.to.am,
          `${reign.id}: ${reign.from.am} + ${reign.years} != ${reign.to.am}`,
        ),
      ]),
      ...synchronisms.flatMap((each) => axisProblems(each.id, each.gives)),
      ...axisProblems(birth.id, birth.at),
    ];
    expect(problems).toEqual([]);
  });

  test('a length said to be the verse’s is printed in its verses; any other says a verse does not carry it', () => {
    const problems = all.flatMap((reign) => {
      const printed = Option.match(present(reign.length), {
        onNone: () => printsNumber(reign.scriptures, reign.years),
        onSome: (words) => reign.scriptures.some((each) => each.text.includes(words)),
      });
      return [
        ...unless(
          printed === (reign.lengthBy === 'verse'),
          `${reign.id}: ${reign.length ?? reign.years} by ${reign.lengthBy}, printed in its verses: ${printed}`,
        ),
        ...unless(
          (reign.years === 0) === Option.isSome(present(reign.length)),
          `${reign.id}: ${reign.years} years and the words ${reign.length}`,
        ),
      ];
    });
    expect(problems).toEqual([]);
  });

  test("the kings of Judah run on in Miller's order, with no gap but his interregnum and none on another's years", () => {
    const judah = all.filter((reign) => reign.kind === 'king-of-judah');
    expect(judah.map((king) => king.name.split(' ')[0])).toEqual([
      'Rehoboam',
      'Abijam',
      'Asa',
      'Jehoshaphat',
      'Jehoram',
      'Ahaziah',
      'Athaliah',
      'Joash',
      'Amaziah',
      'Azariah',
      'Jotham',
      'Ahaz',
      'Hezekiah',
      'Manasseh',
      'Amon',
      'Josiah',
      'Jehoahaz',
      'Jehoiakim',
      'Jehoiachin',
      'Zedekiah',
    ]);
    const breaks = judah.flatMap((king, index) => {
      const before = judah[index - 1];
      if (!before || before.to.am === king.from.am) return [];
      return [`${before.id} ${before.to.am} - ${king.from.am} ${king.id}`];
    });
    const gap = stepById.get('row-interregnum');
    expect(breaks).toEqual([`reign-amaziah ${gap?.from.am} - ${gap?.to.am} reign-azariah`]);
    expect(judah[0]?.from.am).toBe(reignById.get('reign-solomon')?.to.am);
  });

  test('a reign placed by its verse begins where the reign before it ends', () => {
    const problems = all.flatMap((reign) => {
      if (reign.placed.by !== 'verse') return [];
      const before = reignById.get(reign.placed.after);
      return unless(
        before?.to.am === reign.from.am,
        `${reign.id}: ${reign.from.am}, after ${reign.placed.after} ${before?.to.am}`,
      );
    });
    expect(problems).toEqual([]);
  });

  test("a synchronism gives the year its verse and the other king's reign give, and says so where the record begins elsewhere", () => {
    const problems = synchronisms.flatMap((each) => {
      const of = reignById.get(each.of);
      const begins = reignById.get(each.begins);
      if (!of || !begins) return [`${each.id}: no reign ${each.of} or ${each.begins}`];
      return [
        ...unless(
          of.from.am + each.nth - 1 === each.gives.am,
          `${each.id}: ${of.from.am} + ${each.nth} - 1 != ${each.gives.am}`,
        ),
        ...unless(
          printsNumber([each.scripture], each.nth),
          `${each.id}: ${each.scripture.ref} does not print ${each.nth}`,
        ),
        ...unless(
          (begins.from.am === each.gives.am) === Option.isNone(present(each.differs)),
          `${each.id}: gives ${each.gives.am}, ${each.begins} begins ${begins.from.am}, said: ${each.differs}`,
        ),
        ...unless(
          (of.kind === 'king-of-israel') !== (begins.kind === 'king-of-israel'),
          `${each.id}: both kings are of one kingdom`,
        ),
      ];
    });
    expect(problems).toEqual([]);
  });

  test('every king of Israel begins in the year of the synchronism that places him, and quotes its verse', () => {
    expect(israel).toHaveLength(19);
    const problems = israel.flatMap((king, index) => {
      const placing = present(
        synchronisms.find(
          (each) => 'synchronism' in king.placed && king.placed.synchronism === each.id,
        ),
      );
      const before = israel[index - 1];
      return [
        ...Option.match(placing, {
          onNone: () => [`${king.id}: placed by no synchronism`],
          onSome: (sync) => [
            ...unless(
              [sync.of, sync.begins].includes(king.id) && !sync.differs,
              `${king.id}: ${sync.id} does not place him`,
            ),
            ...unless(
              king.scriptures.some((each) => each.ref === sync.scripture.ref),
              `${king.id}: ${sync.scripture.ref} is not quoted`,
            ),
          ],
        }),
        ...unless(
          !before || before.from.am <= king.from.am,
          `${king.id}: begins before ${before?.id}`,
        ),
        ...unless(king.kind === 'king-of-israel', `${king.id}: ${king.kind}`),
      ];
    });
    expect(problems).toEqual([]);
  });

  test("where a king of Israel's length does not reach the next king's beginning, both are recorded", () => {
    const problems = israel.flatMap((king, index) => {
      const next = israel[index + 1];
      if (!next || king.length) return [];
      const between = next.from.am - king.from.am;
      const both = king.readings.some(
        (reading) => reading.axis === between && reading.reads === king.years,
      );
      return unless(
        both === (between !== king.years),
        `${king.id}: ${king.years} years, the next king ${between} on, recorded: ${both}`,
      );
    });
    expect(problems).toEqual([]);
  });

  test("the kings of Persia are marked as outside the Bible's reckoning, each with its reference and the figures that differ", () => {
    const persia = reigns.filter((reign) => reign.kind === 'king-of-persia-by-history');
    expect(persia.map((king) => king.id)).toEqual([
      'reign-cyrus',
      'reign-cambyses',
      'reign-darius',
      'reign-xerxes',
      'reign-artaxerxes',
    ]);
    const problems = reigns.flatMap((reign) => {
      const references = reign.references ?? [];
      const outside = reign.kind === 'king-of-persia-by-history';
      return [
        ...unless(
          (outside && reign.lengthBy === 'history') === Option.isSome(present(reign.source)),
          `${reign.id}: Miller's source ${reign.source}`,
        ),
        ...unless(
          outside === references.length > 0,
          `${reign.id}: ${references.length} references`,
        ),
        ...references.flatMap((reference) => referenceProblems(reign.id, reference)),
        ...(reign.byReference ?? []).flatMap((reading) => {
          const source = references.filter((each) => each.title === reading.reference);
          return [
            ...unless(reading.axis !== reading.reads, `${reign.id}: ${reading.figure} agrees`),
            ...unless(
              [reign.years, reign.from.year].includes(reading.axis),
              `${reign.id}: ${reading.axis} is not Miller's`,
            ),
            ...unless(
              printsNumber(
                source.map((each) => ({ text: each.note })),
                reading.reads,
              ),
              `${reign.id}: ${reading.reads} is not in the note of ${reading.reference}`,
            ),
          ];
        }),
      ];
    });
    expect(problems).toEqual([]);
  });

  test('Christ is born in the last year of the table before the era, as the event of his birth is', () => {
    expect(birth.at).toEqual({ am: CHRIST_AM });
    expect(eventById.get(birth.event)?.at).toEqual(birth.at);
    expect(stepById.get('row-to-christ')?.to).toEqual(birth.at);
  });
});

describe('the persons with no year', () => {
  test('each is tied to a reign whose king his verse names, or says why he is tied to none', () => {
    const problems = undated.flatMap((person) => [
      ...unless(
        person.under.length > 0 === Option.isNone(present(person.untied)),
        `${person.id}: ${person.under.length} reigns, untied: ${person.untied}`,
      ),
      ...person.under.flatMap((tie) => [
        ...unless(reignById.has(tie.reign), `${person.id}: no reign ${tie.reign}`),
        ...unless(
          tie.scriptures.some((each) => named(each.text, tie.as)),
          `${person.id}: ${tie.as} is in none of his verses for ${tie.reign}`,
        ),
      ]),
      ...unless(
        !person.years ||
          printsNumber(
            person.under.flatMap((tie) => tie.scriptures),
            person.years,
          ),
        `${person.id}: ${person.years} years in no verse`,
      ),
    ]);
    expect(problems).toEqual([]);
  });

  test('the name a tie calls the king by is the king of that reign', () => {
    const others = new Map([
      ['reign-azariah', 'Uzziah'],
      ['reign-abijam', 'Abijah'],
      ['reign-captivity', 'captivity|Babylon'],
    ]);
    const problems = undated.flatMap((person) =>
      person.under.flatMap((tie) => {
        const king = reignById.get(tie.reign)?.name ?? '';
        return unless(
          named(king, tie.as) || (others.get(tie.reign) ?? '').split('|').includes(tie.as),
          `${person.id}: ${tie.as} is not ${king}`,
        );
      }),
    );
    expect(problems).toEqual([]);
  });

  test('no year stands anywhere in his record, nor in a genealogy: no field of the axis and no year in words', () => {
    const year = /"(am|at|year|era|from|to|born|died)":|\d|\b[AB]\. ?[MCD]\b/;
    const problems = undated.flatMap((person) => {
      const said = printed(person)
        .replace(/"ref":"[^"]*"/g, '')
        .replace(/"years":\d+/g, '');
      return unless(!year.test(said), `${person.id}: ${year.exec(said)?.[0]}`);
    });
    const names = genealogies.flatMap((genealogy) =>
      genealogy.verses.flatMap((verse) =>
        verse.names.flatMap((each) =>
          Object.keys(each)
            .filter((key) => key !== 'name' && key !== 'person')
            .map((key) => `${genealogy.id} ${each.name}: ${key}`),
        ),
      ),
    );
    expect([...problems, ...names]).toEqual([]);
  });

  test('Levi, Kohath and Amram keep the length Exodus gives and no birth or death', () => {
    const line = ['levi', 'kohath', 'amram'].map((id) => lives.find((life) => life.id === id));
    expect(line.map((life) => life?.years)).toEqual([137, 133, 137]);
    const problems = line.flatMap((life) => {
      if (!life) return ['missing'];
      return [
        ...unless(!life.born && !life.died, `${life.id}: has a year`),
        ...unless(printsNumber(life.scriptures, life.years), `${life.id}: ${life.years}`),
        ...unless(
          life.scriptures.some((each) => each.ref.startsWith('Exodus 6:')),
          `${life.id}: not from Exodus 6`,
        ),
      ];
    });
    expect(problems).toEqual([]);
  });
});

describe('the genealogies of Christ', () => {
  const [matthew, luke] = genealogies;

  test('every name a verse gives is in the list, and in its order', () => {
    const inMatthew = (text: string, first: boolean) => [
      ...text
        .split(' ')
        .slice(0, 1)
        .filter(() => first),
      ...[...text.matchAll(/begat (\w+)|was born (\w+)/g)].map(
        (match) => match[1] ?? match[2] ?? '',
      ),
    ];
    const inLuke = (text: string) =>
      [...text.matchAll(/^And (Jesus)|\bson\]? of (\w+)/g)]
        .map((match) => match[1] ?? match[2] ?? '')
        .filter((name) => name !== 'God');
    expect(matthew?.verses.map((verse) => verse.names.map((each) => each.name))).toEqual(
      matthew?.verses.map((verse, index) => inMatthew(verse.scripture.text, index === 0)),
    );
    expect(luke?.verses.map((verse) => verse.names.map((each) => each.name))).toEqual(
      luke?.verses.map((verse) => inLuke(verse.scripture.text)),
    );
    expect(matthew?.verses.map((verse) => verse.scripture.ref)).toEqual(
      Array.from({ length: 15 }, (_, index) => `Matthew 1:${index + 2}`),
    );
    expect(luke?.verses.map((verse) => verse.scripture.ref)).toEqual(
      Array.from({ length: 16 }, (_, index) => `Luke 3:${index + 23}`),
    );
  });

  test('a linked name is a record with a year, and the years run down in Matthew and back in Luke', () => {
    const [down = [], back = []] = genealogies.map((genealogy) => yearsOf(namesOf(genealogy)));
    expect([...down, ...back].filter((am) => am < 0)).toEqual([]);
    expect(down).toEqual(down.toSorted((a, b) => a - b));
    expect(back).toEqual(back.toSorted((a, b) => b - a));
    expect([down.length, back.length]).toEqual([19, 24]);
  });

  test('the names with no year stand in runs, each between two dated persons, and none is left out', () => {
    const problems = genealogies.flatMap((genealogy) => {
      const runs = undatedRuns(genealogy);
      const bare = namesOf(genealogy).filter((each) => !each.person);
      return [
        ...unless(
          runs.flatMap((run) => run.names).length === bare.length,
          `${genealogy.id}: ${bare.length} names with no year, not all in a run`,
        ),
        ...runs.flatMap((run) =>
          [run.after, run.before]
            .filter((end) => !end.person)
            .map((end) => `${genealogy.id}: ${end.name} has no year`),
        ),
      ];
    });
    expect(problems).toEqual([]);
    expect(
      genealogies.map((genealogy) =>
        undatedRuns(genealogy).map((run) => `${run.after.name}-${run.before.name}`),
      ),
    ).toEqual([
      ['Jacob-David', 'Jechonias-Jesus'],
      ['Jesus-David', 'David-Jacob', 'Sala-Arphaxad'],
    ]);
  });

  test('each of the divisions of Matthew 1:17 counts the generations the verse says', () => {
    const divisions = present(matthew?.divisions);
    const names = Option.getOrElse(Option.map(present(matthew), namesOf), () => []);
    const place = (at: { readonly name: string; readonly ref: string }) =>
      names.findIndex((each) => each.name === at.name && each.ref === at.ref);
    const counts = Option.map(divisions, (each) =>
      each.parts.map((part) => names.slice(place(part.from), place(part.to) + 1).length),
    );
    expect(Option.getOrNull(counts)).toEqual([14, 14, 14]);
    expect(Option.getOrNull(Option.map(divisions, (each) => each.scripture.ref))).toBe(
      'Matthew 1:17',
    );
  });

  test('a difference stands at a name of its verse, and the reigns it says are left out lie between that name and the one before', () => {
    const problems = genealogies.flatMap((genealogy) => {
      const names = namesOf(genealogy);
      return genealogy.differs.flatMap((differ) => {
        const index = names.findIndex(
          (each) => each.name === differ.at.name && each.ref === differ.at.ref,
        );
        const label = `${genealogy.id} ${differ.at.name}`;
        const years = yearsOf(names.slice(Math.max(index - 1, 0), index + 1));
        const [before = Infinity, at = -Infinity] = years;
        return [
          ...unless(index > 0, `${label}: no such name`),
          ...differ.omits.flatMap((id) => {
            const from = reignById.get(id)?.from.am ?? Number.NaN;
            return unless(before <= from && from <= at, `${label}: ${id} is not between`);
          }),
        ];
      });
    });
    expect(problems).toEqual([]);
  });
});

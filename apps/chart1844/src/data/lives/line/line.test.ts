import { Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { events } from '../../events/index.ts';
import { CHRIST_AM } from '../axis.ts';
import { axisProblems, present, referenceProblems, unless } from '../check.ts';
import { numbersIn } from '../figures.ts';
import {
  beginsAt,
  birth,
  counting,
  genealogies,
  israel,
  kin,
  lives,
  namesOf,
  reigns,
  rowsApart,
  steps,
  synchronisms,
  undated,
  undatedRuns,
} from '../index.ts';
import { nthYear, workedOn } from './counting.ts';
import { callsign } from './laws.ts';
import { fatherOf, isAnothers, isHisAlone, kingsOf, namesakes, once, tabled } from './namesakes.ts';
import { statedBy } from './notes.ts';
import {
  Birth,
  Counting,
  Genealogy,
  Kin,
  Reign,
  RowApart,
  Synchronism,
  Undated,
  type Named,
} from './schema.ts';

const strict = { onExcessProperty: 'error' } as const;
const printed = Schema.encodeUnknownSync(Schema.fromJsonString(Schema.Unknown));
const stepById = new Map(steps.map((step) => [step.id, step]));
const all = [...reigns, ...israel];
const reignById = new Map(all.map((reign) => [reign.id, reign]));
const eventById = new Map(events.map((event) => [event.id, event]));
const nameForms = new Map<string, RegExp>();
const named = (text: string, name: string) => {
  const form = nameForms.get(name) ?? new RegExp(`(^|[^A-Za-z])${name}(?![A-Za-z])`, 'u');
  nameForms.set(name, form);
  return form.test(text);
};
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
/** The chapter a verse is in. */
const chapterOf = (ref: string) => ref.replace(/:.*$/, '');
const kinById = new Map(kin.map((person) => [person.id, person]));
/** Every way the persons called by a name are called, or the name alone where the list of kin has no such person. */
const calledAs = once((name: string): ReadonlyArray<string> => [
  name,
  ...kin.filter((person) => person.called.includes(name)).flatMap((person) => person.called),
]);
/** Each father and son of a genealogy as its verses run: from father to son in Matthew, from son to father in Luke. */
const pairsOf = once((genealogy: Genealogy) => {
  const names = namesOf(genealogy);
  return names.slice(1).flatMap((after, index) =>
    names.slice(index, index + 1).map((before) => {
      if (genealogy.id === 'luke') return { father: after, son: before };
      return { father: before, son: after };
    }),
  );
});
const who = (each: Named) => each.is ?? each.name;
/** Each father and son of a genealogy, with the fathers another book gives the son in his place, and the pairs of the other gospel that give the son another father or the father another son. */
const pairsAgainst = once((genealogy: Genealogy) => {
  const other = genealogies.filter((each) => each.id !== genealogy.id).flatMap(pairsOf);
  return pairsOf(genealogy).map(({ father, son }) => ({
    father,
    son,
    fathers: (kinById.get(son.is ?? '')?.fathers ?? []).filter(
      (each) => !calledAs(each).includes(father.name),
    ),
    pairs: other.filter(
      (pair) =>
        (son.is && pair.son.is === son.is && who(pair.father) !== who(father)) ||
        (father.is && pair.father.is === father.is && who(pair.son) !== who(son)),
    ),
  }));
});
type Differ = Genealogy['differs'][number];
const isPair = (differ: Differ, pair: { readonly father: Named; readonly son: Named }) =>
  pair.father.name === differ.father && pair.son.name === differ.son;
/** The book a verse is in, without the number before it. */
const bookOf = (ref: string) => ref.replace(/^\d /, '').replace(/ \d.*$/, '');
const GOSPELS = genealogies.map((genealogy) => genealogy.by);
/** The verses of an entry from any book but the two gospels. */
const otherBooks = (differ: Differ) =>
  differ.scriptures.filter((each) => !GOSPELS.includes(bookOf(each.ref)));
const fatherForms = new Map<string, ReadonlyArray<RegExp>>();
/** Every father a verse can be read as giving a person: "Y, X his son", "the sons of Y; X", "Y begat X" and "X the son of Y". */
const fathersIn = (text: string, name: string): ReadonlyArray<string> => {
  if (!text.includes(name)) return [];
  const forms =
    fatherForms.get(name) ??
    [
      `([A-Z][A-Za-z]+)(?: his son)?, ${name} his son`,
      `sons of ([A-Z][A-Za-z]+)[^.]*?(?<![A-Za-z])${name}(?![A-Za-z])`,
      `([A-Z][A-Za-z]+) (?:lived [^.:;]*? )?begat ${name}(?![A-Za-z])`,
      `(?<![A-Za-z])${name}(?: \\[was\\])? the son of ([A-Z][A-Za-z]+)`,
    ].map((form) => new RegExp(form, 'gu'));
  fatherForms.set(name, forms);
  return forms.flatMap((form) => [...text.matchAll(form)].map((match) => match[1] ?? ''));
};
/** Whether a book has a man as the father of another: a gospel by its own list, any other by the verses the entry quotes from it. */
const bookHas = (differ: Differ, book: string, father: string, son: string) => {
  const fathers = calledAs(father);
  const sons = calledAs(son);
  const verses = otherBooks(differ).filter((verse) => bookOf(verse.ref) === book);
  return (
    genealogies.some(
      (each) =>
        each.by === book &&
        pairsOf(each).some(
          (pair) =>
            calledAs(pair.father.name).includes(father) && calledAs(pair.son.name).includes(son),
        ),
    ) ||
    [...verses.map((each) => each.text), verses.map((each) => each.text).join(' ')].some(
      (text, index) =>
        sons.some(
          (name) =>
            (index < verses.length &&
              fathersIn(text, name).some((each) => fathers.includes(each))) ||
            fathers.some((each) => text.includes(`${each} his son, ${name} his son`)),
        ),
    )
  );
};
/** Each father and son a note states: "S the son of F", "S for the son of F", "S is the son of F", "has F beget S" and "from F by S", "him" being the son of the entry. */
const statedIn = (note: string, son: string) =>
  [
    /(\p{L}+) (?:for |is )?(?:the|a) son of (\p{Lu}\p{L}+)/gu,
    /has (?<father>\p{Lu}\p{L}+) beget (?<son>\p{L}+)/gu,
    /from (?<father>\p{Lu}\p{L}+) (?:by|to) (?<son>\p{Lu}\p{L}+)/gu,
  ].flatMap((form) =>
    [...note.matchAll(form)].map((match) => ({
      father: match.groups?.['father'] ?? match[2] ?? '',
      son: (match.groups?.['son'] ?? match[1] ?? '').replace(/^him$/, son),
    })),
  );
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
      ...kin.filter((each) => Schema.decodeExit(Kin, strict)(each)._tag === 'Failure'),
      ...[counting].filter((each) => Schema.decodeExit(Counting, strict)(each)._tag === 'Failure'),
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
          nthYear(of.from.am, each.nth) === each.gives.am,
          `${each.id}: year ${each.nth} from ${of.from.am} != ${each.gives.am}`,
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

  test('the counting rule is shown on a synchronism the record follows', () => {
    const shown = synchronisms.filter((each) => each.id === counting.shownOn && !each.differs);
    expect(shown).toHaveLength(1);
  });

  test('the counting sentence, worked by its own words, gives the year of every synchronism', () => {
    const said =
      /^The first year of a reign is the year it begins, so the Nth year is the year it begins((?: [+-] (?:N|\d+))+)\. /.exec(
        counting.rule,
      );
    const terms = (said?.[1] ?? '').match(/[+-] \w+/g) ?? [];
    expect(terms.filter((term) => term.endsWith('N'))).toEqual(['+ N']);
    const worked = (begins: number, nth: number) =>
      terms.reduce(
        (sum, term) => sum + Number(term.replace('N', String(nth)).replace(' ', '')),
        begins,
      );
    const problems = synchronisms.flatMap((each) => {
      const begins = reignById.get(each.of)?.from.am ?? Number.NaN;
      return unless(
        worked(begins, each.nth) === each.gives.am,
        `${each.id}: the sentence gives ${worked(begins, each.nth)}, the record ${each.gives.am}`,
      );
    });
    expect(problems).toEqual([]);
    expect([worked(3171, 1), worked(3171, 18)]).toEqual([3171, 3188]);
  });

  test('the counting sentence gives the years between Amaziah and Azariah that its two verses and the table give', () => {
    const [, proof = ''] = counting.rule.split('. Counted so, ');
    expect(proof).toStartWith('2 Kings 14:23 and 15:1 give the same ');
    const second = synchronisms.find((each) => each.scripture.ref === '2 Kings 15:1');
    const between = (second?.gives.am ?? Number.NaN) - (reignById.get('reign-amaziah')?.to.am ?? 0);
    expect(numbersIn(proof.replace(/\d+:\d+|2 Kings/g, '')).map((each) => each.value)).toEqual([
      between,
    ]);
    expect(stepById.get('row-interregnum')?.years).toBe(between);
  });

  test('the worked example prints the sum the sentence states, and the year its synchronism gives', () => {
    const shown = synchronisms.filter((each) => each.id === counting.shownOn);
    expect(shown.map((each) => workedOn(each, reignById.get(each.of)?.from.am ?? 0))).toEqual([
      'begins in A.M. 3171, and year 18 of his reign is 3171 + 18 - 1 = A.M. 3188',
    ]);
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

  test('where two kings share a name, or a king has two, every verse of a tie is one the table gives to the king he is tied to, by words the tie quotes where it speaks of a namesake too, and one verse is his and no namesake’s', () => {
    const problems = undated.flatMap((person) =>
      person.under.flatMap((tie) =>
        all
          .filter((reign) => reign.id === tie.reign && tabled.has(reign.id))
          .flatMap((reign) => {
            const label = `${person.id} under ${tie.reign}`;
            return [
              ...unless(
                tie.scriptures.some((each) => isHisAlone(each.ref, reign)),
                `${label}: which ${tie.as} is not said`,
              ),
              ...tie.scriptures.flatMap(({ ref, text }) =>
                Option.match(kingsOf(ref), {
                  onNone: () => [`${label}: ${ref} is not in the table`],
                  onSome: (kings) => {
                    const his = kings.find((king) => king.reign === tie.reign);
                    if (!his)
                      return [`${label}: ${ref} speaks of ${kings.map((king) => king.reign)}`];
                    return unless(
                      text.includes(his.named) ||
                        !namesakes(reign).some((other) =>
                          kings.some((king) => king.reign === other.id),
                        ),
                      `${label}: ${ref} is quoted without "${his.named}"`,
                    );
                  },
                }),
              ),
            ];
          }),
      ),
    );
    expect(problems).toEqual([]);
  });

  test('a verse that dates one king by another is of both of them, and of no namesake of either', () => {
    const problems = synchronisms.flatMap((each) => {
      const both = all.filter((reign) => [each.of, each.begins].includes(reign.id));
      const others = both.flatMap(namesakes).filter((reign) => !both.includes(reign));
      return [
        ...both.filter((reign) => isAnothers(each.scripture.ref, reign)),
        ...both.filter(
          (reign) =>
            tabled.has(reign.id) &&
            !Option.getOrElse(kingsOf(each.scripture.ref), () => []).some(
              (king) => king.reign === reign.id,
            ),
        ),
        ...others.filter((reign) => isHisAlone(each.scripture.ref, reign)),
      ].map((reign) => `${each.scripture.ref}: ${reign.id}`);
    });
    expect(problems).toEqual([]);
  });

  test('a verse that names the person stands in one chapter with a verse that names the king, and no namesake of his', () => {
    const problems = undated.flatMap((person) =>
      person.under.flatMap((tie) => {
        const ofPerson = [...person.under.flatMap((each) => each.scriptures), ...person.scriptures]
          .filter((each) => named(each.text, callsign(person)))
          .map((each) => chapterOf(each.ref));
        const shared = all.filter(
          (reign) =>
            reign.id === tie.reign && reign.kind !== 'oppression' && namesakes(reign).length > 0,
        );
        const ofKing = tie.scriptures.filter(
          (each) =>
            (shared.length === 0 && named(each.text, tie.as)) ||
            shared.some((reign) => isHisAlone(each.ref, reign)),
        );
        return unless(
          ofKing.some((each) => ofPerson.includes(chapterOf(each.ref))),
          `${person.id}: ${tie.as} is in no chapter that names ${callsign(person)}`,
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
            .filter((key) => !['name', 'is', 'person'].includes(key))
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

  test('a note may open with its book, by a capital "In" as by a small one', () => {
    const entry = { father: 'Heli', son: 'Joseph' };
    const read = (note: string) => statedBy(note, 'Luke', entry);
    expect(read('In Luke Joseph is the son of Heli.')).toEqual([
      { as: 'pair', book: 'Luke', father: 'Heli', son: 'Joseph' },
    ]);
    expect(read('In Luke Joseph is the son of Heli.')).toEqual(
      read('in Luke Joseph is the son of Heli.'),
    );
  });

  test('a linked name is a record with a year, and the years run down in Matthew and back in Luke', () => {
    const [down = [], back = []] = genealogies.map((genealogy) => yearsOf(namesOf(genealogy)));
    expect([...down, ...back].filter((am) => am < 0)).toEqual([]);
    expect(down).toEqual(down.toSorted((a, b) => a - b));
    expect(back).toEqual(back.toSorted((a, b) => b - a));
    expect([down.length, back.length]).toEqual([19, 24]);
  });

  test('each of the kin is called so by his verse, which names a father it gives him', () => {
    const problems = kin.flatMap((person) => {
      const text = person.scriptures.map((each) => each.text).join(' ');
      return [
        ...unless(
          person.scriptures.length === 0 || named(text, person.called[0] ?? ''),
          `${person.id}: ${person.called[0]} is not in his verse`,
        ),
        ...person.fathers
          .filter((father) => !named(text, father))
          .map((father) => `${person.id}: ${father} is not in his verse`),
        ...unless(
          person.fathers.length > 0 === person.scriptures.length > 0,
          `${person.id}: a father with no verse, or a verse with no father`,
        ),
      ];
    });
    expect(problems).toEqual([]);
  });

  test('a linked name is the same person as its record: a name he is called by, and a father his verse gives him', () => {
    const problems = genealogies.flatMap((genealogy) =>
      namesOf(genealogy).flatMap((each) => {
        const person = kinById.get(each.is ?? '');
        const label = `${genealogy.id} ${each.name}`;
        if (!person)
          return unless(!each.person && !each.is, `${label}: linked, and not in the list of kin`);
        const record = [
          ...lives.map((life) => ({
            id: `life:${life.id}`,
            name: life.name,
            father: Option.fromUndefinedOr(lives.find((other) => other.id === life.father)?.name),
          })),
          ...all.map((reign) => ({
            id: `reign:${reign.id}`,
            name: reign.name,
            father: fatherOf(reign),
          })),
          { id: `birth:${birth.id}`, name: birth.name, father: Option.none<string>() },
        ].filter((one) => each.person && one.id === `${each.person.to}:${each.person.id}`);
        const fathers = person.fathers.flatMap(calledAs);
        return [
          ...unless(person.called.includes(each.name), `${label}: ${person.id} is not called so`),
          ...record.flatMap((one) => [
            ...unless(
              person.called.some((name) => named(one.name, name)),
              `${label}: ${one.id} is not called ${person.called.join(' or ')}`,
            ),
            ...unless(
              Option.match(one.father, {
                onNone: () => fathers.length === 0,
                onSome: (father) => fathers.includes(father),
              }),
              `${label}: ${one.id} has not ${person.fathers.join(' or ')} for a father`,
            ),
          ]),
        ];
      }),
    );
    expect(problems).toEqual([]);
  });

  test('every father and son another verse does not have as father and son is recorded, and no other', () => {
    const problems = genealogies.map((genealogy) => {
      const due = pairsAgainst(genealogy).filter(
        ({ fathers, pairs }) => fathers.length > 0 || pairs.length > 0,
      );
      const recorded = genealogy.differs.map((differ) => `${differ.father} > ${differ.son}`);
      return {
        unrecorded: due
          .map(({ father, son }) => `${father.name} > ${son.name}`)
          .filter((pair) => !recorded.includes(pair)),
        unfounded: genealogy.differs
          .filter(
            (differ) =>
              !due.some(
                ({ father, son }) =>
                  father.name === differ.father &&
                  son.name === differ.son &&
                  [father, son].some(
                    (one) => one.name === differ.at.name && one.ref === differ.at.ref,
                  ),
              ),
          )
          .map((differ) => `${differ.father} > ${differ.son}`),
      };
    });
    expect(problems).toEqual([
      { unrecorded: [], unfounded: [] },
      { unrecorded: [], unfounded: [] },
    ]);
  });

  test('a difference gives the other side by its verse: each father another book has, the other gospel its own pair, and each reign left out', () => {
    const problems = genealogies.flatMap((genealogy) =>
      genealogy.differs.flatMap((differ) => {
        const label = `${genealogy.id} ${differ.father} > ${differ.son}`;
        const texts = otherBooks(differ).map((each) => each.text);
        return [
          ...pairsAgainst(genealogy)
            .filter((pair) => isPair(differ, pair))
            .flatMap(({ son, fathers, pairs }) => [
              ...fathers
                .filter(
                  (father) =>
                    !texts.some(
                      (text) =>
                        named(text, father) && calledAs(son.name).some((name) => named(text, name)),
                    ),
                )
                .map((father) => `${label}: no verse gives ${father}`),
              ...pairs.flatMap((pair) => {
                const text = differ.scriptures
                  .filter((each) => [pair.father.ref, pair.son.ref].includes(each.ref))
                  .map((each) => each.text)
                  .join(' ');
                return unless(
                  named(text, pair.father.name) && named(text, pair.son.name),
                  `${label}: ${pair.son.ref} does not give ${pair.father.name} > ${pair.son.name}`,
                );
              }),
            ]),
          ...differ.omits
            .map((id) => reignById.get(id)?.name ?? id)
            .filter((name) => !texts.some((text) => named(text, name)))
            .map((name) => `${label}: ${name} is left out by no verse`),
        ];
      }),
    );
    expect(problems).toEqual([]);
  });

  test('a difference both gospels stand in rests on the same verses of the other books in both', () => {
    const problems = genealogies.flatMap((genealogy) => {
      const facing = genealogies.filter((each) => each.id !== genealogy.id);
      return genealogy.differs.flatMap((differ) => {
        const mine = pairsAgainst(genealogy).filter((pair) => isPair(differ, pair));
        const theirs = facing.flatMap((other) =>
          other.differs.filter((each) =>
            pairsOf(other).some(
              (pair) =>
                isPair(each, pair) &&
                mine.some(
                  ({ father, son, pairs }) =>
                    (who(pair.father) === who(father) && who(pair.son) === who(son)) ||
                    pairs.some(
                      (one) =>
                        one.father.name === pair.father.name && one.son.name === pair.son.name,
                    ),
                ),
            ),
          ),
        );
        return theirs.flatMap((other) =>
          otherBooks(other)
            .filter((verse) => !otherBooks(differ).some((each) => each.ref === verse.ref))
            .map((verse) => `${genealogy.id} ${differ.father} > ${differ.son}: ${verse.ref}`),
        );
      });
    });
    expect(problems).toEqual([]);
  });

  test("every book a difference's note speaks for is cited, and every person it names stands in the verses", () => {
    const books = new Set(
      genealogies.flatMap((genealogy) =>
        [
          ...genealogy.verses.map((verse) => verse.scripture),
          ...genealogy.differs.flatMap((differ) => differ.scriptures),
        ].map((each) => bookOf(each.ref)),
      ),
    );
    const problems = genealogies.flatMap((genealogy) =>
      genealogy.differs.flatMap((differ) => {
        const cited = [
          ...genealogy.verses
            .map((verse) => verse.scripture)
            .filter((each) => named(each.text, differ.son) || named(each.text, differ.father)),
          ...differ.scriptures,
        ];
        return (differ.note.match(/\p{Lu}\p{L}+/gu) ?? [])
          .filter((name) => name !== 'Miller' && name !== 'In')
          .filter(
            (name) =>
              !cited.some(
                (each) =>
                  (books.has(name) && bookOf(each.ref) === name) ||
                  (!books.has(name) && named(each.text, name)),
              ),
          )
          .map((name) => `${genealogy.id} ${differ.father} > ${differ.son}: ${name}`);
      }),
    );
    expect(problems).toEqual([]);
  });

  test('a note says of each book what its quoted verse says: the father or son it has in place of the entry, or the same pair where it is said to agree', () => {
    const BOOK = /(?<!\p{L})(Matthew|Luke|Genesis|Chronicles|Ezra|Haggai)(?!\p{L})/u;
    const problems = genealogies.flatMap((genealogy) =>
      genealogy.differs.flatMap((differ) => {
        const label = `${genealogy.id} ${differ.father} > ${differ.son}`;
        const mine = pairsAgainst(genealogy).filter((pair) => isPair(differ, pair));
        const parts = differ.note.split(BOOK);
        const sayings = parts
          .map((book, index) => ({
            book,
            said: parts[index + 1] ?? '',
            as: /(?:^|[ ,])as (?:\p{Lu}\p{L}+(?:, | and ))*$/u.test(parts.slice(0, index).join('')),
          }))
          .filter((_, index) => index % 2 === 1);
        const facing = genealogies.filter((each) => each.id !== genealogy.id);
        const has = (book: string, father: string, son: string) =>
          bookHas(differ, book, father, son);
        const others = [
          ...facing.map((each) => ({
            book: each.by,
            names: mine.flatMap(({ father, son, pairs }) =>
              pairs.map((pair) =>
                [pair.father.name, pair.son.name].filter(
                  (name) =>
                    !calledAs(father.name).includes(name) && !calledAs(son.name).includes(name),
                ),
              ),
            ),
          })),
          ...[...new Set(otherBooks(differ).map((verse) => bookOf(verse.ref)))].map((book) => ({
            book,
            names: mine
              .flatMap(({ fathers }) => fathers)
              .filter((father) =>
                differ.scriptures.some(
                  (verse) =>
                    bookOf(verse.ref) === book &&
                    calledAs(differ.son).some((name) =>
                      fathersIn(verse.text, name).includes(father),
                    ),
                ),
              )
              .map((father) => [father]),
          })),
        ].filter((each) => each.names.length > 0);
        return [
          ...others.flatMap(({ book, names }) => {
            const said = sayings.filter((each) => each.book === book);
            const text = said.map((each) => each.said).join(' ');
            return [
              ...names
                .filter((either) => !either.some((name) => named(text, name)))
                .map((either) => `${label}: ${book} is not said to have ${either.join(' or ')}`),
              ...unless(
                !said.some((each) => each.as),
                `${label}: ${book} is said to agree, and does not`,
              ),
            ];
          }),
          ...sayings
            .filter((each) => each.book !== genealogy.by)
            .filter(
              (each) =>
                each.as ||
                /(?<!\p{L})(?:agree|likewise|the same|also|too|alike)/iu.test(each.said) ||
                !others.some((other) => other.book === each.book),
            )
            .filter(({ book, said }) => {
              const absent =
                /neither is among them/.test(said) &&
                otherBooks(differ)
                  .filter((verse) => bookOf(verse.ref) === book)
                  .every((verse) =>
                    [
                      differ.son,
                      ...mine.flatMap(({ pairs }) => pairs.map((pair) => pair.son.name)),
                    ].every((name) => !named(verse.text, name)),
                  );
              return !absent && !has(book, differ.father, differ.son);
            })
            .map(({ book }) => `${label}: ${book} is said to agree, and does not`),
          ...sayings.flatMap(({ book, said }) =>
            statedIn(said, differ.son)
              .filter(({ father, son }) => !has(book, father, son))
              .map(({ father, son }) => `${label}: ${book} has not ${father} > ${son}`),
          ),
          ...unless(
            sayings.some(
              (each) =>
                each.book === genealogy.by &&
                named(each.said, differ.father) &&
                named(each.said, differ.son),
            ),
            `${label}: ${genealogy.by}'s own father and son are not said`,
          ),
        ];
      }),
    );
    expect([...new Set(problems)]).toEqual([]);
  });

  test('a note is read whole, and each father and son it states is what the book it names has', () => {
    const COUNTS = ['', '', 'two', 'three', 'four'];
    const problems = genealogies.flatMap((genealogy) =>
      genealogy.differs.flatMap((differ) => {
        const label = `${genealogy.id} ${differ.father} > ${differ.son}`;
        const versesOf = (book: string) =>
          otherBooks(differ).filter((verse) => bookOf(verse.ref) === book);
        const sons = [
          differ.son,
          ...pairsAgainst(genealogy)
            .filter((pair) => isPair(differ, pair))
            .flatMap(({ pairs }) => pairs.map((pair) => pair.son.name)),
        ];
        const omitted = differ.omits.map((id) => reignById.get(id)?.name ?? id);
        return statedBy(differ.note, genealogy.by, differ).flatMap((stated) => {
          switch (stated.as) {
            case 'pair':
              return unless(
                bookHas(differ, stated.book, stated.father, stated.son),
                `${label}: ${stated.book} has not ${stated.father} > ${stated.son}`,
              );
            case 'before':
              return unless(
                versesOf(stated.book).some((verse) =>
                  calledAs(stated.son).some((name) =>
                    new RegExp(`${stated.first}, ${name}`, 'u').test(verse.text),
                  ),
                ),
                `${label}: ${stated.book} has not ${stated.first} before ${stated.son}`,
              );
            case 'mother':
              return unless(
                otherBooks(differ).some(
                  (verse) =>
                    named(verse.text, stated.son) && verse.text.includes(`of ${stated.mother} `),
                ),
                `${label}: ${stated.mother} is not the mother of ${stated.son}`,
              );
            case 'childless':
              return unless(
                calledAs(differ.father).includes(stated.father) &&
                  versesOf(stated.book).some((verse) =>
                    verse.text.includes(`sons of ${stated.father}`),
                  ) &&
                  versesOf(stated.book).every((verse) =>
                    sons.flatMap(calledAs).every((name) => !named(verse.text, name)),
                  ),
                `${label}: ${stated.book} does not name the children of ${stated.father} without them`,
              );
            case 'fathers':
              return unless(
                stated.fathers.toSorted().join() ===
                  [
                    ...new Set(
                      versesOf(stated.book).flatMap((verse) =>
                        calledAs(differ.son).flatMap((name) => fathersIn(verse.text, name)),
                      ),
                    ),
                  ]
                    .toSorted()
                    .join(),
                `${label}: ${stated.book} cannot be read with ${stated.fathers.join(' or ')}`,
              );
            case 'between':
              return unless(
                (omitted.length === 0 || stated.names.join() === omitted.join()) &&
                  (stated.count === '' || stated.count === COUNTS[stated.names.length]) &&
                  (stated.count === '' || omitted.length > 0),
                `${label}: ${stated.count} between them, ${stated.names.join()} and not ${omitted.join()}`,
              );
            case 'lives':
              return unless(
                lives.some(
                  (life) =>
                    calledAs(differ.son).includes(life.name) &&
                    lives.some(
                      (father) =>
                        father.id === life.father &&
                        bookHas(differ, stated.book, father.name, life.name),
                    ),
                ),
                `${label}: the lives do not follow ${stated.book}`,
              );
            case 'unread':
              return [`${label}: no law reads "${stated.text}"`];
          }
        });
      }),
    );
    expect(problems).toEqual([]);
    const unread = genealogies
      .flatMap((genealogy) => Option.toArray(present(genealogy.divisions)))
      .filter((divisions) =>
        /(?<!\p{L})(?:sons?|fathers?|begat|begets?|begot|child(?:ren)?|born)(?!\p{L})/u.test(
          divisions.note,
        ),
      );
    expect(unread).toEqual([]);
  });

  test('the kin keep every father their verses, or the verses of a difference, can be read as giving', () => {
    const texts = new Set(
      genealogies.flatMap((genealogy) =>
        genealogy.differs.flatMap((differ) => otherBooks(differ).map((each) => each.text)),
      ),
    );
    const problems = kin.flatMap((person) =>
      [person.scriptures.map((each) => each.text).join(' '), ...texts].flatMap((text) =>
        person.called
          .flatMap((name) => fathersIn(text, name))
          .filter((father) => !person.fathers.includes(father))
          .map((father) => `${person.id}: ${father} is not among his fathers`),
      ),
    );
    expect([...new Set(problems)]).toEqual([]);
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

import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Match, Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { loadSources } from '../../corpus.ts';
import { periods } from '../index.ts';
import { CHRIST_AM } from './axis.ts';
import {
  axisProblems,
  edgeOf,
  present,
  quoteProblems,
  scriptureProblems,
  unless,
} from './check.ts';
import { anchors, lives, reigns, rowsApart, steps } from './index.ts';
import { lineQuotes, lineScriptures } from './line/cited.ts';
import { Anchor, Life, Step, type AxisYear } from './schema.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const sources = await Effect.runPromise(loadSources.pipe(Effect.provide(BunServices.layer)));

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

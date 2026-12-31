import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { counted } from './counts.ts';
import { quotationId, quotationOf } from './find.ts';
import { first } from './first.ts';
import { STOP_IDS } from './ids.ts';
import { stops } from './index.ts';
import {
  factsAreInTheirGrounds,
  linesAreTold,
  linkProblems,
  planProblems,
  pointersResolve,
  proseIsPlain,
  quotedWordsAreQuoted,
  sentencesAreGrounded,
  sweepingWordsAreCounted,
  wantsOf,
  wordsStandAlone,
  type Rule,
} from './law.ts';
import { shipped, shippedOf, targetsOf } from './links.ts';
import { long } from './long.ts';
import { middle } from './middle.ts';
import { plans } from './plan.ts';
import { quotationsOf } from './read.ts';
import {
  count,
  label,
  line,
  paragraph,
  part,
  pull,
  said,
  span,
  verse,
  type Block,
  type Ours,
  type Stop,
} from './stop.ts';
import { last } from './to-come.ts';

const stop = Option.getOrThrow(Option.fromUndefinedOr(first[0]));
const [opening] = Option.toArray(stop.opening);

/** The seven times with one more block at its end. */
const withBlock = (block: Block): Stop => ({
  ...stop,
  sections: [...stop.sections, { id: 'planted', heading: label('More'), blocks: [block] }],
});
/** The seven times with one more heading of ours. */
const withOurs = (heading: Ours): Stop => ({
  ...stop,
  sections: [...stop.sections, { id: 'planted', heading, blocks: [] }],
});

/** Every stop by a rule, and the same rule on a stop with a fault planted in it. */
const holds = (rule: Rule, planted: Stop, problem: RegExp) => {
  expect(stops.flatMap(rule)).toEqual([]);
  const found = rule(planted);
  expect(found.length).toBeGreaterThan(0);
  expect(found.join('\n')).toMatch(problem);
};

describe('the law of the stops', () => {
  test('1: every pointer finds what it names', () => {
    holds(pointersResolve, withBlock(line('seven-times', 9)), /no Line 9 of seven-times/);
    expect(pointersResolve(withBlock(pull('dar-1-1-never-was-written'))).length).toBe(1);
    expect(pointersResolve(withBlock(paragraph('2520-nobody', 1))).length).toBe(1);
    expect(pointersResolve(withBlock(paragraph('jubilee-miller', 3)))).toEqual([
      'the-seven-times: 3 quotations of jubilee-miller, which has 2',
    ]);
    expect(pointersResolve({ ...stop, see: ['2520-nobody'] }).length).toBe(1);
    expect(
      pointersResolve(withOurs(said('Miller counts.', part('2520-miller', 'line', 'reach 1844')))),
    ).toEqual(['the-seven-times: no 2520-miller line: reach 1844']);
  });

  test('2: what our words set in quotation marks is in a quotation they rest on', () => {
    const quoted = (words: string) =>
      withOurs(said(`Moses wrote “${words}”`, verse('seven-times', 0, 'Leviticus 26:18')));
    holds(quotedWordsAreQuoted, quoted('punish you ten times'), /punish you ten times/);
    expect(quotedWordsAreQuoted(quoted('punish you seven times more'))).toEqual([]);
  });

  test('3: each sentence of ours has a ground, and a label asserts nothing', () => {
    holds(sentencesAreGrounded, withOurs(said('Miller was a farmer.')), /nothing under: Miller/);
    for (const text of ['Miller at last', 'The end in 1843', 'Three counts'])
      expect(sentencesAreGrounded(withOurs(label(text))).length).toBe(1);
    expect(
      sentencesAreGrounded(
        withOurs(said('He sat down. He wrote it.', part('2520-miller', 'line', '1843'))),
      ),
    ).toEqual(['the-seven-times: two sentences in one: He sat down. He wrote it.']);
  });

  test('4: each number, year and name in our words is in what they rest on', () => {
    const rests = (text: string) => withOurs(said(text, part('2520-miller', 'line', 'reach 1843')));
    holds(factsAreInTheirGrounds, rests('Miller ended them in 1844.'), /1844 is in no ground/);
    expect(factsAreInTheirGrounds(rests('Miller ended them in 1843.'))).toEqual([]);
    expect(factsAreInTheirGrounds(rests('Snow ended them in 1843.'))).toEqual([
      'the-seven-times: Snow is in no ground of: Snow ended them in 1843.',
    ]);
    expect(factsAreInTheirGrounds(rests('The writers end them in 1843.')).join()).toMatch(
      /fewer than two writers/,
    );
  });

  test('5: a number in words is a count that comes to it, and a sweeping word has a count', () => {
    const four = said('Four reckonings of it.', count('reckonings of the seven times', 4));
    holds(sweepingWordsAreCounted, withOurs(four), /comes to 3, not 4/);
    const ground = part('2520-miller', 'line', 'reach 1843');
    expect(sweepingWordsAreCounted(withOurs(said('Two men wrote it.', ground))).length).toBe(1);
    for (const word of ['All', 'Every', 'Each', 'None', 'Only', 'First', 'Last', 'Most'])
      expect(sweepingWordsAreCounted(withOurs(said(`${word} went out.`, ground))).length).toBe(1);
  });

  test('6: no record set in a stop points into the reader’s panel', () => {
    holds(
      wordsStandAlone,
      withBlock(paragraph('seven-times', 0)),
      /points at the panel: \(2520-snow\)/,
    );
  });

  test('7: every line of the story and every event to come has its place in the tour', () => {
    holds(linesAreTold, { ...stop, covered: [] }, /seven-times 2 is told nowhere/);
    expect(
      linesAreTold({
        ...stop,
        covered: stop.covered.map((at) => ({ ...at, by: 'jubilee-miller' })),
      }).length,
    ).toBe(2);
    expect(planProblems(plans)).toEqual([]);
    expect(planProblems(plans.slice(1)).length).toBe(1);
    expect(planProblems(plans.toReversed()).length).toBe(2);
  });

  test('8: our words read at or below the eighth grade', () => {
    const heavy = said(
      'Chronological interpretation necessitated extraordinarily comprehensive investigation of international historiographical documentation.',
    );
    holds(
      proseIsPlain,
      { ...stop, sections: [{ id: 'planted', heading: heavy, blocks: [] }] },
      /grade \d+/,
    );
  });
});

describe('the links of the stops', () => {
  test('every target of a stop is shipped once, and every shipped one still leads somewhere', () => {
    expect(stops.flatMap((each) => linkProblems(each, shippedOf(each.id)))).toEqual([]);
    expect(linkProblems(stop, Option.none()).length).toBe(targetsOf(stop).length - 1);
    const old = { stop: stop.id, ids: [...targetsOf(stop), 'hiram'], moved: [] };
    expect(linkProblems(stop, Option.some(old))).toEqual([
      'the-seven-times: a link to hiram leads nowhere',
    ]);
    const moved = { ...old, moved: [{ from: 'hiram', to: 'edson' }] };
    expect(linkProblems(stop, Option.some(moved))).toEqual([]);
    const twice = { ...stop, sections: [...stop.sections, ...stop.sections.slice(0, 1)] };
    expect(linkProblems(twice, shippedOf(stop.id))).toEqual([
      'the-seven-times: two targets are the-warning',
    ]);
  });

  test('the list of links names only stops of the tour', () => {
    const known: ReadonlyArray<string> = STOP_IDS;
    expect(shipped.map((each) => each.stop).filter((id) => !known.includes(id))).toEqual([]);
  });

  test('a quotation goes by its reference and first four words, or by the name given it', () => {
    const quote = { ref: 'GC88 326.1', text: 'The seventy weeks must therefore commence in 457' };
    expect(quotationId(quote)).toBe('gc88-326-1-the-seventy-weeks-must');
    expect(quotationId(quote, [{ ...quote, id: 'the-weeks-begin' }])).toBe('the-weeks-begin');
    expect(quotationOf('gc88-326-1-no-such-words-there')).toEqual(Option.none());
  });
});

describe('the stops', () => {
  test('each is in one group and stands once', () => {
    const all = [...first, ...middle, ...long, ...last].map((each) => each.id);
    expect(stops.map((each) => each.id).toSorted()).toEqual(all.toSorted());
  });

  test('a stop with no picture or no opening words says what it wants', () => {
    expect(wantsOf(stop)).toEqual(['the-seven-times: no picture']);
    const plate = { _tag: 'Plate', plate: 'baruch', alt: 'Baruch in prison' } as const;
    expect(wantsOf({ ...stop, picture: plate })).toEqual([]);
    expect(wantsOf({ ...stop, picture: plate, opening: Option.none() }).length).toBe(1);
  });

  test('The seven times says what the data says', () => {
    expect(opening?.standfirst.map((sentence) => sentence.text).join(' ')).toBe(
      'A threat in Leviticus, read as a number, made 2520 years. Miller ended them in 1843, Snow in the autumn of 1844, and Edson, in 1856, in 1798. Then the Review let the number go.',
    );
    expect(counted('reckonings of the seven times')).toBe(3);
    expect(stop.facts.map(({ value }) => value)).toContainEqual(span('2520-edson'));
  });

  test('a phrase a record quotes carries the note of the quotation that holds it', () => {
    expect(quotationsOf(paragraph('2520-snow', 6)).slice(0, 2)).toEqual([
      'trmc-august-22-1844-page-2-1-for-677-full-years',
      'hst-april-3-1844-page-69-2-but-there-has-been',
    ]);
  });
});

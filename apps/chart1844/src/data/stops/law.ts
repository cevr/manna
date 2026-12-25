import { Array as Arr, Option, Predicate } from 'effect';

import { story, toCome } from '../index.ts';
import { counted } from './counts.ts';
import {
  chapterOf,
  lineOf,
  partOf,
  quotationOf,
  quotations,
  recordIds,
  recordOf,
  verseOf,
} from './find.ts';
import { gradeOf } from './grade.ts';
import { WORDS_QUOTED } from './ids.ts';
import { numbered, targetsOf, type Shipped } from './links.ts';
import { planOf, type Plan } from './plan.ts';
import { holds, readingOf } from './read.ts';
import type { Block, Ground, Ours, Sentence, Stop } from './stop.ts';

/** Everything wrong with a stop by one rule: a line each, none when it holds. */
export type Rule = (stop: Stop) => ReadonlyArray<string>;

const isOurs = Predicate.or(Predicate.isTagged('Sentence'), Predicate.isTagged('Label'));
const isPeriods = Predicate.or(Predicate.isTagged('Span'), Predicate.isTagged('Reckoner'));
const isSource = Predicate.or(Predicate.isTagged('Quotation'), Predicate.isTagged('Verse'));
const isRecords = Predicate.or(Predicate.isTagged('Paragraph'), Predicate.isTagged('Standing'));

const blocksOf = (stop: Stop): ReadonlyArray<Block> =>
  stop.sections.flatMap((section) => section.blocks);

const opened = (stop: Stop) => Option.toArray(stop.opening);

const inProse = (stop: Stop): ReadonlyArray<Ours> => [
  ...opened(stop).flatMap(({ headline, standfirst, line }) => [headline, ...standfirst, line]),
  ...stop.sections.flatMap(({ heading }) => {
    if (isOurs(heading)) return [heading];
    return [];
  }),
  ...blocksOf(stop).flatMap((block) => {
    if (block._tag === 'Joining') return block.sentences;
    return [];
  }),
];

const inNames = (stop: Stop): ReadonlyArray<Ours> => [
  stop.title,
  ...stop.facts.flatMap(({ name, value }) =>
    [name, value].flatMap((each) => {
      if (isOurs(each)) return [each];
      return [];
    }),
  ),
];

/** Every word of ours in a stop, the fact box included. */
export const oursOf = (stop: Stop): ReadonlyArray<Ours> => [...inProse(stop), ...inNames(stop)];

const sentencesOf = (stop: Stop): ReadonlyArray<Sentence> =>
  oursOf(stop).filter((ours) => ours._tag === 'Sentence');

const unless = (holding: boolean, problem: string): ReadonlyArray<string> =>
  [problem].filter(() => !holding);

/** The words a ground holds, with who says them: none where it points at nothing. */
const wordsOf = (ground: Ground): Option.Option<string> => {
  if (ground._tag === 'Count') return Option.some(String(ground.is));
  if (ground._tag === 'Quotation')
    return Option.map(quotationOf(ground.quotation), ({ by, text }) => `${by}: ${text}`);
  if (ground._tag === 'Verse')
    return Option.map(verseOf(ground), ({ ref, text }) => `${ref}: ${text}`);
  return Option.flatMap(partOf(ground.record, ground.part), (text) =>
    Option.map(
      Option.liftPredicate(ground.words, (words) => words !== '' && text.includes(words)),
      (words) =>
        `${Option.match(recordOf(ground.record), { onNone: () => '', onSome: ({ who }) => who })}: ${words}`,
    ),
  );
};

const nameOf = (ground: Ground): string => {
  if (ground._tag === 'Count') return ground.count;
  if (ground._tag === 'Quotation') return ground.quotation;
  if (ground._tag === 'Verse') return `${ground.ref} in ${ground.chapter} ${String(ground.line)}`;
  return `${ground.record} ${ground.part}: ${ground.words}`;
};

/** A block as a problem names it. */
const pointerOf = (block: Block): string => {
  if (block._tag === 'Joining') return 'joining line';
  if (block._tag === 'Pull') return block.quotation;
  if (isRecords(block)) return `${block._tag} of ${block.record}`;
  return `${block._tag} ${String(block.line)} of ${block.chapter}`;
};

/** The records a stop names outside its body: its facts, its see also, and what covers a line. */
const namedIn = (stop: Stop): ReadonlyArray<string> => [
  ...stop.see,
  ...stop.covered.map(({ by }) => by),
  ...stop.facts.flatMap(({ name, value, opens }) => [
    ...Option.toArray(opens),
    ...[name, value].flatMap((each) => {
      if ('record' in each) return [each.record];
      return [];
    }),
  ]),
  ...stop.sections.flatMap(({ heading }) => {
    if (heading._tag === 'Title') return [heading.record];
    return [];
  }),
];

const chaptersIn = (stop: Stop): ReadonlyArray<string> => [
  stop.chapter,
  ...stop.sections.flatMap(({ heading }) => {
    if (heading._tag === 'Chapter') return [heading.chapter];
    return [];
  }),
];

const factProblems = (stop: Stop): ReadonlyArray<string> =>
  stop.facts.flatMap(({ name, value }) => [
    ...[name, value].flatMap((each) => {
      if (!isPeriods(each)) return [];
      const known = Option.exists(recordOf(each.record), ({ span }) => Option.isSome(span));
      return unless(known, `${stop.id}: ${each.record} is no period`);
    }),
    ...[value].flatMap((each) => {
      if (each._tag !== 'References') return [];
      const held = Option.toArray(recordOf(each.record)).flatMap(({ scriptures }) =>
        scriptures.map(({ ref }) => ref),
      );
      return each.refs
        .filter((ref) => !held.includes(ref))
        .map((ref) => `${stop.id}: ${each.record} does not rest on ${ref}`);
    }),
  ]);

/** The paragraphs that ask for more of a record's quotations than it has. */
const overAsked = (stop: Stop): ReadonlyArray<string> =>
  blocksOf(stop).flatMap((block) => {
    if (block._tag !== 'Paragraph') return [];
    return Option.toArray(recordOf(block.record))
      .filter(({ quotes }) => block.quotations > quotes.length)
      .map(
        ({ quotes }) =>
          `${stop.id}: ${String(block.quotations)} quotations of ${block.record}, which has ${String(quotes.length)}`,
      );
  });

/** Rule 1: every pointer finds what it names, a ground's words among them, no paragraph asks for more quotations than its record has, and no quotation id means two. */
export const pointersResolve: Rule = (stop) => [
  ...blocksOf(stop)
    .filter((block) => !holds(block))
    .map((block) => `${stop.id}: no ${pointerOf(block)}`),
  ...overAsked(stop),
  ...numbered(stop)
    .filter((id) => Option.isNone(quotationOf(id)))
    .map((id) => `${stop.id}: ${id} names no quotation, or two`),
  ...sentencesOf(stop).flatMap((ours) =>
    ours.grounds
      .filter((ground) => Option.isNone(wordsOf(ground)))
      .map((ground) => `${stop.id}: no ${nameOf(ground)}`),
  ),
  ...namedIn(stop)
    .filter((id) => Option.isNone(recordOf(id)))
    .map((id) => `${stop.id}: no record ${id}`),
  ...chaptersIn(stop)
    .filter((id) => Option.isNone(chapterOf(id)))
    .map((id) => `${stop.id}: no chapter ${id}`),
  ...factProblems(stop),
];

const straight = (text: string) => text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');

const groundsOf = (ours: Sentence) =>
  ours.grounds.flatMap((ground) => Option.toArray(wordsOf(ground)));

/** Rule 2: what our words set in quotation marks stands in a quotation or verse they rest on. */
export const quotedWordsAreQuoted: Rule = (stop) =>
  oursOf(stop).flatMap((ours) => {
    const quoted = [...straight(ours.text).matchAll(/"([^"]+)"/g)].map(([, words = '']) => words);
    const held = [ours]
      .filter((each) => each._tag === 'Sentence')
      .flatMap((each) => groundsOf({ ...each, grounds: each.grounds.filter(isSource) }))
      .map(straight);
    return quoted
      .filter((words) => !held.some((text) => text.includes(words.replace(/[.,;]$/, ''))))
      .map((words) => `${stop.id}: "${words}" is in no ground of: ${ours.text}`);
  });

const COMMON = new Set(['The', 'And', 'In', 'On', 'Of', 'To', 'A', 'An', 'By', 'From', 'With']);

/** The names of those the data quotes, by which a sentence may begin. */
const writers: ReadonlySet<string> = new Set(
  quotations
    .flatMap(({ by }) => by.match(/\b[A-Z][a-z]+\b/g) ?? [])
    .filter((word) => !COMMON.has(word)),
);

/** The proper names of a sentence: each word with a capital inside it, and its first word where that is a writer's. */
const namesIn = (text: string): ReadonlyArray<string> =>
  [...text.matchAll(/\b[A-Z][a-z]+\b/g)]
    .filter((match) => match.index > 0 || writers.has(match[0]))
    .map(([name]) => name);

const numbersIn = (text: string): ReadonlyArray<string> =>
  (text.match(/\d[\d,]*/g) ?? []).map((number) => number.replace(/,/g, ''));

const ONES =
  'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
    ' ',
  );
const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const NUMBER_WORDS: ReadonlyMap<string, number> = new Map([
  ...ONES.map((word, at) => [word, at + 1] as const),
  ...TENS.flatMap((ten, at) => [
    [ten, (at + 2) * 10] as const,
    ...ONES.slice(0, 9).map((one, by) => [`${ten}-${one}`, (at + 2) * 10 + by + 1] as const),
  ]),
  ['hundred', 100],
  ['thousand', 1000],
]);

const spelled = (text: string): ReadonlyArray<number> =>
  (text.toLowerCase().match(/[a-z]+(?:-[a-z]+)?/g) ?? []).flatMap((word) =>
    Option.toArray(Option.fromUndefinedOr(NUMBER_WORDS.get(word))),
  );

const endsWithin = (text: string) =>
  /[.!?]”?\s+[A-Z“]/.test(text.replace(/\b(?:B\.C|A\.D)\./g, ''));

/** Rule 3: each sentence of ours stands alone with a ground, and what has none is a label that asserts nothing. */
export const sentencesAreGrounded: Rule = (stop) =>
  oursOf(stop).flatMap((ours) => {
    if (ours._tag === 'Sentence')
      return [
        ...unless(ours.grounds.length > 0, `${stop.id}: nothing under: ${ours.text}`),
        ...unless(!endsWithin(ours.text), `${stop.id}: two sentences in one: ${ours.text}`),
      ];
    const asserts = [...numbersIn(ours.text), ...spelled(ours.text), ...namesIn(ours.text)];
    return asserts.map((word) => `${stop.id}: a label holds ${String(word)}: ${ours.text}`);
  });

/** Rule 4: each number, year and name in our words is in what they rest on, and "the writers" rests on two. */
export const factsAreInTheirGrounds: Rule = (stop) =>
  sentencesOf(stop).flatMap((ours) => {
    const held = groundsOf(ours);
    const numbers = new Set(held.flatMap(numbersIn));
    const names = new Set(held.flatMap((text) => text.match(/\b[A-Z][a-z]+\b/g) ?? []));
    const saying = new Set(
      ours.grounds.flatMap((ground) => {
        if (ground._tag === 'Quotation')
          return Option.toArray(Option.map(quotationOf(ground.quotation), ({ by }) => by));
        if (ground._tag === 'Part')
          return Option.toArray(Option.map(recordOf(ground.record), ({ who }) => who));
        return [];
      }),
    );
    saying.delete('');
    return [
      ...numbersIn(ours.text)
        .filter((number) => !numbers.has(number))
        .map((number) => `${stop.id}: ${number} is in no ground of: ${ours.text}`),
      ...namesIn(ours.text)
        .filter((name) => !names.has(name))
        .map((name) => `${stop.id}: ${name} is in no ground of: ${ours.text}`),
      ...unless(
        !/\bwriters\b/i.test(ours.text) || saying.size >= 2,
        `${stop.id}: fewer than two writers under: ${ours.text}`,
      ),
    ];
  });

const SWEEPING = /\b(?:all|every|each|none|only|first|last|most)\b/gi;

/** Rule 5: a number in words is a count that comes to it, and "all", "every" or "first" has a count under it, run. */
export const sweepingWordsAreCounted: Rule = (stop) =>
  sentencesOf(stop).flatMap((ours) => {
    const counts = ours.grounds.filter((ground) => ground._tag === 'Count');
    const sweeping = ours.text.match(SWEEPING) ?? [];
    return [
      ...counts
        .filter(({ count, is }) => counted(count) !== is)
        .map(
          ({ count, is }) =>
            `${stop.id}: ${count} comes to ${String(counted(count))}, not ${String(is)}`,
        ),
      ...spelled(ours.text)
        .filter((number) => !counts.some(({ is }) => is === number))
        .map((number) => `${stop.id}: no count comes to ${String(number)} for: ${ours.text}`),
      ...sweeping
        .filter(() => counts.length === 0)
        .map((word) => `${stop.id}: "${word}" has no count in: ${ours.text}`),
    ];
  });

const PANEL = new RegExp(
  `\\((?:see )?(?:${recordIds.join('|')})\\)|(?:see|set out in|of) the questions|questions record`,
  'i',
);

/** Rule 6: no record's words set in a stop point into the reader's panel, which the stop does not have. */
export const wordsStandAlone: Rule = (stop) =>
  blocksOf(stop).flatMap((block) =>
    Option.toArray(readingOf(block))
      .map(({ runs }) => runs.map((run) => run.text).join(''))
      .flatMap((text) => text.match(PANEL)?.slice(0, 1) ?? [])
      .map((pointer) => `${stop.id}: ${pointerOf(block)} points at the panel: ${pointer}`),
  );

const shown = (stop: Stop, chapter: string, line: number) =>
  blocksOf(stop).some(
    (block) => block._tag === 'Line' && block.chapter === chapter && block.line === line,
  );

const tells = (stop: Stop, record: string) =>
  blocksOf(stop).some((block) => isRecords(block) && block.record === record);

/** Rule 7, of a stop: each line it has to tell is set in it, or named with a record it sets that says it. */
export const linesAreTold: Rule = (stop) =>
  planOf(stop.id).chapters.flatMap(({ chapter, lines }) => {
    const length = Option.match(chapterOf(chapter), {
      onNone: () => 0,
      onSome: (at) => at.lines.length,
    });
    const { from, to } = lines ?? { from: 0, to: length };
    return Arr.range(from, to - 1)
      .filter((line) => !shown(stop, chapter, line))
      .filter(
        (line) =>
          !stop.covered.some(
            (at) => at.chapter === chapter && at.line === line && tells(stop, at.by),
          ),
      )
      .map((line) => `${stop.id}: ${chapter} ${String(line)} is told nowhere`);
  });

/** Rule 7, of the tour: every line of the story and every event to come has one stop, in the order the page tells them. */
export const planProblems = (plans: ReadonlyArray<Plan>): ReadonlyArray<string> => {
  const lines = plans.flatMap((plan) =>
    plan.chapters.flatMap(({ chapter, lines: run }) => {
      const length = Option.match(chapterOf(chapter), {
        onNone: () => 0,
        onSome: (at) => at.lines.length,
      });
      const { from, to } = run ?? { from: 0, to: length };
      return Arr.range(from, to - 1).map((line) => `${chapter} ${String(line)}`);
    }),
  );
  const told = story.flatMap((chapter) =>
    chapter.lines.map((_, line) => `${chapter.id} ${String(line)}`),
  );
  const events = plans.flatMap((plan) => plan.events);
  const outOfPlace = (planned: ReadonlyArray<string>, held: ReadonlyArray<string>) =>
    Arr.range(0, Math.max(planned.length, held.length) - 1)
      .filter((at) => planned[at] !== held[at])
      .slice(0, 1)
      .map((at) => `the plan has ${String(planned[at])} where the page tells ${String(held[at])}`);
  return [
    ...outOfPlace(lines, told),
    ...outOfPlace(
      events,
      toCome.map((event) => event.id),
    ),
  ];
};

/** The highest US school grade our words may read at, as the story's own do. */
const HIGHEST_GRADE = 8;

/** Rule 8: our prose in a stop reads at or below the eighth grade. */
export const proseIsPlain: Rule = (stop) => {
  const prose = inProse(stop).map((ours) => ours.text);
  if (prose.length === 0) return [];
  const grade = gradeOf(prose);
  return unless(grade <= HIGHEST_GRADE, `${stop.id}: grade ${grade.toFixed(1)}`);
};

/** What is wrong with a stop's links: two targets of one id, one never shipped, or a shipped one that leads nowhere. */
export const linkProblems = (
  stop: Stop,
  shipped: Option.Option<Shipped>,
): ReadonlyArray<string> => {
  const targets = targetsOf(stop);
  const { ids, moved } = Option.getOrElse(shipped, (): Shipped => ({
    stop: stop.id,
    ids: [],
    moved: [],
  }));
  const leads = (id: string) =>
    targets.includes(id) || moved.some((at) => at.from === id && targets.includes(at.to));
  return [
    ...targets
      .filter((id, at) => targets.indexOf(id) !== at)
      .map((id) => `${stop.id}: two targets are ${id}`),
    ...targets
      .filter((id) => id !== WORDS_QUOTED && !ids.includes(id))
      .map((id) => `${stop.id}: ${id} is not in the list of links`),
    ...ids.filter((id) => !leads(id)).map((id) => `${stop.id}: a link to ${id} leads nowhere`),
  ];
};

/** What a stop still lacks before it can ship: its picture, or the words it opens with. */
export const wantsOf: Rule = (stop) => [
  ...unless(stop.picture._tag === 'Plate', `${stop.id}: no picture`),
  ...unless(Option.isSome(stop.opening), `${stop.id}: no opening words`),
  ...unless(
    Option.isSome(lineOf({ chapter: stop.chapter, line: 0 })),
    `${stop.id}: no description`,
  ),
];

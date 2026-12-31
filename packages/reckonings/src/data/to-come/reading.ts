import { Option } from 'effect';

import type { Bearing, Quote, Relation, ToComeEvent } from '../../schema.ts';
import { plain, type Paragraph } from '../../sources.ts';

/** What the words of order say of two events: that one comes before the other, lies within it, or goes together with it. */
type Kind = 'sequence' | 'within' | 'together';

/** How the event that comes first (f), the words of order (w) and the other event (s) follow one another in print. */
type Print = 'fws' | 'fsw' | 'wfs' | 'wsf' | 'sfw' | 'swf';

/** One use of words of order: what they say, and each order of print in which they say it. */
export interface Use {
  readonly kind: Kind;
  readonly prints: ReadonlyArray<Print>;
}

/** The words of order the law knows, and the words that name an event by the one numbered next after it. */
export interface OrderWords {
  readonly uses: ReadonlyMap<string, ReadonlyArray<Use>>;
  readonly nextAfter: ReadonlyMap<string, string>;
}

const joined = (quotes: ReadonlyArray<Quote>) =>
  quotes.map((quote) => quote.text.toLowerCase()).join(' \n ');

/** Where words stand in the quotations, if they stand there whole and once. */
const placeOf = (quotes: ReadonlyArray<Quote>, words: string) => {
  const text = joined(quotes);
  const at = text.indexOf(words.toLowerCase());
  return Option.some(at).pipe(
    Option.filter(() => at >= 0 && text.indexOf(words.toLowerCase(), at + 1) < 0),
  );
};

const kindOf = (relation: Relation): Option.Option<Kind> => {
  switch (relation) {
    case 'before':
    case 'after':
      return Option.some('sequence');
    case 'during':
      return Option.some('within');
    case 'at the same time':
      return Option.some('together');
    case 'order not stated':
      return Option.none();
  }
};

/** The event a bearing has first, or within the other, and the other. */
const firstAndSecond = (event: string, bearing: Bearing): readonly [string, string] => {
  if (bearing.relation === 'after') return [bearing.event, event];
  return [event, bearing.event];
};

const isNamed = (
  events: ReadonlyArray<ToComeEvent>,
  order: OrderWords,
  id: string,
  words: string,
) =>
  order.nextAfter.get(words.toLowerCase()) === id ||
  events.some((event) => event.id === id && event.names.includes(words));

/** A refcode cut before its last number: the page or letter it is of, and the paragraph's place in it. */
const placeInWork = (quote: Quote): readonly [string, number] => {
  const number = /\d+$/.exec(quote.ref)?.[0] ?? '';
  return [`${quote.work} ${quote.ref.slice(0, quote.ref.length - number.length)}`, Number(number)];
};

/** Whether quotations are one writer's, of one paragraph or of paragraphs that adjoin. */
export const isOnePassage = (by: string, quotes: ReadonlyArray<Quote>) => {
  const places = quotes.map(placeInWork);
  const paragraphs = [...new Set(places.map(([, number]) => number))].toSorted((a, b) => a - b);
  return (
    quotes.length > 0 &&
    quotes.every((quote) => quote.by === by) &&
    new Set(places.map(([page]) => page)).size === 1 &&
    paragraphs.every((number, index) => number === (paragraphs[0] ?? 0) + index)
  );
};

/** A quotation's own words: without the words its writer quotes, whose marks it may open or close outside. */
const withoutQuoted = (text: string) =>
  text.replace(/^[^“”]*”/, ' ').replaceAll(/“[^”]*(?:”|$)/g, ' ');

const isOwnWords = (quotes: ReadonlyArray<Quote>, words: string) =>
  quotes.some((quote) => withoutQuoted(quote.text).toLowerCase().includes(words.toLowerCase()));

/** What is wrong with the words a bearing's order is read from, by the uses `order` gives each word of order. */
const wordsProblems = (
  events: ReadonlyArray<ToComeEvent>,
  event: string,
  bearing: Bearing,
  order: OrderWords,
): ReadonlyArray<string> => {
  const kind = kindOf(bearing.relation);
  const { reading } = bearing;
  if (Option.isNone(kind))
    return ['an order read where none is stated'].filter(() => Boolean(reading));
  if (!reading) return ['no words are named that say it'];
  const [first, second] = firstAndSecond(event, bearing);
  const sides = [reading.first, reading.second] as const;
  const named = (one: string, other: string) =>
    isNamed(events, order, one, sides[0]) && isNamed(events, order, other, sides[1]);
  const isNaming = named(first, second) || (kind.value === 'together' && named(second, first));
  const places = Option.all([
    placeOf(bearing.quotes, reading.first),
    placeOf(bearing.quotes, reading.carries),
    placeOf(bearing.quotes, reading.second),
  ]);
  const uses = order.uses.get(reading.carries.toLowerCase()) ?? [];
  const says = Option.exists(places, ([f, w, s]) => {
    const print = [
      { at: f, is: 'f' },
      { at: w, is: 'w' },
      { at: s, is: 's' },
    ]
      .toSorted((a, b) => a.at - b.at)
      .map((each) => each.is)
      .join('');
    return uses.some(
      (use) => use.kind === kind.value && use.prints.some((allowed) => allowed === print),
    );
  });
  return [
    ...[`“${reading.first}” does not name ${first}, or “${reading.second}” ${second}`].filter(
      () => !isNaming,
    ),
    ...['its words do not each stand once in its quotations'].filter(() => Option.isNone(places)),
    ...[`“${reading.carries}” stands in words quoted from another`].filter(
      () => Option.isSome(places) && !isOwnWords(bearing.quotes, reading.carries),
    ),
    ...[`“${reading.carries}” does not say it`].filter(() => Option.isSome(places) && !says),
  ];
};

/**
 * What is wrong with how one event's bearings rest on their quotations: one drawn from two passages, one with no words
 * of order named, or one whose words name other events or say another order. Of `events` it reads only their names.
 */
export const eventReadingProblems = (
  events: ReadonlyArray<ToComeEvent>,
  event: ToComeEvent,
  order: OrderWords,
): ReadonlyArray<string> =>
  event.bearings.flatMap((bearing) =>
    [
      ...['it rests on more than one passage'].filter(
        () => !isOnePassage(bearing.by, bearing.quotes),
      ),
      ...wordsProblems(events, event.id, bearing, order),
    ].map(
      (problem) => `${event.id} ${bearing.relation} ${bearing.event}, ${bearing.by}: ${problem}`,
    ),
  );

/** What is wrong with how the bearings of every event rest on their quotations. */
export const readingProblems = (
  events: ReadonlyArray<ToComeEvent>,
  order: OrderWords,
): ReadonlyArray<string> => events.flatMap((event) => eventReadingProblems(events, event, order));

/** What is wrong with the other way a bearing's words are read: the same relation again, or words that are not its writer's in its quotations or hold no word of that order. */
export const otherReadingProblems = (
  events: ReadonlyArray<ToComeEvent>,
  order: OrderWords,
): ReadonlyArray<string> =>
  events.flatMap((event) =>
    event.bearings.flatMap((bearing) =>
      Option.match(Option.fromUndefinedOr(bearing.alsoRead), {
        onNone: () => [],
        onSome: ({ relation, words }) => {
          const said = ` ${wordsIn(words).join(' ')} `;
          const kind = kindOf(relation);
          const isOrdered = [...order.uses].some(
            ([each, uses]) =>
              said.includes(` ${wordsIn(each).join(' ')} `) &&
              uses.some((use) => Option.contains(kind, use.kind)),
          );
          return [
            ...['it is read the same way twice'].filter(() => relation === bearing.relation),
            ...[`“${words}” does not stand once in its quotations, in its writer's words`].filter(
              () =>
                Option.isNone(placeOf(bearing.quotes, words)) || !isOwnWords(bearing.quotes, words),
            ),
            ...[`“${words}” holds no word of ${relation}`].filter(() => !isOrdered),
          ].map((problem) => `${event.id}, ${bearing.event}, ${bearing.by}: ${problem}`);
        },
      }),
    ),
  );

/** The pulled sources a bearing's words are read back in: the paragraph a refcode names, and the verses of the King James Version. */
export interface PulledSources {
  readonly paragraph: (work: string, ref: string) => Option.Option<Paragraph>;
  readonly verses: ReadonlyArray<Paragraph>;
}

/** The fewest words in a row, the same as a verse, that are taken as the verse's. */
const VERSE_RUN = 8;

/** Whether the place `at` of a text lies in words it quotes: after a mark that opens and before the one that closes it, either of which may stand outside the text. */
const isQuotedAt = (text: string, at: number) => {
  let depth = 0;
  for (const mark of text.slice(0, at).matchAll(/["“”]/g)) {
    if (mark[0] === '“' || (mark[0] === '"' && depth === 0)) depth += 1;
    else depth = Math.max(0, depth - 1);
  }
  return depth > 0 || /^[^“”]*”/.test(text.slice(at));
};

const placesIn = (text: string, words: string, from = 0): ReadonlyArray<number> => {
  const at = text.indexOf(words, from);
  if (at < 0 || words.length === 0) return [];
  return [at, ...placesIn(text, words, at + 1)];
};

const wordsIn = (text: string): ReadonlyArray<string> =>
  plain(text)
    .toLowerCase()
    .replaceAll(/[[\]]/g, '')
    .match(/[\p{L}\p{N}]+(?:'\p{L}+)*/gu) ?? [];

/** The verse that has the words at the place `at` of a text in a run of eight words or more the same as the text's. */
const verseAt = (
  verses: ReadonlyArray<Paragraph>,
  text: string,
  at: number,
  words: string,
): Option.Option<Paragraph> => {
  const all = wordsIn(text);
  const first = wordsIn(text.slice(0, at)).length;
  const count = wordsIn(words).length;
  const size = Math.max(VERSE_RUN, count);
  const runs = all.flatMap((_, start) => {
    if (start > first || start + size < first + count || start + size > all.length) return [];
    return [` ${all.slice(start, start + size).join(' ')} `];
  });
  return Option.fromUndefinedOr(
    verses.find((verse) => {
      const said = ` ${wordsIn(verse.text).join(' ')} `;
      return runs.some((run) => said.includes(run));
    }),
  );
};

/**
 * The bearings whose words of order are not their writer's own where he wrote them: each quotation is found again in
 * its pulled paragraph, and its words of order may lie neither in what the paragraph quotes nor in a run of a verse.
 */
export const borrowedProblems = (
  events: ReadonlyArray<ToComeEvent>,
  sources: PulledSources,
): ReadonlyArray<string> =>
  events.flatMap((event) =>
    event.bearings.flatMap((bearing) => {
      const carries = plain(bearing.reading?.carries ?? '').toLowerCase();
      const problems = bearing.quotes.flatMap((quote) =>
        Option.match(sources.paragraph(quote.work, quote.ref), {
          onNone: () => [],
          onSome: (paragraph) => {
            const printed = paragraph.text.replaceAll(/\s+/g, ' ').trim();
            const said = plain(quote.text);
            const within = placesIn(said.toLowerCase(), carries);
            return placesIn(plain(printed), said).flatMap((start) =>
              within.flatMap((offset) => [
                ...[`“${carries}” stands in words ${quote.ref} quotes`].filter(() =>
                  isQuotedAt(printed, start + offset),
                ),
                ...Option.match(verseAt(sources.verses, printed, start + offset, carries), {
                  onNone: () => [],
                  onSome: (verse) => [
                    `“${carries}” stands in ${verse.ref}, which ${quote.ref} gives`,
                  ],
                }),
              ]),
            );
          },
        }),
      );
      return problems.map(
        (problem) => `${event.id} ${bearing.relation} ${bearing.event}, ${bearing.by}: ${problem}`,
      );
    }),
  );

/** Whether what a text prints before a place ends a sentence or a clause: a mark of punctuation, or “that”. */
const isClauseStart = (before: string) => /(?:^|[.,;:!?—][”"’')\]]*\s*|\bthat\s+)$/i.test(before);

/**
 * The bearings read from a relative clause whose quotations are cut inside what the clause hangs on. Back from “which”,
 * they must join without a gap, a page number aside, to the start of a clause, so that no cut gives “which” another thing to speak of.
 */
export const cutProblems = (
  events: ReadonlyArray<ToComeEvent>,
  sources: PulledSources,
): ReadonlyArray<string> =>
  events.flatMap((event) =>
    event.bearings
      .filter((bearing) => /^which\b/i.test(bearing.reading?.carries ?? ''))
      .flatMap((bearing) => {
        const carries = plain(bearing.reading?.carries ?? '').toLowerCase();
        return bearing.quotes
          .filter((quote) => plain(quote.text).toLowerCase().includes(carries))
          .flatMap((quote) =>
            Option.match(sources.paragraph(quote.work, quote.ref), {
              onNone: () => [],
              onSome: (paragraph) => {
                const printed = plain(paragraph.text);
                const starts = bearing.quotes
                  .filter((each) => each.work === quote.work && each.ref === quote.ref)
                  .flatMap((each) => {
                    const text = plain(each.text);
                    const at = printed.indexOf(text);
                    return [{ at, end: at + text.length }];
                  });
                const clause = printed.toLowerCase().indexOf(carries);
                const from = starts
                  .toSorted((a, b) => b.at - a.at)
                  .reduce((at, each) => {
                    if (each.at < at && /^\s*\d*\s*$/.test(printed.slice(each.end, at)))
                      return each.at;
                    if (each.at < at && each.end > at) return each.at;
                    return at;
                  }, clause);
                if (from < clause && isClauseStart(printed.slice(0, from))) return [];
                return [
                  `${event.id}, ${bearing.event}, ${quote.ref}: cut inside what “${carries}” hangs on`,
                ];
              },
            }),
          );
      }),
  );

/**
 * The passages the bearings between two events are drawn from that name a third event in their paragraph, by any name the
 * data has for it. That a pair's texts do not name an event may be said only where this is empty.
 */
export const passagesNaming = (
  events: ReadonlyArray<ToComeEvent>,
  sources: PulledSources,
  [first, second]: readonly [string, string],
  third: string,
): ReadonlyArray<string> => {
  const names = events
    .filter((event) => event.id === third)
    .flatMap((event) => event.names)
    .map((name) => ` ${wordsIn(name).join(' ')} `);
  const quotes = events
    .flatMap((event) => event.bearings.map((bearing) => ({ ...bearing, from: event.id })))
    .filter(
      (bearing) =>
        (bearing.from === first && bearing.event === second) ||
        (bearing.from === second && bearing.event === first),
    )
    .flatMap((bearing) => bearing.quotes);
  return [
    ...new Set(
      quotes
        .filter((quote) => {
          const paragraph = Option.match(sources.paragraph(quote.work, quote.ref), {
            onNone: () => '',
            onSome: (found) => found.text,
          });
          const said = ` ${wordsIn(`${quote.text} ${paragraph}`).join(' ')} `;
          return names.some((name) => said.includes(name));
        })
        .map((quote) => quote.ref),
    ),
  ];
};

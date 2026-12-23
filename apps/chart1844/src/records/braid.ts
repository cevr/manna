import { Array as Arr, Option } from 'effect';

import type { LineId, Relation, ToComeEvent } from '../schema.ts';
import { boxName, KNOTS, midSentence, STRANDS } from './braid-names.ts';
import { braidOrder } from './braid-order.ts';
import type { BoxAt, Rows as RowSpan } from './drawn-types.ts';

/** Where a strand starts, before the first event: the rule at 1844. */
export const ROOT = '1844';

const ROOT_X = 76;
const LABELS = 170;
const COLUMN_GAP = 56;
const STAGE_GAP = 48;
const FAN = 92;
const ROW_GAP = 10;
const PAD = 14;
const ROOTS_APART = 100;
const KNOT_HALF = 42;
const KNOT_CLEAR = 10;
const PASS_HEIGHT = 26;
const LANE = 14;
const PORT = 8;
const THREAD_BELOW = 14;
const NAME = { size: 7.7, line: 19 } as const;
const SMALL = { size: 6.1, line: 17 } as const;
const PLAIN_WIDTH = 158;
const TOLD_WIDTH = 204;
const NOTE_WIDTH = 460;
const WORDS_WIDTH = 640;

/** A run of a strand from one place it passes to the next: level, one curve, level again. */
export interface Link {
  readonly line: LineId;
  readonly from: string;
  readonly to: string;
  readonly x0: number;
  readonly y0: number;
  readonly bend: readonly [number, number];
  readonly x1: number;
  readonly y1: number;
}

/** An event as the braid places it: its box across the desk, its row down the phone, and what its box says of the order. */
export interface Placed {
  readonly id: string;
  readonly name: string;
  readonly lines: ReadonlyArray<LineId>;
  /** The events the pioneers place differently against it, a knot first. */
  readonly differs: ReadonlyArray<string>;
  /** Whether it is a bar: beside the events the bearings have within it, as far as they reach or on to an event they set it before, and beside no other. */
  readonly holds: boolean;
  /** The rows down a phone its bar stands beside, broken at each event not within it. */
  readonly runs: ReadonlyArray<RowSpan>;
  /** Which of the bars beside the rows down a phone is its own, if it has one. */
  readonly slot: number;
  /** Whether its strand passes a knot by, since no order between the two is stated. */
  readonly passes: boolean;
  readonly note: string;
  readonly box: BoxAt;
  /** How wide its name stands at the head of its box, which may run on past it. */
  readonly head: number;
  readonly noteBox: Option.Option<BoxAt>;
  readonly askedBox: Option.Option<BoxAt>;
  readonly row: number;
}

/** Events side by side, with what the bearings say of them, in a frame. */
export interface Group {
  readonly ids: ReadonlyArray<string>;
  readonly words: string;
  readonly frame: BoxAt;
  readonly wordsBox: BoxAt;
  readonly row: number;
  readonly to: number;
}

/** A knot: where the strands that join it meet. */
export interface Knot {
  readonly event: string;
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly nameY: number;
  readonly row: number;
  readonly joins: ReadonlyArray<LineId>;
}

/** What joins an event to a knot the pioneers place it differently against: level from its box, then down to the knot's. */
export interface Thread {
  readonly from: string;
  readonly to: string;
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

export interface Braid {
  readonly width: number;
  readonly height: number;
  readonly rows: number;
  readonly roots: ReadonlyArray<{ readonly line: LineId; readonly y: number }>;
  readonly events: ReadonlyArray<Placed>;
  readonly groups: ReadonlyArray<Group>;
  readonly knots: ReadonlyArray<Knot>;
  readonly links: ReadonlyArray<Link>;
  readonly threads: ReadonlyArray<Thread>;
}

type Order = ReturnType<typeof braidOrder>;

/** How many lines `text` wraps to in a box `width` wide, by a letter's width that errs wide. */
const linesOf = (text: string, width: number, letter: number): number =>
  text.split(' ').reduce(
    (at, word) => {
      const wide = word.length * letter;
      if (at.used > 0 && at.used + letter + wide > width)
        return { lines: at.lines + 1, used: wide };
      return { lines: at.lines, used: at.used + letter + wide };
    },
    { lines: 1, used: 0 },
  ).lines;

const heightOf = (text: string, width: number, set: { size: number; line: number }) =>
  linesOf(text, width, set.size) * set.line;

const sum = (numbers: ReadonlyArray<number>) => numbers.reduce((total, each) => total + each, 0);
const greatest = (numbers: ReadonlyArray<number>) => Math.max(0, ...numbers);
const byOrder = (a: ToComeEvent, b: ToComeEvent) => a.order - b.order || a.id.localeCompare(b.id);
const linesIn = (event: ToComeEvent) => event.lines.map((each) => each.line);

/**
 * The events cut into groups that follow one another: every event of one group opens before every
 * event of the next, holds none of them within it and has no order to one that the pioneers differ on, and
 * no group can be cut so again.
 */
const seriesOf = (
  events: ReadonlyArray<ToComeEvent>,
  order: Order,
): ReadonlyArray<ReadonlyArray<ToComeEvent>> => {
  const apart = (a: ReadonlyArray<ToComeEvent>, b: ReadonlyArray<ToComeEvent>) =>
    a.every((x) =>
      b.every(
        (y) =>
          order.opensFirst(x.id, y.id) && !order.within(y.id, x.id) && !order.differ(x.id, y.id),
      ),
    );
  const settle = (
    groups: ReadonlyArray<ReadonlyArray<ToComeEvent>>,
  ): ReadonlyArray<ReadonlyArray<ToComeEvent>> => {
    const tangled = Arr.findFirst(groups, (a) =>
      Option.map(
        Arr.findFirst(groups, (b) => a !== b && !apart(a, b) && !apart(b, a)),
        (b) => [a, b] as const,
      ),
    );
    return Option.match(tangled, {
      onNone: () => groups,
      onSome: ([a, b]) =>
        settle([...groups.filter((each) => each !== a && each !== b), [...a, ...b]]),
    });
  };
  return settle(events.map((event) => [event]))
    .map((group) => group.toSorted(byOrder))
    .toSorted((a, b) => Number(apart(b, a)) * 2 - 1);
};

/** What an event is to the braid: its name, what differs on it, its box's size, and the knot it passes by if it passes one. */
interface Card {
  readonly event: ToComeEvent;
  readonly id: string;
  readonly name: string;
  readonly lines: ReadonlyArray<LineId>;
  readonly differs: ReadonlyArray<string>;
  readonly passes: Option.Option<string>;
  /** Every event within it, and within those. */
  readonly holds: ReadonlyArray<string>;
  readonly width: number;
  readonly height: number;
  readonly asked: { readonly w: number; readonly h: number };
}

/** A part of the braid from left to right: events in columns, or a knot. */
interface Stage {
  readonly kind: 'stage';
  readonly group: ReadonlyArray<string>;
  readonly cards: ReadonlyArray<Card>;
  readonly over: ReadonlySet<string>;
  readonly level: ReadonlyMap<string, number>;
  readonly columns: ReadonlyArray<number>;
}
interface Tie {
  readonly kind: 'knot';
  readonly group: ReadonlyArray<string>;
  readonly name: string;
  readonly card: Card;
  readonly beside: ReadonlyArray<Card>;
  readonly under: ReadonlyArray<Card>;
  readonly half: number;
}
type Part = Stage | Tie;

/** A part with its place across: what it fills, and the gap before it, where strands bend. */
interface Across {
  readonly part: Part;
  readonly gap: readonly [number, number];
  readonly left: number;
  readonly right: number;
}

const maximal = (cards: ReadonlyArray<Card>, order: Order) =>
  cards.filter((a) => !cards.some((b) => order.before(a.id, b.id)));

const askedSize = (asked: ReadonlyArray<string>) => {
  if (asked.length === 0) return { w: 0, h: 0 };
  return {
    w: TOLD_WIDTH,
    h: 40 + sum(asked.map((question) => heightOf(question, TOLD_WIDTH - 24, SMALL) + 8)),
  };
};

/** How a red line under a name begins, before the events the pioneers place differently. */
export const DIFFER = 'the pioneers differ: ';

const cardsOf = (
  events: ReadonlyArray<ToComeEvent>,
  order: Order,
  asked: (id: string) => ReadonlyArray<string>,
): ReadonlyArray<Card> => {
  const isKnot = (id: string) => KNOTS.some((knot) => knot.event === id);
  const unplaced = (a: string, b: string) =>
    a !== b &&
    !order.opensFirst(a, b) &&
    !order.opensFirst(b, a) &&
    !order.differ(a, b) &&
    !order.together(a, b);
  return events.map((event) => {
    const { id } = event;
    const name = boxName(event);
    const differs = events
      .filter((other) => other.id !== id && order.differ(id, other.id))
      .toSorted((a, b) => Number(isKnot(b.id)) - Number(isKnot(a.id)))
      .map((other) => midSentence(boxName(other)));
    const questions = askedSize(asked(id));
    const told = differs.length + questions.w > 0;
    const width = [PLAIN_WIDTH, TOLD_WIDTH][Number(told)] ?? PLAIN_WIDTH;
    const measure = width - 20;
    const red = differs
      .slice(0, 1)
      .map(() => heightOf(DIFFER + differs.join(', '), measure, SMALL) + 2);
    return {
      event,
      id,
      name,
      lines: STRANDS.map(({ line }) => line).filter((line) => linesIn(event).includes(line)),
      differs,
      passes: Option.map(
        Arr.findFirst(
          KNOTS,
          (knot) => events.some((each) => each.id === knot.event) && unplaced(id, knot.event),
        ),
        (knot) => knot.event,
      ),
      holds: events.filter((other) => order.within(other.id, id)).map((other) => other.id),
      width,
      height: Math.max(40, 14 + heightOf(name, measure, NAME) + sum(red)),
      asked: questions,
    };
  });
};

/**
 * Whether one event of a stage stands in a column left of another: it opens first, or a bar would
 * else lie beside an event not within its holder. What lies within a holder stands before what comes
 * after it, and an event with no order to a holder stands before the holder begins.
 */
const leftOf =
  (group: ReadonlyArray<Card>, order: Order) =>
  (a: Card, b: Card): boolean => {
    if (order.opensFirst(a.id, b.id)) return true;
    if (order.opensFirst(b.id, a.id)) return false;
    const clear = b.holds.length > 0 && !order.inside(a.id, b.id);
    return (
      clear ||
      group.some(
        (holder) =>
          holder.holds.length > 0 &&
          order.inside(a.id, holder.id) &&
          order.opensFirst(holder.id, b.id) &&
          !order.inside(b.id, holder.id),
      )
    );
  };

const stageOf = (
  group: ReadonlyArray<Card>,
  ids: ReadonlyArray<string>,
  cards: ReadonlyArray<Card>,
  over: ReadonlySet<string>,
  order: Order,
): ReadonlyArray<Stage> => {
  if (cards.length === 0) return [];
  const isLeft = leftOf(group, order);
  const lefts = cards.map((card) => ({
    id: card.id,
    before: cards.filter((other) => other !== card && isLeft(other, card)).map(({ id }) => id),
  }));
  const level = cards.reduce<ReadonlyMap<string, number>>(
    (at) =>
      new Map(
        lefts.map(({ id, before }) => [
          id,
          greatest(before.map((each) => (at.get(each) ?? 0) + 1)),
        ]),
      ),
    new Map(),
  );
  const columns = Array.from({ length: greatest([...level.values()]) + 1 }, (_, at) =>
    greatest(cards.filter((card) => level.get(card.id) === at).map((card) => card.width)),
  );
  return [{ kind: 'stage', group: ids, cards, over, level, columns }];
};

/** A group as it runs across: what comes before its knot, the knot with what goes with it, and what comes after. */
const partsOf = (
  group: ReadonlyArray<Card>,
  passing: ReadonlyArray<Card>,
  order: Order,
): ReadonlyArray<Part> => {
  const ids = group.map((card) => card.id);
  const tied = Arr.findFirst(KNOTS, (knot) =>
    Option.map(
      Arr.findFirst(group, (card) => card.id === knot.event),
      (card) => ({ knot, card }),
    ),
  );
  return Option.match(tied, {
    onNone: () => stageOf(group, ids, group, new Set(), order),
    onSome: ({ knot, card }): ReadonlyArray<Part> => {
      const over = group.filter((each) => order.differ(each.id, card.id));
      const beside = group.filter((each) => order.together(each.id, card.id));
      const after = group.filter(
        (each) => order.opensFirst(card.id, each.id) && !over.includes(each),
      );
      const rest = group.filter((each) => ![card, ...beside, ...after].includes(each));
      const under = passing.filter((each) => Option.contains(each.passes, card.id));
      const wide = greatest([card, ...beside, ...under].map((each) => each.width));
      return [
        ...stageOf(group, ids, rest, new Set(over.map((each) => each.id)), order),
        { kind: 'knot', group: ids, name: knot.name, card, beside, under, half: wide / 2 + 14 },
        ...stageOf(group, ids, after, new Set(), order),
      ];
    },
  });
};

const widthOf = (part: Part) => {
  if (part.kind === 'knot') return part.half * 2;
  return sum(part.columns) + COLUMN_GAP * (part.columns.length - 1);
};

const crowded = (part: Part) => part.kind === 'knot' || part.cards.length > 1;

const acrossOf = (parts: ReadonlyArray<Part>): ReadonlyArray<Across> => {
  const laid: Array<Across> = [];
  for (const part of parts) {
    const before = Arr.last(laid);
    const from = Option.match(before, {
      onNone: () => ROOT_X + LABELS,
      onSome: (each) => each.right,
    });
    const wide = Option.match(before, {
      onNone: () => true,
      onSome: (each) => crowded(each.part) || crowded(part),
    });
    const left = from + ([STAGE_GAP, FAN][Number(wide)] ?? FAN);
    laid.push({ part, gap: [from, left], left, right: left + widthOf(part) });
  }
  return laid;
};

const spoken = (head: string, names: ReadonlyArray<string>) =>
  names.slice(0, 1).map(() => `${head}: ${names.join('; ')}.`);

/** A name inside a sentence, without what follows a colon of its own. */
const headName = (event: ToComeEvent) => midSentence(boxName(event)).split(':')[0] ?? '';

const states = (a: ToComeEvent, relation: Relation, b: ToComeEvent) =>
  a.bearings.some((bearing) => bearing.event === b.id && bearing.relation === relation);

/** Whether a bearing on either of two events sets the one before the other, and none differs. */
const statedBefore = (order: Order, first: ToComeEvent, then: ToComeEvent) =>
  (states(first, 'before', then) || states(then, 'after', first)) &&
  order.before(first.id, then.id);

/** The pairs of a group set at the same time, each once, told from the event that goes with the most of the others. */
const togetherIn = (
  group: ReadonlyArray<ToComeEvent>,
  told: ReadonlySet<string>,
  order: Order,
): ReadonlyArray<string> => {
  const withOf = (a: ToComeEvent) =>
    group.filter((b) => !told.has(b.id) && !told.has(a.id) && order.together(a.id, b.id));
  const most = greatest(group.map((event) => withOf(event).length));
  return Option.match(
    Option.filter(
      Arr.findFirst(group, (event) => withOf(event).length === most),
      () => most > 0,
    ),
    {
      onNone: () => [],
      onSome: (event) => [
        ...spoken(`At the same time as ${headName(event)}`, withOf(event).map(headName)),
        ...togetherIn(group, new Set([...told, event.id]), order),
      ],
    },
  );
};

/**
 * The words over a group: whether its events go together, which lie within which, each order stated
 * in it that no strand of the drawing shows, the event each bar runs on to, which are at the same time, and which some pioneers set at the knot itself.
 */
const wordsOf = (
  group: ReadonlyArray<ToComeEvent>,
  order: Order,
  shown: (a: string, b: string) => boolean,
  ends: ReadonlyArray<readonly [holder: string, end: ToComeEvent]>,
): string => {
  const pairs = group.flatMap((a, at) => group.slice(at + 1).map((b) => [a.id, b.id] as const));
  if (pairs.every(([a, b]) => order.together(a, b))) return 'At the same time.';
  const namesOf = (events: ReadonlyArray<ToComeEvent>) => events.map(headName);
  const open = pairs.some(
    ([a, b]) =>
      !order.opensFirst(a, b) &&
      !order.opensFirst(b, a) &&
      !order.within(a, b) &&
      !order.within(b, a) &&
      !order.together(a, b),
  );
  const unstated = group.flatMap((a) =>
    group
      .filter((b) => states(a, 'order not stated', b) && !order.differ(a.id, b.id))
      .map((b) => `Order not stated: ${namesOf([a, b]).join('; ')}.`),
  );
  const inside = group.flatMap((outer) => {
    const held = group.filter((event) => order.holds(outer.id, event.id));
    const differs = (event: ToComeEvent) => order.differ(outer.id, event.id);
    return [
      ...spoken(`Within ${headName(outer)}`, namesOf(held.filter((event) => !differs(event)))),
      ...spoken(
        `Within ${headName(outer)}, though the pioneers differ`,
        namesOf(held.filter(differs)),
      ),
    ];
  });
  const runsTo = (event: ToComeEvent, then: ToComeEvent) =>
    ends.some(([holder, end]) => holder === event.id && end.id === then.id);
  const beyond = ends
    .filter(([holder]) => group.some((event) => event.id === holder))
    .map(([, end]) => end)
    .filter((end) => !group.includes(end));
  const earlier = [...new Set([...group, ...beyond])].flatMap((then) =>
    spoken(
      `Before ${headName(then)}`,
      namesOf(
        group.filter(
          (event) =>
            runsTo(event, then) ||
            (group.includes(then) && statedBefore(order, event, then) && !shown(event.id, then.id)),
        ),
      ),
    ),
  );
  const atKnot = group
    .filter((event) => KNOTS.some((knot) => knot.event === event.id))
    .flatMap((knot) =>
      spoken(
        `At the same time as ${headName(knot)}, though the pioneers differ`,
        namesOf(
          group.filter(
            (event) =>
              order.differ(event.id, knot.id) &&
              (states(event, 'at the same time', knot) || states(knot, 'at the same time', event)),
          ),
        ),
      ),
    );
  return [
    ...['Side by side, in no one stated order.'].filter(() => open),
    ...unstated,
    ...inside,
    ...earlier,
    ...togetherIn(group, new Set(), order),
    ...atKnot,
  ].join(' ');
};

/** What a box that passes a knot by says of itself: what a bearing sets it after, before, within or together with, and what it has no stated order to. */
const noteOf = (card: Card, cards: ReadonlyArray<Card>, order: Order): string => {
  const others = cards.filter(({ id }) => id !== card.id);
  const bears = (other: Card) =>
    card.event.bearings.some((bearing) => bearing.event === other.id) ||
    other.event.bearings.some((bearing) => bearing.event === card.id);
  const stated = others.filter(bears);
  const named = (them: ReadonlyArray<Card>) => them.map(({ name }) => midSentence(name)).join('; ');
  const told = (head: string, them: ReadonlyArray<Card>) =>
    them.slice(0, 1).map(() => `${head} ${named(them)}.`);
  const unstated = stated.filter(
    ({ id }) =>
      !order.differ(id, card.id) &&
      !order.together(id, card.id) &&
      !order.opensFirst(id, card.id) &&
      !order.opensFirst(card.id, id),
  );
  const rest = others.some((other) => !bears(other));
  return [
    ...told(
      'After',
      stated.filter(({ id }) => order.before(id, card.id)),
    ),
    ...told(
      'Before',
      stated.filter(({ id }) => order.before(card.id, id)),
    ),
    ...told(
      'Within',
      others.filter(({ id }) => order.holds(id, card.id)),
    ),
    ...told(
      'At the same time as',
      stated.filter(({ id }) => order.together(id, card.id)),
    ),
    ...told('No order is stated to', unstated),
    ...['No order to the others is stated.'].filter(() => rest),
  ].join(' ');
};

/** A stage's rows from the top down, measured from the level the knots stand at. */
interface Rows {
  readonly at: ReadonlyMap<string, number>;
  readonly pass: ReadonlyMap<LineId, number>;
  readonly wordsTop: number;
  readonly top: number;
  readonly bottom: number;
}

/** One row of a stage: an event's box, a strand that only passes, or the group's words. */
interface Row {
  readonly key: string;
  readonly height: number;
  readonly line: number;
}

const rankOf = (line: LineId) => STRANDS.findIndex((each) => each.line === line);
const middleOf = (card: Card) => sum(card.lines.map(rankOf)) / card.lines.length;
const WORDS = 'words';

const downOf = (tie: Tie) =>
  KNOT_HALF + sum(tie.beside.map((each) => each.height + KNOT_CLEAR)) + 34 + tie.card.asked.h;
/** The strands that reach past a knot to an event it has no order before, though the knot is on them: one within it, or one only it holds back. */
const detoursOf = (parts: ReadonlyArray<Part>, tie: Tie, order: Order): ReadonlyArray<LineId> =>
  STRANDS.map(({ line }) => line).filter((line) => {
    const later = parts
      .slice(parts.indexOf(tie) + 1)
      .flatMap(cardsIn)
      .filter((card) => card.lines.includes(line));
    return (
      joinsKnot(tie, line) &&
      later.some(
        (card) =>
          !order.before(tie.card.id, card.id) &&
          !later.some((each) => order.before(each.id, card.id)),
      )
    );
  });

const upOf = (tie: Tie) => KNOT_HALF + KNOT_CLEAR + tie.card.height;

const rowOfCard = (card: Card): Row => ({
  key: card.id,
  height: card.height + card.asked.h,
  line: card.height / 2,
});

/**
 * The rows of a stage. An event the pioneers place both ways against the knot stands above it, clear of the
 * knot's own boxes; those that hold others come next, in the order they open; the rest stand by their strands
 * from heaven down, about the knots' level and no higher than `highest`, but any bar that runs on out of the stage
 * clear above the strands that lead into a knot; and a strand that
 * does not join the knot goes under all that hangs from it.
 */
const rowsOf = (
  stage: Stage,
  tie: Option.Option<Tie>,
  passing: ReadonlyArray<LineId>,
  words: number,
  highest: number,
  runners: ReadonlySet<string>,
): Rows => {
  const spare = Option.match(tie, {
    onNone: () => ({ up: 0, down: 0 }),
    onSome: (each) => ({ up: upOf(each), down: downOf(each) }),
  });
  const joined = passing.filter((line) => Option.isNone(tie) || joinsKnot(tie.value, line));
  const under = passing.filter((line) => !joined.includes(line));
  const passRow = (line: LineId) => ({ key: line, height: PASS_HEIGHT, line: PASS_HEIGHT / 2 });
  const rankIn = (card: Card) => {
    if (card.holds.length > 0) return (stage.level.get(card.id) ?? 0) - stage.cards.length;
    return middleOf(card);
  };
  const boxed = stage.cards
    .filter((card) => !stage.over.has(card.id))
    .map((card) => ({ rank: rankIn(card), row: rowOfCard(card) }));
  const inner = [...boxed, ...joined.map((line) => ({ rank: rankOf(line), row: passRow(line) }))]
    .toSorted((a, b) => a.rank - b.rank)
    .map((each) => each.row);
  const heading = [{ key: WORDS, height: words, line: 0 }].filter(() => words > 0);
  const over = stage.cards.filter((card) => stage.over.has(card.id)).map(rowOfCard);
  const first = inner.findIndex((row) => stage.cards.some((card) => card.id === row.key));
  const upper = [...heading, ...over].filter(() => over.length > 0);
  const body = [
    ...inner.slice(0, first),
    ...heading.filter(() => over.length === 0),
    ...inner.slice(first),
  ];
  const tall = (rows: ReadonlyArray<Row>) => sum(rows.map((row) => row.height + ROW_GAP)) - ROW_GAP;
  const runDown = greatest(
    body.map(
      (row, at) => [0, tall(body.slice(0, at + 1)) + KNOT_HALF][Number(runners.has(row.key))] ?? 0,
    ),
  );
  const bodyTop = Math.max(
    highest,
    -Math.max(tall(body) / 2, spare.up * Math.min(1, over.length), runDown),
  );
  const top = bodyTop - (tall(upper) + ROW_GAP) * Math.min(1, upper.length);
  const at = new Map<string, number>();
  const lay = (rows: ReadonlyArray<Row>, from: number) =>
    rows.reduce((y, row) => {
      at.set(row.key, y + row.line);
      return y + row.height + ROW_GAP;
    }, from);
  const end = lay(body, lay(upper, top));
  const bottom = lay(under.map(passRow), Math.max(end, spare.down + ROW_GAP)) - ROW_GAP;
  return {
    at,
    pass: new Map(passing.map((line) => [line, at.get(line) ?? 0])),
    wordsTop: at.get(WORDS) ?? top,
    top,
    bottom,
  };
};

/** Whether a strand comes to a knot: it does unless an event on it has no stated order to the knot, and nothing at the knot is on it. */
const joinsKnot = (tie: Tie, line: LineId): boolean =>
  [tie.card, ...tie.beside].some((each) => each.lines.includes(line)) ||
  !tie.under.some((each) => each.lines.includes(line));

const hubOf = (level: number, line: LineId) => level + (rankOf(line) - 1.5) * 10;
const portOf = (y: number, card: Card, line: LineId) =>
  y + (card.lines.indexOf(line) - (card.lines.length - 1) / 2) * PORT;

/** A place a strand leaves from: its end so far, and where it may bend next if it may not wait. */
interface Port {
  readonly from: string;
  readonly x: number;
  readonly y: number;
}

const linkFrom = (
  line: LineId,
  port: Port,
  bend: readonly [number, number],
  to: { readonly id: string; readonly x: number; readonly y: number },
): Link => ({
  line,
  from: port.from,
  to: to.id,
  x0: Math.min(port.x, bend[0]),
  y0: port.y,
  bend,
  x1: to.x,
  y1: to.y,
});

/** All that the strands are led by: the parts with their places, each stage's rows, and where the boxes stand. */
interface Plan {
  readonly order: Order;
  readonly across: ReadonlyArray<Across>;
  readonly passing: ReadonlyArray<Card>;
  readonly rows: ReadonlyMap<Part, Rows>;
  readonly boxes: ReadonlyMap<string, BoxAt>;
  /** The holders drawn as bars. */
  readonly bars: ReadonlySet<string>;
  /** Each bar that runs on past the events within it, with the event it runs to. */
  readonly ends: ReadonlyArray<readonly [holder: string, end: ToComeEvent]>;
  readonly detours: ReadonlyMap<Part, ReadonlyArray<LineId>>;
  readonly level: (part: Part) => number;
  readonly rootY: (line: LineId) => number;
}

/** The columns' edges of a stage, from its left. */
const columnsIn = ({ part, left, right }: Across): ReadonlyArray<readonly [number, number]> => {
  if (part.kind === 'knot') return [[left, right]];
  return part.columns.map((width, at) => {
    const from = left + sum(part.columns.slice(0, at)) + COLUMN_GAP * at;
    return [from, from + width] as const;
  });
};

const columnOf = ({ part }: Across, card: Card) => {
  if (part.kind === 'knot') return 0;
  return part.level.get(card.id) ?? 0;
};

const cardsIn = (part: Part): ReadonlyArray<Card> => {
  if (part.kind === 'knot') return [part.card, ...part.beside];
  return part.cards;
};

const isOver = (part: Part, card: Card) => part.kind === 'stage' && part.over.has(card.id);

/** Where a strand is free to bend once it has left a box: the gap after the box's column, or the one before the next part. */
const bendAfter = (
  across: ReadonlyArray<Across>,
  at: number,
  card: Card,
): readonly [number, number] => {
  const inner = Option.flatMap(Arr.get(across, at), (place) => {
    const edges = columnsIn(place);
    const column = columnOf(place, card);
    return Option.zipWith(
      Arr.get(edges, column),
      Arr.get(edges, column + 1),
      ([, right], [left]) => [right, left] as const,
    );
  });
  return Option.getOrElse(inner, () => across[at + 1]?.gap ?? [0, 0]);
};

/** One strand led from the rule through every event on it, by what the bearings state as before and by nothing else. */
const strandOf = (plan: Plan, line: LineId): ReadonlyArray<Link> => {
  const { order, across, boxes, level } = plan;
  const links: Array<Link> = [];
  const root: Port = { from: ROOT, x: ROOT_X, y: plan.rootY(line) };
  const boxOf = (card: Card) => boxes.get(card.id) ?? { x: 0, y: 0, w: 0, h: 0 };
  const lineY = (card: Card) => portOf(boxOf(card).y + boxOf(card).h / 2, card, line);
  const into = (card: Card) => ({ id: card.id, x: boxOf(card).x, y: lineY(card) });
  const outOf = (card: Card): Port => ({
    from: card.id,
    x: boxOf(card).x + boxOf(card).w,
    y: lineY(card),
  });
  const passers = plan.passing.filter((card) => card.lines.includes(line));
  const onLine = across.flatMap(({ part }, at) =>
    cardsIn(part)
      .filter((card) => card.lines.includes(line))
      .map((card) => ({ card, at })),
  );
  const endOf = (card: Card) =>
    across.findIndex(({ part }) => part.kind === 'knot' && order.opensFirst(card.id, part.card.id));
  const last = greatest([...onLine.map(({ at }) => at), ...passers.map(endOf)]);

  const leads = (port: Port, card: Card) => port.from === ROOT || order.before(port.from, card.id);
  const leadsPast = (port: Port, at: number) =>
    onLine.some((each) => each.at > at && leads(port, each.card));

  const passBy = (card: Card) => {
    const before = maximal(
      onLine
        .filter((each) => !across.some(({ part }) => isOver(part, each.card)))
        .map((each) => each.card)
        .filter((each) => order.before(each.id, card.id)),
      order,
    );
    const starts = onLine.filter((each) => before.includes(each.card));
    for (const { card: from, at } of starts)
      links.push(linkFrom(line, outOf(from), bendAfter(across, at, from), into(card)));
    if (starts.length === 0) links.push(linkFrom(line, root, across[0]?.gap ?? [0, 0], into(card)));
  };

  const throughStage = (stage: Stage, place: Across, at: number, open: ReadonlyArray<Port>) => {
    const onward = open.filter((port) => leadsPast(port, at));
    const cards = stage.cards.filter((card) => card.lines.includes(line));
    for (const card of cards) {
      const before = maximal(
        cards.filter((each) => order.before(each.id, card.id)),
        order,
      );
      for (const from of before)
        links.push(linkFrom(line, outOf(from), bendAfter(across, at, from), into(card)));
      if (before.length === 0)
        for (const port of open.filter((each) => leads(each, card)))
          links.push(linkFrom(line, port, place.gap, into(card)));
    }
    const pass = Option.fromUndefinedOr(plan.rows.get(stage)?.pass.get(line));
    for (const y of Option.toArray(pass))
      for (const port of onward)
        links.push(
          linkFrom(line, port, place.gap, { id: port.from, x: place.right, y: level(stage) + y }),
        );
    const over = maximal(
      cards.filter((card) => stage.over.has(card.id)),
      order,
    ).map(outOf);
    const plain = maximal(
      cards.filter((card) => !stage.over.has(card.id)),
      order,
    ).map(outOf);
    const passed = Option.toArray(pass).flatMap((y) =>
      onward.map((port) => ({ from: port.from, x: place.right, y: level(stage) + y })),
    );
    return { over, plain: [...plain, ...passed] };
  };

  let open: ReadonlyArray<Port> = [root];
  let late: ReadonlyArray<Port> = [];
  for (const [at, place] of across.entries()) {
    if (at > last) break;
    const { part } = place;
    if (part.kind === 'stage') {
      const out = throughStage(part, place, at, open);
      open = out.plain;
      late = [...late, ...out.over];
    } else if (joinsKnot(part, line)) {
      const x = (place.left + place.right) / 2;
      const y = hubOf(level(part), line);
      const joining = passers.filter((card) => endOf(card) === at).map(outOf);
      for (const port of [...open, ...joining].filter((each) => leads(each, part.card)))
        links.push(linkFrom(line, port, place.gap, { id: part.card.id, x, y }));
      const lane = plan.detours.get(part)?.indexOf(line) ?? -1;
      const around = open
        .filter((port) => lane >= 0 && leadsPast(port, at))
        .map((port) => ({
          from: port.from,
          x: place.right,
          y: level(part) + downOf(part) + ROW_GAP + lane * LANE,
          port,
        }));
      for (const each of around)
        links.push(linkFrom(line, each.port, place.gap, { id: each.from, x: each.x, y: each.y }));
      open = [{ from: part.card.id, x, y }, ...around, ...late];
      late = [];
    } else {
      open = [...open, ...late];
      late = [];
    }
  }
  for (const card of passers) passBy(card);
  return links;
};

/** The rows of the braid read down a phone: each event's, each group's words, and those each bar stands beside. */
const readDown = (
  cards: ReadonlyArray<Card>,
  groups: ReadonlyArray<ReadonlyArray<string>>,
  order: Order,
) => {
  const heads = new Map(
    groups
      .filter((ids) => ids.length > 1)
      .map((ids) => [cards.find((card) => ids.includes(card.id))?.id ?? '', ids]),
  );
  const row = new Map<string, number>();
  const words = new Map<string, number>();
  let next = 1;
  for (const card of cards) {
    if (heads.has(card.id)) {
      words.set(card.id, next);
      next += 1;
    }
    row.set(card.id, next);
    next += 1;
  }
  const rowOf = (id: string) => row.get(id) ?? 0;
  const runsOf = (card: Card): ReadonlyArray<RowSpan> => {
    const [from, end] = [rowOf(card.id), greatest(card.holds.map(rowOf))];
    const breaks = cards
      .filter((other) => other !== card && !order.inside(other.id, card.id))
      .map((other) => rowOf(other.id))
      .filter((at) => at > from && at < end);
    return [from - 1, ...breaks]
      .map((at, index) => ({ row: at + 1, to: (breaks[index] ?? end + 1) - 1 }))
      .filter((run) => run.to >= run.row && end > from);
  };
  const running = cards.flatMap((card) => {
    const runs = runsOf(card);
    return runs
      .slice(0, 1)
      .map(({ row: from }) => ({ id: card.id, from, to: greatest(runs.map((run) => run.to)) }));
  });
  const slots = new Map<string, number>();
  for (const each of running) {
    const taken = running
      .filter((other) => other.from <= each.to && each.from <= other.to)
      .flatMap((other) => Option.toArray(Option.fromUndefinedOr(slots.get(other.id))));
    slots.set(
      each.id,
      running.findIndex((_, at) => !taken.includes(at)),
    );
  }
  const headOf = (ids: ReadonlyArray<string>) => {
    const at = greatest(ids.map((id) => words.get(id) ?? 0));
    return { row: at, to: greatest(ids.map(rowOf)) };
  };
  return { rows: next - 1, runsOf, headOf, slotOf: (id: string) => slots.get(id) ?? 0, rowOf };
};

/** Whether a strand of the drawing itself shows one event before the other: it links them, or leads the one to the knot the other stands at. */
const shownBy =
  (parts: ReadonlyArray<Part>, links: ReadonlyArray<Link>) => (a: string, b: string) => {
    if (links.some((link) => link.from === a && link.to === b)) return true;
    const isPlain = (part: Part) =>
      part.kind === 'stage' && part.cards.some((card) => card.id === a && !part.over.has(card.id));
    return (
      parts.some((part) => part.kind === 'knot' && cardsIn(part).some((card) => card.id === b)) &&
      parts.some(isPlain)
    );
  };

/**
 * Where each stage's rows and each knot's boxes stand, once the level of each part is known, and which
 * holders are bars. A bar runs to the end of the furthest event within it, and on to the nearest event past
 * that which a bearing sets its holder before, where nothing outside it stands on the way: `ends` is that event for
 * each bar that runs on. A holder that could not run as far as the events within it beside those alone has no bar.
 */
const boxesOf = (
  across: ReadonlyArray<Across>,
  rows: ReadonlyMap<Part, Rows>,
  level: (part: Part) => number,
  order: Order,
) => {
  const boxes = new Map<string, BoxAt>();
  for (const place of across) {
    const { part } = place;
    if (part.kind === 'stage') {
      const edges = columnsIn(place);
      for (const card of part.cards) {
        const [from, to] = edges[columnOf(place, card)] ?? [0, 0];
        const y = level(part) + (rows.get(part)?.at.get(card.id) ?? 0) - card.height / 2;
        boxes.set(card.id, {
          x: from + (to - from - card.width) / 2,
          y,
          w: card.width,
          h: card.height,
        });
      }
    } else {
      const middle = (place.left + place.right) / 2;
      const put = (card: Card, y: number) =>
        boxes.set(card.id, { x: middle - card.width / 2, y, w: card.width, h: card.height });
      put(part.card, level(part) - upOf(part));
      let y = level(part) + KNOT_HALF + KNOT_CLEAR;
      for (const card of part.beside) {
        put(card, y);
        y += card.height + KNOT_CLEAR;
      }
    }
  }
  const boxAt = (id: string) => boxes.get(id) ?? { x: 0, y: 0, w: 0, h: 0 };
  const placed = across.flatMap(({ part }) => cardsIn(part).map((card) => ({ part, card })));
  const farEnd = (id: string) => boxAt(id).x + boxAt(id).w;
  const bars = placed.flatMap(({ card }) => {
    const box = boxAt(card.id);
    const claims = (to: number) =>
      placed.every(
        ({ card: { id } }) =>
          id === card.id || boxAt(id).x >= to || farEnd(id) <= box.x || order.inside(id, card.id),
      );
    const last = Math.max(farEnd(card.id), greatest(card.holds.map(farEnd)));
    if (card.holds.length === 0 || !claims(last)) return [];
    const end = Option.filter(
      Arr.head(
        placed
          .map((each) => each.card.event)
          .filter((event) => statedBefore(order, card.event, event) && boxAt(event.id).x > last)
          .toSorted((a, b) => boxAt(a.id).x - boxAt(b.id).x),
      ),
      (event) => claims(boxAt(event.id).x),
    );
    const to = Option.match(end, { onNone: () => last, onSome: (event) => boxAt(event.id).x });
    return [{ id: card.id, box: { ...box, w: to - box.x }, end }];
  });
  for (const bar of bars) boxes.set(bar.id, bar.box);
  return {
    boxes,
    bars: new Set(bars.map(({ id }) => id)),
    ends: bars.flatMap(({ id, end }) => Option.toArray(end).map((event) => [id, event] as const)),
  };
};

/**
 * The events to come as a braid, from their relations alone: which events follow, which stand side
 * by side, which are bars beside what lies within them, and which pass a knot by. The data's order is only the order they
 * are read in. The lengths mean nothing.
 */
export const braidOf = (
  given: ReadonlyArray<ToComeEvent>,
  asked: (id: string) => ReadonlyArray<string>,
): Braid => {
  const events = given.toSorted(byOrder);
  const order = braidOrder(events);
  const cards = cardsOf(events, order, asked);
  const passing = cards.filter((card) => Option.isSome(card.passes));
  const series = seriesOf(
    events.filter((event) => !passing.some((card) => card.id === event.id)),
    order,
  );
  const parts = series.flatMap((group) =>
    partsOf(
      cards.filter((card) => group.some((event) => event.id === card.id)),
      passing,
      order,
    ),
  );
  const across = acrossOf(parts);
  const [first] = parts;
  const firstOf = (part: Part) => parts.findIndex((each) => each.group === part.group);
  const rootsAt = (level: Plan['level']) => greatest(parts.slice(0, 1).map(level));
  const groups = [...new Set(parts.map((part) => part.group))];
  const tieOf = (part: Part) =>
    Arr.findFirst(parts, (each): each is Tie => each.kind === 'knot' && each.group === part.group);
  const leadsToTie = (stage: Stage) => {
    const next = parts[parts.indexOf(stage) + 1];
    return Option.filter(tieOf(stage), (tie) => tie === next);
  };
  const passingAt = (stage: Stage) =>
    STRANDS.map((each) => each.line).filter((line) => {
      const last = parts.findLastIndex((part) =>
        cardsIn(part).some((card) => card.lines.includes(line)),
      );
      const here = stage.cards.filter((card) => card.lines.includes(line));
      const runs = here.some((card) => !stage.over.has(card.id));
      const joins = Option.exists(leadsToTie(stage), (tie) => joinsKnot(tie, line));
      return last > parts.indexOf(stage) && !runs && (here.length === 0 || joins);
    });
  const wideOf = (group: ReadonlyArray<string>) => {
    const own = across.filter(({ part }) => part.group === group);
    const left = Math.min(...own.map((each) => each.left));
    return { x: left - PAD, w: greatest(own.map((each) => each.right)) - left + PAD * 2 };
  };
  const membersOf = (group: ReadonlyArray<string>) =>
    events.filter((event) => group.includes(event.id));
  const detours = new Map<Part, ReadonlyArray<LineId>>(
    parts
      .filter((part) => part.kind === 'knot')
      .map((tie) => [tie, detoursOf(parts, tie, order)] as const),
  );
  const lead = (rows: ReadonlyMap<Part, Rows>, level: Plan['level']): Plan => ({
    order,
    across,
    passing,
    rows,
    detours,
    ...boxesOf(across, rows, level, order),
    level,
    rootY: (line) => rootsAt(level) + (rankOf(line) - 1.5) * ROOTS_APART,
  });
  const linksOf = (plan: Plan) => STRANDS.flatMap(({ line }) => strandOf(plan, line));
  const sketch = lead(new Map(), () => 0);
  const shown = shownBy(parts, linksOf(sketch));
  const words = new Map(
    groups
      .filter((group) => group.length > 1)
      .map((group) => [group, wordsOf(membersOf(group), order, shown, sketch.ends)] as const),
  );
  const wordsHeight = (group: ReadonlyArray<string>) =>
    Option.match(Option.fromUndefinedOr(words.get(group)), {
      onNone: () => 0,
      onSome: (text) => heightOf(text, Math.min(WORDS_WIDTH, wideOf(group).w - PAD * 2), SMALL),
    });
  const headed = (part: Part) => parts.find((each) => each.group === part.group) === part;
  const wordsOver = (part: Part) => [0, wordsHeight(part.group)][Number(headed(part))] ?? 0;
  const highestOf = (part: Stage) => {
    const under = Option.exists(
      tieOf(part),
      (tie) => parts.indexOf(tie) < parts.indexOf(part) && tie.card.holds.length > 0,
    );
    return [Number.NEGATIVE_INFINITY, -KNOT_HALF][Number(under)] ?? 0;
  };
  const rows = new Map<Part, Rows>(
    parts.flatMap((part) => {
      if (part.kind === 'knot') return [];
      return [
        [
          part,
          rowsOf(
            part,
            leadsToTie(part),
            passingAt(part),
            wordsOver(part),
            highestOf(part),
            new Set(sketch.ends.map(([holder]) => holder)),
          ),
        ] as const,
      ];
    }),
  );
  const ties = across.flatMap(({ part, left, right }) => {
    if (part.kind === 'stage') return [];
    return [{ tie: part, x: (left + right) / 2 }];
  });
  const upperOf = (part: Part) => {
    if (part.kind === 'knot')
      return -upOf(part) - (wordsOver(part) + ROW_GAP) * Math.min(1, wordsOver(part));
    return rows.get(part)?.top ?? 0;
  };
  const lowerOf = (part: Part) => {
    if (part.kind === 'knot') return downOf(part) + (detours.get(part)?.length ?? 0) * LANE;
    return rows.get(part)?.bottom ?? 0;
  };
  const sectionOf = (part: Part) =>
    parts.filter((each) => each.kind === 'knot' && parts.indexOf(each) < firstOf(part)).length;
  const levels = new Map(
    parts.map((part) => {
      const section = parts.filter((each) => sectionOf(each) === sectionOf(part));
      const roots = [-ROOTS_APART * 1.5 - PAD].filter(() => section.some((each) => each === first));
      return [part, PAD * 2 - Math.min(...section.map(upperOf), ...roots)] as const;
    }),
  );
  const level = (part: Part) => levels.get(part) ?? 0;
  const plan = lead(rows, level);
  const boxes = new Map(plan.boxes);
  const notes = new Map(passing.map((card) => [card.id, noteOf(card, cards, order)]));
  const noteBoxes = new Map<string, BoxAt>();
  let floor = greatest(parts.map((part) => level(part) + lowerOf(part))) + ROW_GAP * 2;
  for (const card of passing) {
    const x = ties.filter(({ tie }) => tie.under.includes(card)).map((each) => each.x)[0] ?? 0;
    const h = heightOf(notes.get(card.id) ?? '', NOTE_WIDTH, SMALL);
    boxes.set(card.id, { x: x - card.width / 2, y: floor, w: card.width, h: card.height });
    noteBoxes.set(card.id, {
      x: x - NOTE_WIDTH / 2,
      y: floor + card.height + 12,
      w: NOTE_WIDTH,
      h,
    });
    floor += card.height + 12 + h + ROW_GAP;
  }
  const down = readDown(cards, groups, order);
  const boxOf = (id: string) => boxes.get(id) ?? { x: 0, y: 0, w: 0, h: 0 };
  const threads = parts.flatMap((part): ReadonlyArray<Thread> => {
    if (part.kind === 'stage') return [];
    const to = boxOf(part.card.id);
    const joined = cards
      .filter((card) => parts.some((each) => each.group === part.group && isOver(each, card)))
      .toSorted((a, b) => boxOf(b.id).y - boxOf(a.id).y);
    return joined.map(({ id }, at) => ({
      from: id,
      to: part.card.id,
      x0: boxOf(id).x + boxOf(id).w,
      y0: boxOf(id).y + boxOf(id).h / 2 + THREAD_BELOW,
      x1: to.x + (to.w * (at + 1)) / (joined.length + 1),
      y1: to.y,
    }));
  });
  const askedAt = (card: Card): Option.Option<BoxAt> => {
    if (card.asked.h === 0) return Option.none();
    const box = boxOf(card.id);
    const under = ties
      .filter(({ tie }) => tie.card === card)
      .map(({ tie }) => level(tie) + downOf(tie) - card.asked.h);
    return Option.some({
      x: box.x,
      y: (under[0] ?? box.y + box.h) + 8,
      w: card.asked.w,
      h: card.asked.h - 8,
    });
  };
  return {
    width: greatest(across.map((each) => each.right)) + PAD * 2,
    height: floor + PAD,
    rows: down.rows,
    roots: STRANDS.map(({ line }) => ({ line, y: plan.rootY(line) })),
    events: cards.map((card) => ({
      id: card.id,
      name: card.name,
      lines: card.lines,
      differs: card.differs,
      holds: plan.bars.has(card.id),
      runs: down.runsOf(card).filter(() => plan.bars.has(card.id)),
      slot: down.slotOf(card.id),
      passes: Option.isSome(card.passes),
      note: notes.get(card.id) ?? '',
      box: boxOf(card.id),
      head: card.width,
      noteBox: Option.fromUndefinedOr(noteBoxes.get(card.id)),
      askedBox: askedAt(card),
      row: down.rowOf(card.id),
    })),
    groups: groups
      .filter((group) => group.length > 1)
      .map((group) => {
        const { x, w } = wideOf(group);
        const own = parts.filter((part) => part.group === group);
        const inside = group.map(boxOf);
        const wordsTop = own
          .filter(headed)
          .map((part) => level(part) + (rows.get(part)?.wordsTop ?? upperOf(part)));
        const under = own
          .filter((part) => part.kind === 'knot')
          .map((part) => level(part) + lowerOf(part));
        const hung = cards.flatMap((card) => {
          if (!group.includes(card.id)) return [];
          return Option.toArray(askedAt(card)).map((box) => box.y + box.h);
        });
        const top = Math.min(...inside.map((box) => box.y), ...wordsTop) - PAD;
        const bottom = greatest([...inside.map((box) => box.y + box.h), ...under, ...hung]) + PAD;
        return {
          ids: group,
          words: words.get(group) ?? '',
          frame: { x, y: top, w, h: bottom - top },
          wordsBox: {
            x: x + PAD,
            y: top + PAD,
            w: Math.min(WORDS_WIDTH, w - PAD * 2),
            h: wordsHeight(group),
          },
          ...down.headOf(group),
        };
      }),
    knots: ties.map(({ tie, x }) => ({
      event: tie.card.id,
      name: tie.name,
      x,
      y: level(tie),
      nameY: level(tie) + downOf(tie) - tie.card.asked.h - 10,
      row: down.rowOf(tie.card.id),
      joins: STRANDS.map((each) => each.line).filter((line) => joinsKnot(tie, line)),
    })),
    links: linksOf({ ...plan, boxes }),
    threads,
  };
};

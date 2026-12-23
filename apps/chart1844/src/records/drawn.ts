import { Option } from 'effect';

import { questions, story, toCome } from '../data/index.ts';
import { STRANDS } from './braid-names.ts';
import { braidOf, type Link, type Placed, type Thread } from './braid.ts';
import {
  shortName,
  type BoxAt,
  type Drawn,
  type DrawnBraid,
  type DrawnEvent,
  type DrawnRecord,
} from './drawn-types.ts';
import { questionsAt } from './procession.ts';
import { detailOf, pastTheRule, tour } from './tour.ts';
import { entries, type Entry } from './whole.ts';

const whoseOf = (entry: Entry) => {
  if (entry.kind === 'period') return shortName(entry.who);
  return entry.mark;
};

const recordOf = (entry: Entry): DrawnRecord => ({
  id: entry.id,
  kind: entry.kind,
  title: entry.title,
  hand: entry.hand,
  family: entry.family,
  familyLabel: entry.familyLabel,
  mark: entry.mark,
  whose: whoseOf(entry),
  from: entry.from,
  to: entry.to,
  ...Option.match(entry.span, { onNone: () => ({}), onSome: (span) => ({ span }) }),
  ...Option.match(Option.fromUndefinedOr(entry.scriptures[0]), {
    onNone: () => ({}),
    onSome: ({ ref }) => ({ scripture: ref }),
  }),
  ...Option.match(entry.element, {
    onNone: () => ({}),
    onSome: ({ group, charts, periods, placements }) => ({
      element: { group, charts, periods, placements },
    }),
  }),
});

/** The braid the page draws, with room under each event for the questions asked there. */
export const plan = braidOf(toCome, (id) =>
  questionsAt(id).flatMap((asked) =>
    questions.filter((question) => question.id === asked).map((question) => question.question),
  ),
);

const tenth = (value: number) => Math.round(value * 10) / 10;
const boxOf = ({ x, y, w, h }: BoxAt): BoxAt => ({
  x: tenth(x),
  y: tenth(y),
  w: tenth(w),
  h: tenth(h),
});

/** A strand's runs as one path, each level to its bend, through it, and level on; a stretch two runs share is drawn once, so its dashes do not fill each other in. */
const pathOf = (links: ReadonlyArray<Link>): string =>
  links
    .map(({ x0, y0, x1, y1, bend: [from, to] }, at) => {
      const [a, b, middle] = [tenth(y0), tenth(y1), tenth((from + to) / 2)];
      const before = links.slice(0, at);
      const left = before.some((link) => link.x0 === x0 && link.y0 === y0 && link.bend[0] === from);
      const right = before.some((link) => link.x1 === x1 && link.y1 === y1 && link.bend[1] === to);
      const start =
        [`M${tenth(x0)} ${a}H${tenth(from)}`, `M${tenth(from)} ${a}`][Number(left)] ?? '';
      const end = [`H${tenth(x1)}`, ''][Number(right)] ?? '';
      return `${start}C${middle} ${a} ${middle} ${b} ${tenth(to)} ${b}${end}`;
    })
    .join('');

const THREAD_TURN = 16;

/** A thread as a path: level, one round corner, and down. */
const threadOf = ({ x0, y0, x1, y1 }: Thread): string =>
  `M${tenth(x0)} ${tenth(y0)}H${tenth(x1 - THREAD_TURN)}Q${tenth(x1)} ${tenth(y0)} ${tenth(x1)} ${tenth(y0 + THREAD_TURN)}V${tenth(y1)}`;

const drawnEvent = (event: Placed): DrawnEvent => ({
  id: event.id,
  name: event.name,
  lines: event.lines,
  differs: event.differs.join(', '),
  holds: event.holds,
  runs: event.runs,
  slot: event.slot,
  passes: event.passes,
  note: event.note,
  box: boxOf(event.box),
  head: tenth(event.head),
  ...Option.match(event.noteBox, {
    onNone: () => ({}),
    onSome: (box) => ({ noteBox: boxOf(box) }),
  }),
  asked: questionsAt(event.id).flatMap((asked) =>
    questions
      .filter((question) => question.id === asked)
      .map((question) => ({ id: question.id, question: question.question })),
  ),
  ...Option.match(event.askedBox, {
    onNone: () => ({}),
    onSome: (box) => ({ askedBox: boxOf(box) }),
  }),
  placed: toCome.some((each) => each.id === event.id && Object.hasOwn(each, 'places')),
  row: event.row,
});

const braid: DrawnBraid = {
  width: tenth(plan.width),
  height: tenth(plan.height),
  rows: plan.rows,
  strands: STRANDS.map(({ line, name }) => ({
    line,
    name,
    path: pathOf(plan.links.filter((link) => link.line === line)),
    y: tenth(plan.roots.find((root) => root.line === line)?.y ?? 0),
    ends: Math.max(
      ...plan.events.filter((event) => event.lines.includes(line)).map((event) => event.row),
    ),
  })),
  threads: plan.threads.map(threadOf),
  knots: plan.knots.map(({ name, x, y, nameY, row, joins }) => ({
    name,
    x: tenth(x),
    y: tenth(y),
    nameY: tenth(nameY),
    row,
    joins,
  })),
  groups: plan.groups.map((group) => ({
    first: plan.events.find((event) => group.ids.includes(event.id))?.id ?? '',
    words: group.words,
    frame: boxOf(group.frame),
    wordsBox: boxOf(group.wordsBox),
    row: group.row,
    to: group.to,
  })),
  events: plan.events.map(drawnEvent),
};

/**
 * All the opening script carries of the data. The build runs this module and writes its value in
 * its place (`vite.config.ts`), so nothing it reads, and no word a record holds beyond this, is in
 * the script. A record's words are its body (`bodies.ts`), fetched when it is opened.
 */
export const drawn: Drawn = {
  records: entries.map(recordOf),
  story: story.map((chapter) => ({
    ...chapter,
    lines: chapter.lines.map((line) => ({
      kind: line.kind,
      text: line.text,
      proved: line.quotes.length + line.scriptures.length > 0,
    })),
  })),
  steps: tour.map((step) => ({
    id: step.id,
    heading: step.heading,
    record: step.record,
    from: step.from,
    to: step.to,
    highlight: step.highlight,
    end: step.end,
    ...Option.match(detailOf(step), { onNone: () => ({}), onSome: (detail) => ({ detail }) }),
  })),
  braid,
  pastTheRule,
};

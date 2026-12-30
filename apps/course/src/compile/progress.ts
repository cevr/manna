import { Effect, Record, Schema } from 'effect';

import { type BookId, type Home, WorkState } from '../content/schema.ts';
import type { Course } from './course.ts';
import { Day, dayInWords } from './day.ts';
import { decodeJson, refuse } from './source.ts';

const FILE = 'progress.json';

const Stands = Schema.Struct({ state: WorkState, note: Schema.String });
const Count = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0));

/** Where the work stands, as it is edited by hand. Totals are not in it: the content counts them. */
const Progress = Schema.Struct({
  updated: Day,
  goal: Schema.Struct({ on: Day, words: Schema.NonEmptyArray(Schema.NonEmptyString) }),
  research: Stands,
  architecture: Stands,
  guides: Schema.Struct({
    sdp: Stands,
    ssp: Stands,
    cis: Stands,
    pp: Stands,
    pk: Stands,
    da: Stands,
    aa: Stands,
    gc: Stands,
    dar: Stands,
  }),
  lessons: Stands,
  visuals: Schema.Struct({ ...Stands.fields, drawn: Count, painted: Count }),
  decisions: Stands,
});

/** What the content itself counts, which the hand-edited file is held to. */
interface Counted {
  readonly course: Course;
  readonly research: number;
  readonly items: { readonly sdp: number; readonly ssp: number };
  readonly cross: { readonly questions: number; readonly exercises: number };
  /** The books whose guides have chapters written, whatever the hand-edited file still says of them. */
  readonly begun: ReadonlyArray<BookId>;
  readonly decisions: { readonly asked: number; readonly answered: number };
  /** The lessons written, and the verse slides painted for them. */
  readonly written: number;
  readonly slides: number;
}

/** A count that says more than there is, or that its state denies, refused. */
const agrees = Effect.fn('course.agrees')(function* (
  what: string,
  state: typeof WorkState.Type,
  done: number,
  total: number,
) {
  const at = { file: FILE, line: 1 };
  if (done > total)
    return yield* refuse(at, `${what}: ${String(done)} done of ${String(total)} there are`);
  if ((state === 'done') !== (done === total))
    return yield* refuse(at, `${what}: "${state}" with ${String(done)} of ${String(total)} done`);
  if (state === 'not started' && done > 0)
    return yield* refuse(at, `${what}: "not started" with ${String(done)} done`);
});

/** One state for several works: theirs where they agree, else under way. */
const sharedState = (states: ReadonlyArray<typeof WorkState.Type>): typeof WorkState.Type => {
  const [first = 'not started', ...rest] = new Set(states);
  if (rest.length > 0) return 'under way';
  return first;
};

/** The work so far: each deliverable's state from the hand-edited file and its figures from the content. */
export const readProgress = Effect.fn('course.progress')(function* (
  text: string,
  counted: Counted,
) {
  const progress = yield* decodeJson(FILE, text, Progress);
  const { begun, course, cross, decisions, items, slides, written } = counted;
  const kinds = (...named: ReadonlyArray<string>) =>
    course.visuals.filter((visual) => named.includes(visual.kind)).length;
  const lessons = course.lessons.length;
  const draw = kinds('draw');
  const paint = kinds('paint');
  yield* agrees('lessons', progress.lessons.state, written, lessons);
  yield* agrees('decisions', progress.decisions.state, decisions.answered, decisions.asked);
  yield* agrees(
    'visuals',
    progress.visuals.state,
    progress.visuals.drawn + progress.visuals.painted,
    draw + paint,
  );
  if (progress.visuals.drawn > draw || progress.visuals.painted > paint)
    return yield* refuse(
      { file: FILE, line: 1 },
      'visuals: more drawn or painted than are to be made',
    );

  const started = { state: 'under way', note: 'New questions, chapter by chapter.' } as const;
  const guides = Record.map(progress.guides, (each, id) => {
    if (each.state === 'not started' && begun.includes(id)) return started;
    return each;
  });
  const guide = (id: keyof typeof items | 'cis') => guides[id];
  const { sdp: _sdp, ssp: _ssp, cis: _cis, ...others } = guides;
  const waiting = Object.values(others).filter((each) => each.state === 'not started');
  const work: Home['work'] = [
    {
      title: 'Research',
      to: 'research',
      ...progress.research,
      figures: `${String(counted.research)} files`,
    },
    {
      title: 'The plan',
      to: 'plan',
      ...progress.architecture,
      figures: `${String(course.parts.length)} parts, ${String(lessons)} lessons`,
    },
    {
      title: 'Study guide: Daniel',
      to: 'guides',
      ...guide('sdp'),
      figures: `${String(items.sdp)} questions`,
    },
    {
      title: 'Study guide: the Seer of Patmos',
      to: 'guides',
      ...guide('ssp'),
      figures: `${String(items.ssp)} questions`,
    },
    {
      title: 'Study guide: the Cross',
      to: 'guides',
      ...guide('cis'),
      figures: `${String(cross.questions)} questions, ${String(cross.exercises)} exercises`,
    },
    {
      title: 'The other study guides',
      to: 'guides',
      state: sharedState(Object.values(others).map((each) => each.state)),
      figures: `${String(waiting.length)} of 6 books not started`,
      note: 'Four of the Conflict books, the Great Controversy, and Smith on Daniel and Revelation.',
    },
    {
      title: 'Lessons',
      to: 'lessons',
      ...progress.lessons,
      figures: `${String(written)} of ${String(lessons)} written`,
    },
    {
      title: 'Visuals',
      to: 'visuals',
      ...progress.visuals,
      figures: `${String(kinds('have', 'found', 'map'))} found, ${String(draw - progress.visuals.drawn)} to draw, ${String(paint - progress.visuals.painted)} to paint, verse slides painted: ${String(slides)}`,
    },
    {
      title: 'Your decisions',
      to: 'decisions',
      ...progress.decisions,
      figures: `${String(decisions.asked)} asked, ${String(decisions.answered)} answered`,
    },
  ];
  return {
    updated: dayInWords(progress.updated),
    goal: { on: dayInWords(progress.goal.on), words: progress.goal.words },
    guides,
    work: work.map(({ title, to, state, figures, note }) => ({ title, to, state, figures, note })),
  };
});

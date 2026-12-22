/* oxlint-disable effect/noGlobals, effect/noNullish -- the law reads and compares the stored keys as JSON text, with a key the store does not hold read as undefined, apart from the service's own Schema code. */

/**
 * The law of a refused save: whatever writes the store refuses, and
 * whenever, the reader holds what the answers said. A verse the reader
 * removed stays gone at every launch after, no verse is lost, and none is
 * shown twice.
 *
 * It walks every sequence of four steps (a launch, a refusal of the next
 * write of the single verses or of the passages, a verse removed, a passage
 * added, a pick planted), and every one of three that begins with a refusal
 * and has another change in it (the passage removed, another single verse
 * removed, a list planted or uprooted), from each stored start an earlier
 * build may have left, and one launch more, over the `Passages` service on
 * the store a rig gives. A plain model of what the reader holds judges each
 * step: the answer, the view, and what the stored keys say read together.
 */

import { Context, Effect, Exit, Layer, Logger, Option, Scope } from 'effect';
import type * as KeyValueStore from 'effect/persistence/KeyValueStore';

import {
  layer,
  LISTS_KEY,
  Passages,
  PASSAGES_KEY,
  type PassagesView,
  type Range,
  SINGLES_KEY,
} from '../../../src/passages';

/** One device under the law: its stored keys, the app's store over them, and its refusals of a write. */
export interface Rig {
  readonly stored: (key: string) => string | undefined;
  readonly store: Layer.Layer<KeyValueStore.KeyValueStore>;
  /** Refuses the next write of `key` not refused already. */
  readonly refuse: (key: string) => void;
  /** The keys of the writes it has yet to refuse. */
  readonly pending: () => ReadonlyArray<string>;
}

/** What the walk found against the law, each as its start, its steps and what it saw. */
export interface Faults {
  /** A verse shown again after its removal was answered `Removed`. */
  readonly returned: ReadonlyArray<string>;
  /** A verse shown in two places at once. */
  readonly doubled: ReadonlyArray<string>;
  /** An answer, a view or a stored text that is not the model's. */
  readonly untrue: ReadonlyArray<string>;
  /** How many sequences were walked. */
  readonly walked: number;
}

const VINE: Range = { book: 43, chapter: 15, first: 1, last: 5 };
const PSALM: Range = { book: 19, chapter: 23, first: 1, last: 3 };
const HEART: Range = { book: 20, chapter: 4, first: 23, last: 23 };
const WEPT: Range = { book: 43, chapter: 11, first: 35, last: 35 };
const GAVE: Range = { book: 43, chapter: 3, first: 16, last: 16 };
const SENT: Range = { book: 43, chapter: 3, first: 17, last: 17 };
/** The pick of two verses, the first of them the verse the walk removes. */
const PICK: Range = { ...GAVE, last: 17 };

/** The passages an earlier build stored: two single verses, one of them twice, around a passage, their order not the same read backwards. */
const OLDER = [GAVE, VINE, GAVE, WEPT];

/** The Handbook list the walk plants, and uproots when it is held. */
const LIST = 'bhb-1695';

/** The single verses stored at the start: no key at all, or another verse and the one the walk removes. */
const STARTS: ReadonlyArray<readonly [string, ReadonlyArray<Range>]> = [
  ['unset', []],
  ['held', [HEART, GAVE]],
];

const STEPS = ['launch', 'refuse first', 'refuse second', 'remove', 'add', 'plant'] as const;

/** The other changes that write one key while a move may be unfinished: the passage removed, the single verse stored as such removed, the list planted or uprooted. */
const OTHERS = ['drop', 'part', 'list'] as const;
type Step = (typeof STEPS)[number] | (typeof OTHERS)[number];

/** Every sequence of `length` steps out of `steps`. */
const sequences = (
  steps: ReadonlyArray<Step>,
  length: number,
): ReadonlyArray<ReadonlyArray<Step>> => {
  if (length === 0) return [[]];
  return sequences(steps, length - 1).flatMap((before) => steps.map((step) => [...before, step]));
};

const isOther = (step: Step) => OTHERS.some((other) => other === step);

/** What the reader holds, by the answers given: the passages, the lists, the single verses, and the verses removed and not planted since. */
interface Held {
  readonly lists: ReadonlyArray<string>;
  readonly passages: ReadonlyArray<string>;
  readonly singles: ReadonlyArray<string>;
  readonly gone: ReadonlyArray<string>;
}

const nameOf = (range: Range) => `${range.book}:${range.chapter}:${range.first}-${range.last}`;

const namesOf = (ranges: ReadonlyArray<Range>) => ranges.map(nameOf);

const once = (names: ReadonlyArray<string>) => [...new Set(names)];

/** What stored passages and single verses mean read together: a stored passage of one verse is a single verse, after those stored as such. */
const meaning = (passages: ReadonlyArray<Range>, singles: ReadonlyArray<Range>) => ({
  passages: namesOf(passages.filter((range) => range.first < range.last)),
  singles: once(namesOf([...singles, ...passages.filter((range) => range.first === range.last)])),
});

const textOf = (held: Omit<Held, 'gone'>) =>
  `${held.passages.join(' ')} | ${held.lists.join(' ')} | ${held.singles.join(' ')}`;

/** One change as the model judges it: the answer it earns over a store that takes every write, and what the reader then holds. */
interface Verdict {
  readonly answer: string;
  readonly after: Held;
}

const judged = (held: Held, step: Step): Verdict => {
  if (step === 'remove') {
    const gave = nameOf(GAVE);
    if (!held.singles.includes(gave)) return { answer: 'Absent', after: held };
    const singles = held.singles.filter((each) => each !== gave);
    return { answer: 'Removed', after: { ...held, singles, gone: once([...held.gone, gave]) } };
  }
  if (step === 'drop') {
    const at = held.passages.indexOf(nameOf(VINE));
    if (at < 0) return { answer: 'Absent', after: held };
    const passages = held.passages.filter((_, index) => index !== at);
    return { answer: 'Removed', after: { ...held, passages } };
  }
  if (step === 'part') {
    const heart = nameOf(HEART);
    if (!held.singles.includes(heart)) return { answer: 'Absent', after: held };
    const singles = held.singles.filter((each) => each !== heart);
    return { answer: 'Removed', after: { ...held, singles, gone: [...held.gone, heart] } };
  }
  if (step === 'list' && held.lists.length > 0)
    return { answer: 'Removed', after: { ...held, lists: [] } };
  if (step === 'list') {
    if (held.passages.length >= 3) return { answer: 'Full', after: held };
    return { answer: 'Added', after: { ...held, lists: [LIST] } };
  }
  if (step === 'add') {
    if (held.passages.length + held.lists.length >= 3) return { answer: 'Full', after: held };
    return { answer: 'Added', after: { ...held, passages: [...held.passages, nameOf(PSALM)] } };
  }
  const singles = once([...held.singles, nameOf(GAVE), nameOf(SENT)]);
  if (singles.length === held.singles.length) return { answer: 'Held', after: held };
  return {
    answer: 'Added',
    after: { ...held, singles, gone: held.gone.filter((each) => !singles.includes(each)) },
  };
};

/** The key each change writes: its write alone may fail it, whatever else is refused. A removal of the moved verse may write both. */
const keysOf = (step: Step): ReadonlyArray<string> => {
  if (step === 'remove') return [PASSAGES_KEY, SINGLES_KEY];
  if (step === 'add' || step === 'drop') return [PASSAGES_KEY];
  if (step === 'plant' || step === 'part') return [SINGLES_KEY];
  return [LISTS_KEY];
};

/** The service's own change for `step`, the verse removed from the place the reader sees it in. */
const change = (
  passages: Passages['Service'],
  view: PassagesView,
  step: Step,
): Effect.Effect<string> => {
  if (step === 'add') return passages.add(PSALM);
  if (step === 'plant') return passages.join(PICK);
  if (step === 'drop') return passages.remove(VINE);
  if (step === 'part') return passages.part(HEART);
  if (step === 'list' && view._tag === 'Read' && view.lists.includes(LIST))
    return passages.uproot(LIST);
  if (step === 'list') return passages.plant(LIST);
  if (view._tag === 'Read' && namesOf(view.passages).includes(nameOf(GAVE)))
    return passages.remove(GAVE);
  return passages.part(GAVE);
};

const isRefusal = (step: Step) => step.startsWith('refuse');

/** Whether `steps` says what no other sequence does: two refusals side by side stand in one order alone, and a first launch is named only when no change follows it, since a first change brings its own. */
const isOwn = (steps: ReadonlyArray<Step>): boolean => {
  const first = steps.findIndex((step) => !isRefusal(step));
  const next = steps[first + 1];
  if (steps[first] === 'launch' && next !== undefined && next !== 'launch' && !isRefusal(next))
    return false;
  return !steps.some((step, at) => step === 'refuse second' && steps[at + 1] === 'refuse first');
};

/** `steps` with a launch put before the first change when none was, and one after them all: the refusals named first are met by the first launch. */
const played = (steps: ReadonlyArray<Step>): ReadonlyArray<Step> => {
  const at = steps.findIndex((step) => !isRefusal(step));
  if (at < 0 || steps[at] === 'launch') return [...steps, 'launch'];
  return [...steps.slice(0, at), 'launch', ...steps.slice(at), 'launch'];
};

const storedAt = <A>(rig: Rig, key: string): ReadonlyArray<A> =>
  Option.match(Option.fromUndefinedOr(rig.stored(key)), {
    onNone: () => [],
    onSome: (text) => JSON.parse(text),
  });

/** Walks every sequence from every start, each over the rig `rigOn` gives for the keys stored at its start. */
export const faultsOver = (
  rigOn: (stored: Readonly<Record<string, string>>) => Rig,
): Effect.Effect<Faults> =>
  Effect.gen(function* () {
    const returned: string[] = [];
    const doubled: string[] = [];
    const untrue: string[] = [];
    const all = [
      ...sequences(STEPS, 4),
      ...sequences([...STEPS, ...OTHERS], 3).filter(
        (steps) => steps.slice(0, 1).some(isRefusal) && steps.some(isOther),
      ),
    ].filter(isOwn);
    const met = new Set<string>();

    const walk = (start: string, singles: ReadonlyArray<Range>, sequence: ReadonlyArray<Step>) =>
      Effect.gen(function* () {
        const rig = rigOn({
          [PASSAGES_KEY]: JSON.stringify(OLDER),
          ...(singles.length > 0 && { [SINGLES_KEY]: JSON.stringify(singles) }),
        });
        let held: Held = { ...meaning(OLDER, singles), lists: [], gone: [] };
        const done: string[] = [];

        const look = (view: PassagesView) => {
          const at = `${start}: ${done.join(', ')}`;
          if (view._tag === 'Unread') return void untrue.push(`${at}: unread`);
          const shown = namesOf([...view.passages, ...view.singles]);
          const verses = shown.filter((each) => each !== nameOf(PSALM));
          if (held.gone.some((each) => shown.includes(each))) returned.push(at);
          if (once(verses).length < verses.length) doubled.push(at);
          const seen = {
            passages: namesOf(view.passages),
            lists: view.lists,
            singles: namesOf(view.singles),
          };
          const kept = {
            ...meaning(storedAt<Range>(rig, PASSAGES_KEY), storedAt<Range>(rig, SINGLES_KEY)),
            lists: storedAt<string>(rig, LISTS_KEY),
          };
          if (textOf(seen) !== textOf(held))
            untrue.push(`${at}: shows ${textOf(seen)}, holds ${textOf(held)}`);
          if (textOf(kept) !== textOf(held))
            untrue.push(`${at}: stores ${textOf(kept)}, holds ${textOf(held)}`);
        };

        const take = (passages: Passages['Service'], step: Step) =>
          Effect.gen(function* () {
            const before = rig.pending().filter((key) => keysOf(step).includes(key)).length;
            const answer = yield* change(passages, yield* passages.view, step);
            const want = judged(held, step);
            const refused =
              rig.pending().filter((key) => keysOf(step).includes(key)).length < before;
            done.push(`${step} ${answer}`);
            if (answer === want.answer) held = want.after;
            else if (answer !== 'Failed' || !refused)
              untrue.push(`${start}: ${done.join(', ')}: the model answers ${want.answer}`);
            look(yield* passages.view);
          });

        const launch = Effect.gen(function* () {
          const scope = yield* Scope.make();
          const built = yield* Layer.buildWithScope(Layer.provide(layer, rig.store), scope);
          done.push('launch');
          return { scope, passages: Context.get(built, Passages) };
        });

        let live = Option.none<Effect.Success<typeof launch>>();
        const close = Effect.suspend(() =>
          Option.match(live, {
            onNone: () => Effect.void,
            onSome: ({ scope }) => Scope.close(scope, Exit.void),
          }),
        );
        /** Whether an earlier walk launched over this store, with these refusals, holdings and steps to come: all that follows is then what it saw. */
        const isMet = (ahead: ReadonlyArray<Step>) => {
          const keys = [PASSAGES_KEY, LISTS_KEY, SINGLES_KEY].map(rig.stored);
          const key = JSON.stringify([keys, rig.pending(), held, ahead]);
          const known = met.has(key);
          met.add(key);
          return known;
        };

        const steps = played(sequence);
        for (const [at, step] of steps.entries()) {
          if (step === 'launch' && isMet(steps.slice(at))) break;
          if (step === 'refuse first') rig.refuse(SINGLES_KEY);
          if (step === 'refuse second') rig.refuse(PASSAGES_KEY);
          if (isRefusal(step)) done.push(step);
          if (step === 'launch') {
            yield* close;
            const next = yield* launch;
            live = Option.some(next);
            look(yield* next.passages.view);
          }
          if (Option.isSome(live) && !isRefusal(step) && step !== 'launch')
            yield* take(live.value.passages, step);
        }
        yield* close;
      });

    for (const [start, singles] of STARTS)
      for (const steps of all) yield* walk(start, singles, steps);
    return {
      returned: once(returned),
      doubled: once(doubled),
      untrue: once(untrue),
      walked: STARTS.length * all.length,
    };
  }).pipe(Effect.provide(Logger.layer([])));

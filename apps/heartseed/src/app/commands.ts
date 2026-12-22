/**
 * What the reader's taps do, each a program over the app's services: Today's
 * Say it, `Next`, `Show all` and way back, and each add or remove of a
 * passage, a list or a single verse, which makes the day's plan again. The
 * atoms (`./atoms`) run them.
 */

import { Effect, Option } from 'effect';

import { Dictation } from '../dictation';
import { isActive as isListening } from '../dictation/attempt';
import {
  backOf,
  Backs,
  cueIn,
  Garden,
  shownAllCap,
  stageOf,
  withHelp,
  type BackAsk,
  type GardenView,
} from '../garden';
import type { Cue } from '../matcher';
import type { Passage } from '../passage';
import { Passages, type Range } from '../passages';
import { helpFor, SayIt, TODAY, type Help } from '../sayit';
import type { Item } from '../session';
import { Session } from '../session/service';
import { Voice, type VoiceView } from '../voice';
import { isActive } from '../voice/reading';

/** The cue a piece of Today's is said under next: the ladder's in a read garden, with the step back a `Show all` taken on it laid over (`withHelp`), none in an unread one, which claims no stage. */
const todayCue = (view: GardenView, reference: string, help: Option.Option<Help>): Cue => {
  if (view._tag === 'Unread') return TODAY.cue;
  return cueIn(
    Option.match(help, { onNone: () => view, onSome: (taken) => withHelp(view, taken) }),
    reference,
  );
};

/**
 * Today's Say it of `piece`: a kept recital under the cue the garden gives
 * the piece once every keep handed to it before the press has landed or
 * failed (a grade changed just before is said after), or the finish of the
 * one under way. A reading of Listen's under way stops first, so the voice
 * never reads into the microphone. In a run, `item` is the plan's item
 * shown, held in the same step as the recital starts, so it stays shown
 * until its `Next`, and its recall is kept only at that `Next` (`nextItem`).
 */
export const pressToday = (piece: Passage, item: Option.Option<Item> = Option.none()) =>
  Effect.gen(function* () {
    const sayIt = yield* SayIt;
    const garden = yield* Garden;
    const session = yield* Session;
    const voice = yield* Voice;
    yield* voice.stop;
    const view = yield* garden.settled;
    const help = helpFor(yield* sayIt.view, piece.reference);
    if (Option.isSome(item)) yield* session.hold(item.value);
    yield* sayIt.recite(
      {
        cue: todayCue(view, piece.reference, help),
        keep: TODAY.keep,
        untilNext: Option.isSome(item),
      },
      piece,
    );
  });

/** The step back a `Show all` on the verse of `reference` asks for, at its instant, from the stage the garden reads now; none without a `Show all` on it, and for a seed or a verse not planted. */
const shownAllBack = (view: GardenView, help: Option.Option<Help>, reference: string) =>
  Option.flatMap(help, (taken) =>
    Option.flatMap(Option.fromNullishOr(taken.shownAt), (at) => {
      if (view._tag === 'Unread') return Option.none<BackAsk>();
      return Option.flatMap(Option.fromNullishOr(view.plants.get(reference)), (plant) => {
        const from = stageOf(plant);
        return Option.map(backOf(from), (): BackAsk => ({ reference, from, at }));
      });
    }),
  );

/** Today's `Next`: a `Show all` taken on the held item is kept first as Move back's step back (`Backs.back`, at its instant, before the try), then its pending recall (each write landed or failed), then the item is let go. */
export const nextItem = Effect.gen(function* () {
  const sayIt = yield* SayIt;
  const session = yield* Session;
  const { held } = yield* session.view;
  if (Option.isSome(held)) {
    const { reference } = held.value;
    const view = yield* sayIt.view;
    const pending = Option.filter(
      Option.fromNullishOr(view.pending),
      (recall) => recall.reference === reference,
    );
    const ask = shownAllBack(
      yield* Effect.flatMap(Garden, (garden) => garden.settled),
      helpFor(view, reference),
      reference,
    );
    if (Option.isSome(pending) && Option.isSome(ask))
      yield* Effect.flatMap(Backs, (backs) => backs.back(ask.value));
    yield* sayIt.commit(reference);
  }
  yield* session.next;
});

/** `Show all` at rest on `piece`: the verse shows whole and reads a stage lower (`Next` keeps the step back), and its try can be no better than the garden allows after it (`shownAllCap`); a seed's, Again. */
export const showAllToday = (piece: Passage) =>
  Effect.gen(function* () {
    const sayIt = yield* SayIt;
    const view = yield* Effect.flatMap(Garden, (garden) => garden.settled);
    if (view._tag === 'Unread') return;
    const plant = Option.fromNullishOr(view.plants.get(piece.reference));
    if (Option.isNone(plant)) return;
    yield* sayIt.showAll(piece, shownAllCap(stageOf(plant.value)));
  });

/** Today left by `Your field` before `Next`: the held item is let go and its pending recall with it, so nothing is recorded and the verse stays as it was; a recital under way (one started in the same turn as the tap) keeps both. */
export const leaveToday = Effect.gen(function* () {
  const sayIt = yield* SayIt;
  const session = yield* Session;
  const dictation = yield* Dictation;
  if (isListening(yield* dictation.view)) return;
  yield* sayIt.drop;
  yield* session.next;
});

/** An add of `range` to the reader's passages, answered as the passages answer it; once `Added`, a plan made in this launch is made again over the passages now. */
export const addPassage = (range: Range) =>
  Effect.gen(function* () {
    const passages = yield* Passages;
    const session = yield* Session;
    const answer = yield* passages.add(range);
    if (answer === 'Added') yield* session.remake;
    return answer;
  });

/** A remove of the first passage equal to `range`, answered as the passages answer it; once `Removed`, a plan made in this launch is made again without its verses, its plants kept. */
export const removePassage = (range: Range) =>
  Effect.gen(function* () {
    const passages = yield* Passages;
    const session = yield* Session;
    const answer = yield* passages.remove(range);
    if (answer === 'Removed') yield* session.remake;
    return answer;
  });

/** A plant of the Handbook list `id`, answered as the passages answer it; once `Added`, a plan made in this launch is made again over the list's verses too. */
export const addList = (id: string) =>
  Effect.gen(function* () {
    const passages = yield* Passages;
    const session = yield* Session;
    const answer = yield* passages.plant(id);
    if (answer === 'Added') yield* session.remake;
    return answer;
  });

/** An uproot of the held list `id`, answered as the passages answer it; once `Removed`, a plan made in this launch is made again without the verses only it held, their plants kept. */
export const removeList = (id: string) =>
  Effect.gen(function* () {
    const passages = yield* Passages;
    const session = yield* Session;
    const answer = yield* passages.uproot(id);
    if (answer === 'Removed') yield* session.remake;
    return answer;
  });

/** A join of each verse of `range` to the single verses, answered as the passages answer it; once `Added`, a plan made in this launch is made again over the passages now. */
export const joinSingles = (range: Range) =>
  Effect.gen(function* () {
    const passages = yield* Passages;
    const session = yield* Session;
    const answer = yield* passages.join(range);
    if (answer === 'Added') yield* session.remake;
    return answer;
  });

/** A part of the single verse `range` from the single verses, answered as the passages answer it; once `Removed`, a plan made in this launch is made again without it, its plant kept. */
export const partSingle = (range: Range) =>
  Effect.gen(function* () {
    const passages = yield* Passages;
    const session = yield* Session;
    const answer = yield* passages.part(range);
    if (answer === 'Removed') yield* session.remake;
    return answer;
  });

/** Whether the voice's view holds a reading under way (reading or paused), for Today, which offers Listen only when none is. */
export const readingAloud = (view: VoiceView): boolean => isActive(view);

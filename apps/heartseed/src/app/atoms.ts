/**
 * The app's atoms over its runtime: what each screen reads of the services,
 * and what each tap runs. A tree makes them once, over the runtime of its
 * own live layers, and its screens take them from there.
 */

import { Clock, Effect, type Option, Stream, SubscriptionRef } from 'effect';
import passage from 'virtual:heartseed-passage';

import { Appearance, type Choice as AppearanceChoice } from '../appearance';
import { Returns } from '../foreground';
import { Backs, Garden, type BackAsk } from '../garden';
import { greetingAt } from '../home';
import { tapVoice } from '../natural/route';
import { Natural } from '../natural/service';
import type { Passage } from '../passage';
import { Passages, type Range } from '../passages';
import { Taught } from '../promises/taught';
import { Haptics, SayIt, type Grade, type Recital } from '../sayit';
import type { Item, Minutes } from '../session';
import { Session } from '../session/service';
import { Voice } from '../voice';
import { isActive } from '../voice/reading';
import {
  addList,
  addPassage,
  joinSingles,
  leaveToday,
  nextItem,
  partSingle,
  pressToday,
  removeList,
  removePassage,
  showAllToday,
} from './commands';
import type { AppRuntime } from './services';

/** The app's atoms over `runtime`. */
export const appAtoms = (runtime: AppRuntime) => ({
  /** The collections the app's layer teaches, for the field's taught rows. */
  taughtView: runtime.atom(Effect.map(Taught, (taught) => taught.collections)),

  /** What a screen shows of Say it. */
  sayItView: runtime.atom(Stream.unwrap(Effect.map(SayIt, (sayIt) => sayIt.changes))),

  /** What the garden knows, of which Today shows the passage's plant. */
  gardenView: runtime.atom(Stream.unwrap(Effect.map(Garden, (garden) => garden.changes))),

  /** What the hear phase and Today show of the voice: its choice, and the reading under way or the last one's ending. */
  voiceView: runtime.atom(Stream.unwrap(Effect.map(Voice, (voice) => voice.changes))),

  /** The reader's appearance, read once at the layer's launch: what the root paints and About's radios check. */
  appearanceView: runtime.atom(
    Stream.unwrap(Effect.map(Appearance, (appearance) => appearance.changes)),
  ),

  /** A tap on one of About's appearance radios: it shows at once, then is stored by the appearance's own write. */
  chooseAppearance: runtime.fn(
    (choice: AppearanceChoice) =>
      Effect.flatMap(Appearance, (appearance) => appearance.choose(choice)),
    { concurrent: true },
  ),

  /** What Today shows of the session: the minutes chosen, and the plan once it is made. */
  sessionView: runtime.atom(Stream.unwrap(Effect.map(Session, (session) => session.changes))),

  /** Today shown: the session's plan is made, once in the launch, when the garden is read. */
  beginSession: runtime.fn(() => Effect.flatMap(Session, (session) => session.begin), {
    concurrent: true,
  }),

  /** A Minutes tap: the choice shows at once, the plan is made again, and the choice is stored. */
  chooseMinutes: runtime.fn(
    (minutes: Minutes) => Effect.flatMap(Session, (session) => session.choose(minutes)),
    { concurrent: true },
  ),

  /** A tap on the Voice pill (`tapVoice`): the natural voice hears the next choice in the cycle Off, Her, Him first (its fuse and line clear, and its download may start), then the voice takes it, stored by the voice's own write; the view changes at the call, so two quick taps cycle twice. */
  cycleVoice: runtime.fn(() => tapVoice, { concurrent: true }),

  /** What the natural voice's status line under the Voice pill shows: its download, its fuse and whether the crash line is owed, under the choice. */
  naturalView: runtime.atom(Stream.unwrap(Effect.map(Natural, (natural) => natural.changes))),

  /** The status line's `Try again`: the natural voice's failed download or load runs again. */
  retryNatural: runtime.fn(() => Effect.flatMap(Natural, (natural) => natural.retry), {
    concurrent: true,
  }),

  /** A peek at rest at the word `index` of the verse of `reference`: the word shows a moment on Today, and its try can be no better than Hard. */
  reveal: runtime.fn(
    (at: { readonly reference: string; readonly index: number }) =>
      Effect.flatMap(SayIt, (sayIt) => sayIt.reveal(at.reference, at.index)),
    { concurrent: true },
  ),

  /** Today's `Show all` (`showAllToday`). */
  showAll: runtime.fn(showAllToday, { concurrent: true }),

  /** A press of Today's button on `piece`, the run's `item` when one is shown. Each command runs to its end, so a second tap never cuts off the first one's recall. */
  press: runtime.fn(
    (shown: { readonly piece: Passage; readonly item: Option.Option<Item> }) =>
      pressToday(shown.piece, shown.item),
    { concurrent: true },
  ),

  /** The sheet's Plant on a pick of fewer than 3 verses: a join of its verses to the single verses (`joinSingles`). The sheet lets one run at a time, so each answer is its own tap's. */
  plantSingles: runtime.fn((range: Range) => joinSingles(range), { concurrent: true }),

  /** Home's confirmed Remove of one single verse (`partSingle`). Home's single verses let one run at a time, so each answer is its own tap's. */
  uprootSingle: runtime.fn((range: Range) => partSingle(range), { concurrent: true }),

  /** The sheet's Plant on a Handbook list: a plant of its id (`addList`), answered as the passages answer it. The sheet lets one run at a time, so each answer is its own tap's. */
  plantList: runtime.fn((id: string) => addList(id), { concurrent: true }),

  /** The field's confirmed Remove of a list: an uproot of its id (`removeList`), answered as the passages answer it. The field lets one run at a time, so each answer is its own tap's. */
  uprootList: runtime.fn((id: string) => removeList(id), { concurrent: true }),

  /** What the field shows of the reader's passages and lists: those held, or `Unread`, which offers no add and no remove. */
  passagesView: runtime.atom(Stream.unwrap(Effect.map(Passages, (passages) => passages.changes))),

  /** The chooser's Plant: an add of the range (`addPassage`), answered as the passages answer it. The chooser lets one run at a time, so each answer is its own tap's. */
  plantPassage: runtime.fn((range: Range) => addPassage(range), { concurrent: true }),

  /** The field's confirmed Remove: a remove of the range (`removePassage`), answered as the passages answer it. The field lets one run at a time, so each answer is its own tap's. */
  uprootPassage: runtime.fn((range: Range) => removePassage(range), {
    concurrent: true,
  }),

  /** The ask's `Move back` on Today: the verse moves back a stage from the stage it was asked from (`Backs.back`), answered `Moved` or `Failed`; a second answer to one ask finds the verse moved and writes nothing. */
  moveBack: runtime.fn((ask: BackAsk) => Effect.flatMap(Backs, (backs) => backs.back(ask)), {
    concurrent: true,
  }),

  /** A tap on Today's Next: the held item's pending recall is kept, then the item is let go (`nextItem`). */
  next: runtime.fn(() => nextItem, { concurrent: true }),

  /** Today's `Your field`: the held item and its pending recall are let go (`leaveToday`). */
  leave: runtime.fn(() => leaveToday, { concurrent: true }),

  /** Start here, a tap on a verse of the home: the verse `startOf` starts becomes the visit Today shows ahead of the plan; the hold stays. */
  startHere: runtime.fn(
    (verse: string) => Effect.flatMap(Session, (session) => session.start(verse)),
    { concurrent: true },
  ),

  /** `Practice this list`, a tap on a list view over its `verses`: what `listStartOf` starts becomes the visit Today shows ahead of the plan; the hold stays. */
  practiceList: runtime.fn(
    (verses: readonly string[]) => Effect.flatMap(Session, (session) => session.startList(verses)),
    { concurrent: true },
  ),

  /** The home's greeting by the runtime's clock, read when a screen first shows it, again at each later show once none showed it in between, and again at each return to the foreground while one shows it (`Returns`); never in between. */
  greetingNow: runtime.atom(
    Stream.unwrap(
      Effect.map(Returns, (returns) =>
        Stream.mapEffect(SubscriptionRef.changes(returns), () =>
          Effect.map(Clock.currentTimeMillis, greetingAt),
        ),
      ),
    ),
  ),

  /** A press of the first minute's Say it: a recital of the passage under its cue, kept or not. */
  sayAs: runtime.fn(
    (how: Recital) => Effect.flatMap(SayIt, (sayIt) => sayIt.recite(how, passage)),
    { concurrent: true },
  ),

  peek: runtime.fn((index: number) => Effect.flatMap(SayIt, (sayIt) => sayIt.peek(index)), {
    concurrent: true,
  }),

  choose: runtime.fn((grade: Grade) => Effect.flatMap(SayIt, (sayIt) => sayIt.choose(grade)), {
    concurrent: true,
  }),

  /** The hear phase's Listen: the voice reads the passage, unless a reading is under way already (a second tap before the frame that hides Listen reads nothing). */
  listen: runtime.fn(
    () =>
      Effect.flatMap(Voice, (voice) =>
        Effect.flatMap(voice.view, (view) => {
          if (isActive(view)) return Effect.void;
          return voice.read(passage.text);
        }),
      ),
    { concurrent: true },
  ),

  /** Today's Listen on a new piece: the voice reads `text`, the piece's own, unless a reading is under way already (a second tap before the frame that hides Listen reads nothing). A making of the plan and the field leave the reading alone; Say it, Voice off, its own end and the runtime's close end it. */
  listenTo: runtime.fn(
    (text: string) =>
      Effect.flatMap(Voice, (voice) =>
        Effect.flatMap(voice.view, (view) => {
          if (isActive(view)) return Effect.void;
          return voice.read(text);
        }),
      ),
    { concurrent: true },
  ),

  /** A seek of the reading view: while a reading is under way, the voice reads its verse on from word `word` (0-based) as a new utterance, the words before it lit; at any other time nothing happens (`Voice.seek`). */
  seekTo: runtime.fn((word: number) => Effect.flatMap(Voice, (voice) => voice.seek(word)), {
    concurrent: true,
  }),

  /** The start of a hold on the reading view: the voice pauses and one soft tick is felt (`Haptics.tick`). */
  holdReading: runtime.fn(
    () =>
      Effect.gen(function* () {
        const voice = yield* Voice;
        const haptics = yield* Haptics;
        yield* voice.pause;
        yield* haptics.tick;
      }),
    { concurrent: true },
  ),

  /** A hold on the reading view canceled: the voice plays on from where it paused. */
  letGo: runtime.fn(() => Effect.flatMap(Voice, (voice) => voice.resume), {
    concurrent: true,
  }),

  /** The hear phase's Next while a reading is under way: the voice stops. */
  hush: runtime.fn(() => Effect.flatMap(Voice, (voice) => voice.stop), {
    concurrent: true,
  }),
});

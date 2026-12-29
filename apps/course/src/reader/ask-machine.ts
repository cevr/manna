import { Schema } from 'effect';
import { Event, Machine, State } from 'effect-machine';

/** Where the questions beside one paragraph are: one asked, or its answer shown. */
export const AskState = State({
  Asking: { at: Schema.Int },
  Shown: { at: Schema.Int },
});
export type AskState = typeof AskState.Type;

export const AskEvent = Event({
  /** Shows the answer of the question at `at`, whichever was asked. */
  Show: { at: Schema.Int },
  /** Asks the question again whose answer is shown. */
  Hide: {},
  Back: {},
  Next: {},
  /** The reader said whether he had it; the next question follows, and the last one is asked again. */
  Marked: {},
  /** Every mark was cleared: the first question once more. */
  Cleared: {},
});
export type AskEvent = typeof AskEvent.Type;

/** The questions of one paragraph, from the one at `start` of those up to `last`. */
export const askMachine = (start: number, last: number) =>
  Machine.make({ state: AskState, event: AskEvent, initial: AskState.Asking({ at: start }) })
    .on(AskState.Asking, AskEvent.Show, ({ event }) =>
      AskState.Shown({ at: Math.min(last, Math.max(0, event.at)) }),
    )
    .on(AskState.Shown, AskEvent.Hide, ({ state }) => AskState.Asking({ at: state.at }))
    .on(AskState.Asking, AskEvent.Back, ({ state }) =>
      AskState.Asking({ at: Math.max(0, state.at - 1) }),
    )
    .on(AskState.Asking, AskEvent.Next, ({ state }) =>
      AskState.Asking({ at: Math.min(last, state.at + 1) }),
    )
    .on(AskState.Shown, AskEvent.Marked, ({ state }) =>
      AskState.Asking({ at: Math.min(last, state.at + 1) }),
    )
    .on([AskState.Asking, AskState.Shown], AskEvent.Cleared, () => AskState.Asking({ at: 0 }));

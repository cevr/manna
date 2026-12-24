import { Schema } from 'effect';
import { Event, Machine, State } from 'effect-machine';

/**
 * How a reader comes to rest on a stop. The words, the letterforms and the reader's own hand race,
 * and whichever comes first, a reader who has moved himself is not moved again until he asks for a
 * place. Which stop, section or quotation he asked for is the address's, and is not kept here.
 */
export const ArriveState = State({
  /** The words are on their way; `moved` when the reader has already moved himself. */
  Fetching: { moved: Schema.Boolean },
  /** The place asked for is held at the top; each new `time` puts it there again. */
  Placing: { time: Schema.Int },
  /** The page is the reader's. */
  Reading: {},
});
export type ArriveState = typeof ArriveState.Type;

export const ArriveEvent = Event({
  /** The words are on the page. */
  Arrived: {},
  /** The address names a place to go to. */
  Asked: {},
  /** The page has changed size under the reader. */
  Shifted: {},
  /** The reader scrolled, or pressed a key that does. */
  Moved: {},
  /** The letterforms are in and laid out, so nothing more will move the text put there at `time`. */
  Settled: { time: Schema.Int },
});
export type ArriveEvent = typeof ArriveEvent.Type;

/** The machine of one stop, from its address to the reader at rest on it. */
export const arriveMachine = Machine.make({
  state: ArriveState,
  event: ArriveEvent,
  initial: ArriveState.Fetching({ moved: false }),
})
  .on(ArriveState.Fetching, ArriveEvent.Moved, () => ArriveState.Fetching({ moved: true }))
  .on(ArriveState.Fetching, ArriveEvent.Asked, () => ArriveState.Fetching({ moved: false }))
  .on(ArriveState.Fetching, ArriveEvent.Arrived, ({ state }): ArriveState => {
    if (state.moved) return ArriveState.Reading;
    return ArriveState.Placing({ time: 1 });
  })
  .on(ArriveState.Placing, ArriveEvent.Asked, ({ state }) =>
    ArriveState.Placing({ time: state.time + 1 }),
  )
  .on(ArriveState.Placing, ArriveEvent.Shifted, ({ state }) =>
    ArriveState.Placing({ time: state.time + 1 }),
  )
  .on(ArriveState.Placing, ArriveEvent.Moved, () => ArriveState.Reading)
  .on(ArriveState.Placing, ArriveEvent.Settled, ({ state, event }): ArriveState => {
    if (event.time === state.time) return ArriveState.Reading;
    return state;
  })
  .on(ArriveState.Reading, ArriveEvent.Asked, () => ArriveState.Placing({ time: 1 }));

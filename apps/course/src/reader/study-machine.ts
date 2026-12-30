import { Schema } from 'effect';
import { Event, Machine, State } from 'effect-machine';

/** How one passage stands: to be read, or covered while a question is asked, or uncovered to show its answer. */
export const StudyState = State({
  Open: {},
  Covered: { at: Schema.Int },
  Uncovered: { at: Schema.Int },
});
export type StudyState = typeof StudyState.Type;

export const StudyEvent = Event({
  /** Covers the passage and asks the question at `at`. */
  Cover: { at: Schema.Int },
  Uncover: {},
  /** Uncovers the passage at the question at `at`, however it stood: it was so when the page was left. */
  Show: { at: Schema.Int },
  /** The reader said whether he had it; the next question follows, and after the last the passage is open. */
  Marked: {},
  /** Back to reading, from any question. */
  Stop: {},
});
export type StudyEvent = typeof StudyEvent.Type;

/** A passage whose questions run from 0 to `last`. */
export const studyMachine = (last: number) => {
  const held = (at: number) => Math.min(last, Math.max(0, at));
  const every = [StudyState.Open, StudyState.Covered, StudyState.Uncovered] as const;
  return Machine.make({ state: StudyState, event: StudyEvent, initial: StudyState.Open })
    .on([...every], StudyEvent.Cover, ({ event }) => StudyState.Covered({ at: held(event.at) }))
    .on([...every], StudyEvent.Show, ({ event }) => StudyState.Uncovered({ at: held(event.at) }))
    .on(StudyState.Covered, StudyEvent.Uncover, ({ state }) =>
      StudyState.Uncovered({ at: state.at }),
    )
    .on(StudyState.Uncovered, StudyEvent.Marked, ({ state }) => {
      if (state.at >= last) return StudyState.Open;
      return StudyState.Covered({ at: state.at + 1 });
    })
    .on([StudyState.Covered, StudyState.Uncovered], StudyEvent.Stop, () => StudyState.Open);
};

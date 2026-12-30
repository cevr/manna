import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';
import { simulate } from 'effect-machine';

import { StudyEvent, studyMachine, StudyState } from './study-machine.ts';

const after = (...events: ReadonlyArray<StudyEvent>) =>
  Effect.runSync(simulate(studyMachine(2), events)).finalState;

describe('a passage of the study', () => {
  test('is covered, uncovered and marked, and the next question covers it again', () => {
    expect(after(StudyEvent.Cover({ at: 0 }))).toEqual(StudyState.Covered({ at: 0 }));
    expect(after(StudyEvent.Cover({ at: 0 }), StudyEvent.Uncover)).toEqual(
      StudyState.Uncovered({ at: 0 }),
    );
    expect(after(StudyEvent.Cover({ at: 0 }), StudyEvent.Uncover, StudyEvent.Marked)).toEqual(
      StudyState.Covered({ at: 1 }),
    );
  });

  test('is open to read after its last question', () => {
    expect(after(StudyEvent.Cover({ at: 2 }), StudyEvent.Uncover, StudyEvent.Marked)).toEqual(
      StudyState.Open,
    );
  });

  test('cannot be marked or uncovered before it was covered, nor marked while it is', () => {
    expect(after(StudyEvent.Marked)).toEqual(StudyState.Open);
    expect(after(StudyEvent.Uncover)).toEqual(StudyState.Open);
    expect(after(StudyEvent.Cover({ at: 1 }), StudyEvent.Marked)).toEqual(
      StudyState.Covered({ at: 1 }),
    );
  });

  test('stands again as it was left, and opens when the reader stops', () => {
    expect(after(StudyEvent.Show({ at: 1 }))).toEqual(StudyState.Uncovered({ at: 1 }));
    expect(after(StudyEvent.Show({ at: 9 }))).toEqual(StudyState.Uncovered({ at: 2 }));
    expect(after(StudyEvent.Show({ at: 1 }), StudyEvent.Stop)).toEqual(StudyState.Open);
    expect(after(StudyEvent.Cover({ at: 1 }), StudyEvent.Stop)).toEqual(StudyState.Open);
  });
});

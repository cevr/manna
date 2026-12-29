import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';
import { simulate } from 'effect-machine';

import { AskEvent, askMachine, AskState } from './ask-machine.ts';

const after = (start: number, ...events: ReadonlyArray<AskEvent>) =>
  Effect.runSync(simulate(askMachine(start, 2), events)).finalState;

describe('the questions beside a paragraph', () => {
  test('show an answer, and go on to the next question once it is marked', () => {
    expect(after(0, AskEvent.Show({ at: 0 }))).toEqual(AskState.Shown({ at: 0 }));
    expect(after(0, AskEvent.Show({ at: 0 }), AskEvent.Marked)).toEqual(AskState.Asking({ at: 1 }));
  });

  test('cannot be marked before the answer is shown', () => {
    expect(after(0, AskEvent.Marked)).toEqual(AskState.Asking({ at: 0 }));
  });

  test('show the answer that was shown when the page was left, and hide it', () => {
    expect(after(0, AskEvent.Show({ at: 2 }))).toEqual(AskState.Shown({ at: 2 }));
    expect(after(0, AskEvent.Show({ at: 2 }), AskEvent.Hide)).toEqual(AskState.Asking({ at: 2 }));
  });

  test('stay within the paragraph', () => {
    expect(after(0, AskEvent.Back)).toEqual(AskState.Asking({ at: 0 }));
    expect(after(2, AskEvent.Next)).toEqual(AskState.Asking({ at: 2 }));
    expect(after(2, AskEvent.Show({ at: 2 }), AskEvent.Marked)).toEqual(AskState.Asking({ at: 2 }));
  });

  test('begin again when the marks are cleared', () => {
    expect(after(2, AskEvent.Show({ at: 2 }), AskEvent.Cleared)).toEqual(
      AskState.Asking({ at: 0 }),
    );
  });
});

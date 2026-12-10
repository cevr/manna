import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { stateOf } from './held';

describe('the state the list’s now-playing mark reads', () => {
  test('is the idle stand-in with no player provided', () => {
    expect(stateOf(Option.none(), 'idle')).toBe('idle');
  });
  test('is the provided player’s own state', () => {
    expect(stateOf(Option.some({ state: 'held 100' }), 'idle')).toBe('held 100');
  });
});

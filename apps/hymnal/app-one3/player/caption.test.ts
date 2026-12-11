/**
 * The sheet's caption under its hymn (`src/player/caption.ts`, shared with v2,
 * H14): each state's line, and a failure read as offline or not.
 */

import { describe, expect, test } from 'bun:test';

import { captionOf } from '~/player/caption';

describe('the sheet’s caption', () => {
  test('says what the player is doing in each state', () => {
    const said = (
      ['Idle', 'Loading', 'Playing', 'Buffering', 'Paused', 'Ended', 'Stopped'] as const
    ).map((_tag) => captionOf({ _tag }));
    expect(said).toEqual([
      'Recording',
      'Loading the recording…',
      'Playing',
      'Loading the recording…',
      'Paused',
      'Played to the end',
      'Paused',
    ]);
  });
  test('tells a failure offline from one that could not play', () => {
    expect(captionOf({ _tag: 'Failed', offline: true })).toBe('The recording needs a connection.');
    expect(captionOf({ _tag: 'Failed', offline: false })).toBe(
      'The recording could not be played.',
    );
  });
});

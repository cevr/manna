/** The cue log's lines (`cueLog.ts`): a cue told and felt, one told and silenced, and a tick inside the floor, each with the body the Feel gave it. */

import { describe, expect, test } from 'bun:test';

import { type Cue, plain } from '~/feel/cue';

import { loggedFeel } from './cueLog';

const told = (cues: ReadonlyArray<readonly [Cue, boolean]>) => {
  const lines: string[] = [];
  const played: string[] = [];
  let on = true;
  const tell = loggedFeel(
    {
      haptics: { play: (haptic) => played.push(haptic._tag) },
      sound: { play: (sound) => played.push(sound) },
      on: () => on,
      now: () => 0,
    },
    (line) => lines.push(line),
  );
  for (const [cue, switched] of cues) {
    on = switched;
    tell(cue);
  }
  return { lines, played };
};

describe('the cue log', () => {
  test('writes each cue with the haptic and the sound it was given, both still played', () => {
    expect(
      told([
        [{ _tag: 'detent', dial: 'hundreds', at: 2 }, true],
        [{ _tag: 'section', place: 3 }, true],
      ]),
    ).toEqual({
      lines: [
        'detent hundreds 2 haptic=selection sound=thock',
        'section 3 haptic=impact-light sound=none',
      ],
      played: ['selection', 'thock', 'impact'],
    });
  });

  test('says none for a cue the switch silenced and for a tick inside the floor', () => {
    expect(
      told([
        [plain('tab'), false],
        [plain('seek-tick'), true],
        [plain('seek-tick'), true],
      ]),
    ).toEqual({
      lines: [
        'tab haptic=none sound=none',
        'seek-tick haptic=selection sound=none',
        'seek-tick haptic=none sound=none',
      ],
      played: ['selection'],
    });
  });
});

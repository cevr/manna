import { expect, test } from 'bun:test';

import { Cue, cueAt, scriptOf } from './script';

const low = Cue.Tone({ feed: { string: 'A2', cents: -12 } });

test('a script is its tones, silences and end, frame by frame, and silence once over', () => {
  const script = scriptOf('A2:-12 2\n- 1\ninterruption\nA2:-12 1\n');
  expect(script).toEqual([low, low, Cue.Silence(), Cue.Interruption(), low]);
  expect(cueAt(script, 0)).toEqual(low);
  expect(cueAt(script, 5)).toEqual(Cue.Silence());
});

test('the seam of a plain fed link, and a tone the tuner cannot be fed, are no script', () => {
  expect(scriptOf('1')).toEqual([]);
  expect(scriptOf('A2:-120 4')).toEqual([]);
});

import { useAtomSet, useAtomValue } from '@manna/atom-solid';
import { Effect, Fiber } from 'effect';
import { createEffect, For } from 'solid-js';

import { type Face, faceAtom, FACES, isFace, setFace } from './face.ts';

const ALL = Object.keys(FACES).filter(isFace);

/** The choice of the face the running text is set in, in the head of every page. */
export const FaceChoice = () => {
  const face = useAtomValue(() => faceAtom);
  const choose = useAtomSet(() => faceAtom);
  createEffect(
    () => face(),
    (now: Face) => {
      const setting = Effect.runFork(setFace(now));
      return () => void Effect.runFork(Fiber.interrupt(setting));
    },
  );
  return (
    <label class="face">
      <span>Typeface</span>
      <select
        value={face()}
        onChange={(event) => {
          const { value } = event.currentTarget;
          if (isFace(value)) choose(value);
        }}
      >
        <For each={ALL}>
          {(each) => (
            <option value={each} selected={each === face()}>
              {FACES[each].name}
            </option>
          )}
        </For>
      </select>
    </label>
  );
};

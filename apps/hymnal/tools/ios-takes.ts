/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTernary -- the simulator's films judged, a host boundary: each film is a take of the screen. */

/** One film's judgement: how many frames it has, what it showed, and whether that is right. */
export interface Take {
  readonly frames: number;
  readonly ok: boolean;
  readonly seen: string;
}

/**
 * Three films, every one judged and every one right for the check to pass,
 * since a fault some opens have is in one film and not the next. None is
 * taken again: the recorder writes a frame only when the screen changes, so
 * one that stops and an app that stands still leave the same film. A film
 * with no frames is the recorder's failure, and says so.
 */
export const everyTake = async (take: (name: string) => Promise<Take>) => {
  const seen: string[] = [];
  let ok = true;
  for (const film of [1, 2, 3]) {
    const { frames, ok: right, seen: said } = await take(`${film}`);
    ok &&= right && frames > 0;
    seen.push(
      frames === 0
        ? `film ${film} FAILED, the recorder's: it wrote no frames`
        : `film ${film} ${right ? 'right' : 'WRONG'}: ${said}`,
    );
  }
  return { ok, seen: seen.join('; ') };
};

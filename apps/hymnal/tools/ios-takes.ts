/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- the simulator's films judged, a host boundary: each film is a take of the screen. */

/** One film's judgement: what it showed, whether that is right, and, when the recorder left it unreadable, the sign of it. */
export interface Take {
  readonly ok: boolean;
  readonly seen: string;
  readonly unread?: string;
}

const RETAKES = 2;

/** How many frames alike in the midst of a motion name the recorder's stop: four at 60 a second are 50 ms with nothing new, where a moving screen gives a new frame every 17 ms or so. */
const STOPPED = 4;

/**
 * The sign, if a film at 60 frames a second bears one, that the recorder
 * lost part of what it filmed: no frames at all, or `STOPPED` frames alike
 * in a row while `moving` reads the screen as under way. A motion that is
 * short, small or missing bears neither: it reads wrong.
 */
export const recorderStop = <A>(
  frames: ReadonlyArray<A>,
  moving: (frame: A) => boolean,
  alike: (a: A, b: A) => boolean,
) => {
  if (frames.length === 0) return 'the recorder wrote no frames';
  let run = 0;
  for (const [i, frame] of frames.entries()) {
    const before = frames[i - 1];
    run = moving(frame) ? (before !== undefined && alike(before, frame) ? run + 1 : 1) : 0;
    if (run === STOPPED) return `the recorder stopped mid-motion for ${STOPPED} frames or more`;
  }
  return undefined;
};

/**
 * Three films, every one judged and every one right for the check to pass,
 * since a fault some opens have is in one film and not the next. A film the
 * recorder left unreadable is taken again, at most twice, and the answer says
 * so with its sign; one still unreadable fails the check.
 */
export const everyTake = async (take: (name: string) => Promise<Take>) => {
  const seen: string[] = [];
  let ok = true;
  for (const film of [1, 2, 3]) {
    let last = await take(`${film}`);
    for (let again = 1; again <= RETAKES && last.unread !== undefined; again++) {
      seen.push(`film ${film} unread (${last.unread}: ${last.seen}), retaken`);
      last = await take(`${film}-${again}`);
    }
    ok &&= last.ok && last.unread === undefined;
    const sign = last.unread === undefined ? '' : ` unread: ${last.unread}`;
    seen.push(`film ${film} ${last.ok ? 'right' : 'WRONG'}${sign}: ${last.seen}`);
  }
  return { ok, seen: seen.join('; ') };
};

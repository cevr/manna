/**
 * The bar's key button and its dials bound to the stores, the model of
 * `thumb.ts` held for one hymn's page: chords on or off for every hymn, the
 * hymn's move, whether the dials are open, and a reset's wait for its close
 * (`RESET_WAIT`). React and the stores alone, so the v2 app
 * (`Dials.tsx`) and the One 3 app share it.
 */

import type * as Chord from '@manna/hymnal/chord';
import { useAtom, useAtomValue } from '@effect/atom-react';
import { Clock, Duration, Effect, Fiber, Option } from 'effect';
import type * as Atom from 'effect/reactivity/Atom';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { useCue } from '~/feel/cue';
import { type ChordBook, hasChords, type Move } from '~/hymns/chords';
import { type ChordStyle, styled } from '~/hymns/simple';

import { isStill, RESET_WAIT, step, type Thumb, ThumbEvent } from './thumb';

/** What the key model reads and sets: chords on or off, each hymn's move, the chord style and the hymns' chords. */
export interface ThumbReader {
  readonly chords: Atom.Writable<boolean>;
  readonly style: Atom.Atom<ChordStyle>;
  readonly move: (number: number) => Atom.Writable<Move>;
  readonly book: ChordBook;
}

/**
 * The key model of hymn `number`'s page, bound to `chordReader`'s stores,
 * and its printed key if it has chords; a reset's wait for its close runs on
 * `clock`.
 */
export const useThumbOn = (chordReader: ThumbReader, clock: Clock.Clock, number: number) => {
  const [chords, setChords] = useAtom(chordReader.chords);
  const [move, setMove] = useAtom(chordReader.move(number));
  const style = useAtomValue(chordReader.style);
  const book = useMemo(() => chordReader.book.of(number), [chordReader.book, number]);
  const printed = useMemo(
    () =>
      book.pipe(
        Option.filter(hasChords),
        Option.map((c) => styled(c, style).key),
      ),
    [book, style],
  );
  const [open, setOpen] = useState(false);
  const [resets, setResets] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const [openOn, setOpenOn] = useState(number);
  if (openOn !== number) {
    setOpenOn(number);
    setOpen(false);
    setWaiting(false);
  }
  if (open && !chords) {
    setOpen(false);
    setWaiting(false);
  }
  const cue = useCue();
  const now = useRef<Thumb>({ chords, move, open });
  now.current = { chords, move, open };
  const apply = (event: ThumbEvent) => {
    const key = Option.orElse(printed, () =>
      Option.liftPredicate(noKey, () => keyless(event, now.current.chords)),
    );
    for (const printedKey of Option.toArray(key)) {
      const next = step(printedKey, now.current, event);
      const was = now.current;
      now.current = next.state;
      if (next.state.chords !== was.chords) setChords(next.state.chords);
      if (!sameMove(next.state.move, was.move)) setMove(next.state.move);
      if (next.state.open !== was.open) setOpen(next.state.open);
      for (const cued of next.cues) cue(cued);
      if (!ThumbEvent.$is('Reset')(event) || isStill(was.move)) continue;
      setResets((count) => count + 1);
      setWaiting(next.state.open);
    }
  };
  const latest = useRef(apply);
  useLayoutEffect(() => {
    latest.current = apply;
  });
  /** A touch of the reader's: it ends any wait for a reset's close. */
  const keep = useCallback(() => setWaiting(false), []);
  const send = useCallback((event: ThumbEvent) => {
    setWaiting(false);
    latest.current(event);
  }, []);
  useEffect(() => {
    if (!waiting) return;
    const closing = Effect.runFork(
      Effect.sleep(Duration.millis(RESET_WAIT)).pipe(
        Effect.andThen(
          Effect.sync(() => {
            setWaiting(false);
            latest.current(ThumbEvent.ResetShown());
          }),
        ),
        Effect.provideService(Clock.Clock, clock),
      ),
    );
    return () => {
      Effect.runFork(Fiber.interrupt(closing));
    };
  }, [waiting, resets, clock]);
  const state = useMemo(() => ({ chords, move, open }), [chords, move, open]);
  return useMemo(
    () => ({ printed, state, send, keep, resets }),
    [printed, state, send, keep, resets],
  );
};

export type BoundThumb = ReturnType<typeof useThumbOn>;

/** The key a hymn with no chords steps from: a hold, a tap on the page and the switch's tap read none. */
const noKey: Chord.Key = { tonic: 'C', minor: false };

/**
 * The events a hymn with no chords takes: a hold, a tap on the page, and a
 * tap while chords are off, which turns them on (the key button is the
 * chords switch on every hymn's page). With chords on a tap opens nothing.
 */
const keyless = (event: ThumbEvent, chords: boolean) =>
  ThumbEvent.$is('Hold')(event) ||
  ThumbEvent.$is('TapPage')(event) ||
  (ThumbEvent.$is('Tap')(event) && !chords);

const sameMove = (a: Move, b: Move) => a.transpose === b.transpose && a.capo === b.capo;

/**
 * The pictures home draws, loaded once for the app's life and held, unseen,
 * beside every screen. iOS loads a picture after it has painted the screen
 * that asks for it, so a greeting drawn at once would stand some frames
 * without its icon; home waits on these, and a screen that comes back finds
 * its pictures loaded.
 */

import { useEffect, useRef, useState } from 'react';

import type { HomeIcon } from '~/home';
import type { Scheme } from '~/theme';

import { iconUrl } from './Icon';

/** The icons home itself draws: the greeting's, by the hour, and Add a list's. */
const DRAWN: ReadonlyArray<HomeIcon> = ['sun', 'moon', 'add'];
const SCHEMES: ReadonlyArray<Scheme> = ['light', 'dark'];

/** Each picture home may draw, in both schemes. */
export const HELD: ReadonlyArray<string> = DRAWN.flatMap((name) =>
  SCHEMES.map((scheme) => iconUrl(name, scheme)),
);

/** Holds home's pictures; `onHeld` is told once each has loaded, or failed, so a picture that cannot be read never keeps home away. */
export function HeldIcons({ onHeld }: { readonly onHeld: () => void }) {
  const [settled, setSettled] = useState<ReadonlySet<string>>(() => new Set());
  const told = useRef(onHeld);
  told.current = onHeld;
  const settle = (src: string) => () => setSettled((all) => new Set([...all, src]));
  const all = settled.size === HELD.length;
  useEffect(() => {
    if (all) told.current();
  }, [all]);
  return (
    <div aria-hidden style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}>
      {HELD.map((src) => (
        <img
          key={src}
          aria-hidden
          alt=""
          src={src}
          onLoad={settle(src)}
          onError={settle(src)}
          style={{ position: 'absolute', width: 28, height: 28 }}
        />
      ))}
    </div>
  );
}

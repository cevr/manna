/**
 * A player bar button's mark on the web, drawn as v2's (`src/player/BarMark.tsx`):
 * a speaker with waves while sound is on and with a slash while it is off,
 * play, pause, again and retry, 22 points, in `tint`, hidden from
 * assistive technology (the button names it).
 */

import type { CSSProperties } from 'one/jsx';
import type { ReactNode } from 'react';
import { pick } from './pick';

export type Mark = 'sound-on' | 'sound-off' | 'play' | 'pause' | 'again' | 'retry';

const at = (style: CSSProperties): CSSProperties => ({ position: 'absolute', ...style });
const clear = 'transparent';

const speaker = (tint: string): ReactNode => [
  <div
    key="body"
    style={at({ left: 1, top: 8, width: 5, height: 6, borderRadius: 1, backgroundColor: tint })}
  />,
  <div
    key="cone"
    style={at({
      left: 2,
      top: 4,
      width: 0,
      height: 0,
      borderStyle: 'solid',
      borderWidth: '7px 8px 7px 0',
      borderColor: `${clear} ${tint} ${clear} ${clear}`,
    })}
  />,
];

const wave = (key: string, box: CSSProperties, tint: string) => (
  <div
    key={key}
    style={at({ ...box, borderStyle: 'solid', borderWidth: '0 2px 0 0', borderColor: tint })}
  />
);

const turn = (tint: string, flip: boolean): ReactNode => (
  <div
    style={{
      position: 'relative',
      width: 22,
      height: 22,
      transform: pick(flip, 'scaleX(-1)', 'none'),
    }}
  >
    <div
      style={at({
        left: 3,
        top: 3,
        width: 16,
        height: 16,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 2,
        borderRadius: 8,
        borderColor: `${clear} ${tint} ${tint} ${tint}`,
        transform: 'rotate(45deg)',
      })}
    />
    <div
      style={at({
        left: 14,
        top: 0,
        width: 0,
        height: 0,
        borderStyle: 'solid',
        borderWidth: '4px 0 4px 6px',
        borderColor: `${clear} ${clear} ${clear} ${tint}`,
        transform: 'rotate(45deg)',
      })}
    />
  </div>
);

const drawingOf = (mark: Mark, tint: string): ReactNode => {
  if (mark === 'sound-on')
    return [
      speaker(tint),
      wave('near', { left: 9, top: 7, width: 6, height: 8, borderRadius: 4 }, tint),
      wave('far', { left: 10, top: 3, width: 10, height: 16, borderRadius: 8 }, tint),
    ];
  if (mark === 'sound-off')
    return [
      speaker(tint),
      <div
        key="slash"
        style={at({
          left: 10,
          top: -1,
          width: 2,
          height: 24,
          borderRadius: 1,
          backgroundColor: tint,
          transform: 'rotate(-45deg)',
        })}
      />,
    ];
  if (mark === 'play')
    return (
      <div
        style={at({
          left: 5,
          top: 2,
          width: 0,
          height: 0,
          borderStyle: 'solid',
          borderWidth: '9px 0 9px 15px',
          borderColor: `${clear} ${clear} ${clear} ${tint}`,
        })}
      />
    );
  if (mark === 'pause')
    return [4, 13].map((left) => (
      <div
        key={left}
        style={at({ left, top: 3, width: 5, height: 16, borderRadius: 1, backgroundColor: tint })}
      />
    ));
  return turn(tint, mark === 'again');
};

export function BarMark({ mark, tint }: { readonly mark: Mark; readonly tint: string }) {
  return (
    <div
      aria-hidden
      data-testid={`mark-${mark}`}
      style={{ position: 'relative', width: 22, height: 22 }}
    >
      {drawingOf(mark, tint)}
    </div>
  );
}

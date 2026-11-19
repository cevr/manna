import { drawing, fullCard, write } from '@manna/film/canvas';
import { lerp } from '@manna/film/core';
import { CARD_STYLE } from '../../in-its-order/card.ts';
import { fonts, palette as P } from '../../in-its-order/palette.ts';
import { TITLE } from '../script.ts';

/** The title's type on black: gold serif small caps, centred. */
const NAME = {
  family: fonts.display,
  size: 92,
  weight: 600,
  color: P.gold,
  align: 'center',
  tracking: 0.08,
} as const;

/** Fill the frame with the night. */
const night = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
  ctx.fillStyle = P.night;
  ctx.fillRect(0, 0, w, h);
};

export const title = drawing({
  timeline: {
    rise: { at: 'start', offset: 0.2, dur: 1.2, ease: 'outCubic' },
  },
  draw: (f) => {
    const { ctx, w, h } = f;
    night(ctx, w, h);
    const rise = f.at('rise');
    ctx.save();
    ctx.scale(w / 1920, w / 1920);
    write(ctx, TITLE.toUpperCase(), 960, lerp(560, 540, rise), NAME, f.hand('title'), {
      alpha: rise,
      boil: 0,
    });
    ctx.restore();
  },
});

export const thesis = drawing({
  timeline: {
    card: { mark: 'grow', until: { at: 'end' } },
  },
  draw: (f) => night(f.ctx, f.w, f.h),
  cards: [
    {
      cue: 'card',
      from: 'grow',
      payoff: 'Grow',
      draw: (f, words) => fullCard(f, words, CARD_STYLE),
    },
  ],
});

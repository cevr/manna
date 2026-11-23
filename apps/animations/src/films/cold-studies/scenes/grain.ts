import { drawing } from '@manna/film/canvas';
import { paperGrain } from '../looks/paper/grain.ts';
import { pixelGrain } from '../looks/pixel-stack/grain.ts';
import { GRAIN } from '../palette.ts';

/**
 * The beat's light by its look: none in either, and the paper look under all
 * the film's vignette, as with no light named; the pixel look under none of
 * it, so every pixel keeps its palette colour.
 */
const LIGHT = {
  paper: { color: '#ffffff', amount: 0, vignette: 1 },
  pixel: { color: '#ffffff', amount: 0, vignette: 0 },
} as const;

export const grain = drawing({
  timeline: {
    open: { at: 'start', until: 'sow', track: 'world' },
    walk: { at: 'speech', until: 'sleeps', ease: 'linear', track: 'sower' },
    sow: { mark: 'sow', until: 'sleeps', ease: 'linear', track: 'sower' },
    sleep: { mark: 'sleeps', dur: 0.7, track: 'light' },
    wake: { mark: 'sleeps', word: 'gets', dur: 0.9, track: 'light' },
    sprout: { mark: 'knoweth', until: 'first', track: 'field' },
    blade: { mark: 'first', word: 'blade', dur: 0.6, track: 'stalk' },
    ear: { mark: 'first', word: 'ear', dur: 0.6, track: 'stalk' },
    corn: { mark: 'first', word: 'corn', dur: 0.6, track: 'stalk' },
    push: { mark: 'first', until: { at: 'end' }, ease: 'inOutSine', track: 'camera' },
    grow: { mark: 'watch', until: { at: 'end' }, ease: 'inOutSine', track: 'stalk' },
    snail: { mark: 'quiet', until: { at: 'end' }, ease: 'linear', track: 'snail' },
  },
  drift: 0,
  light: () => LIGHT[GRAIN],
  draw: (f): void => (GRAIN === 'pixel' ? pixelGrain(f) : paperGrain(f)),
});

/** What the paper look draws the grain beat with. */
export type GrainFrame = Parameters<typeof grain.draw>[0];

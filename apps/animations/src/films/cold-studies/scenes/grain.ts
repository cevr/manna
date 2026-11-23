import { drawing } from '@manna/film/canvas';
import { GRAIN, type GrainLevel } from '../palette.ts';
import { paperGrain } from '../looks/paper/grain.ts';
import { stackGrain } from '../looks/paper-stack/grain.ts';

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
    bladeUp: { mark: 'first', word: 'blade', dur: 1.0, ease: 'linear', track: 'slices' },
    earUp: { mark: 'first', word: 'ear', dur: 1.3, ease: 'linear', track: 'slices' },
    ripen: { mark: 'first', word: 'corn', dur: 1.1, ease: 'linear', track: 'slices' },
    bow: { mark: 'first', word: 'corn', dur: 2.4, ease: 'inOutSine', track: 'bow' },
  },
  drift: 0,
  draw: (f): void => DRAWS[GRAIN](f),
});

/** What a look draws the grain beat with. */
export type GrainFrame = Parameters<typeof grain.draw>[0];

/** The grain beat's drawing at each level of its look (`palette.ts` `looks.grain`). */
const DRAWS: Record<GrainLevel, (f: GrainFrame) => void> = {
  paper: paperGrain,
  stack: stackGrain,
};

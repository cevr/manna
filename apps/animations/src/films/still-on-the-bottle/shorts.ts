import type { Shorts } from '@manna/film/core';

/** One scene played whole in a short. */
const whole = (scene: string) => ({ scene, from: { at: 'start' }, to: { at: 'end' } }) as const;

/**
 * The film whole as a vertical (owner, 2026-11-19: the 9:16 at full length,
 * not a cut): every scene from its start to its end, back to back, the
 * first from the guest's first word so it opens on his voice. It runs
 * past a short's 90 s (`film check --short` names it), by design.
 */
export const shorts = [
  {
    id: 'whole',
    title: 'Still on the Bottle',
    hook: 'Could somebody fill my bottle?',
    spans: [
      { scene: 'cold', from: { mark: 'bottle' }, to: { at: 'end' } },
      whole('question'),
      whole('milk'),
      whole('teeth'),
      whole('dish'),
      whole('turn'),
      whole('act'),
      whole('button'),
      whole('title'),
      whole('thesis'),
    ],
  },
] as const satisfies Shorts;

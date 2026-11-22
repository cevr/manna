/** The types of the parts of papercraft's countryside.js (MIT, ../LICENSE) the paper study uses. */
import type { Outline, Paint, Rnd } from '../lib/paperkit-2d.js';

export const shape: {
  tree(
    r: Rnd,
    o?: { w?: number; h?: number; trunk?: number; lobes?: number; depth?: number; canopy?: number },
  ): Array<[number, number]>;
  pine(r: Rnd, o?: { w?: number; h?: number; tiers?: number }): Array<[number, number]>;
  hill(r: Rnd, o?: { w?: number; h?: number; bumps?: number; n?: number }): Array<[number, number]>;
  mound(
    r: Rnd,
    o?: { w?: number; h?: number; lobes?: number; depth?: number; n?: number },
  ): Array<[number, number]>;
};

export function paintTree(
  colors: { leaf: string; trunk?: string; accents?: readonly [string, string]; ink?: string },
  o?: { trunkTop?: number; leaves?: number; branches?: number; berries?: number | null },
): Paint;
export function paintBush(
  colors: {
    leaf: string;
    inner?: string;
    stem?: string;
    grass?: string;
    accents?: readonly [string, string];
  },
  o?: { bands?: number; flowers?: boolean; motifs?: boolean; grass?: boolean },
): Paint;
export function paintRock(colors: { stone: string; ink?: string; moss?: string }, o?: { moss?: boolean }): Paint;
export function paintHill(colors: { ground: string; accent?: string; ink?: string }): Paint;
export function paintWood(
  colors: { wood: string },
  o?: { planks?: number; vertical?: boolean },
): Paint;
export function paintMeadow(
  colors: { grass?: string },
  o?: { tufts?: number; flowers?: number },
): Paint;
export type { Outline };

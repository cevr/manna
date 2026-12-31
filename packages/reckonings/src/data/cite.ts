import type { Quote } from '../schema.ts';

/** A quotation from a work of `works.ts`, its paragraph named by the corpus refcode. */
export const cite = (work: string, ref: string, by: string, text: string): Quote => ({
  work,
  ref,
  by,
  text,
});

/** The refcode of a paragraph of Snow's True Midnight Cry of August 22, 1844. */
export const trmc = (page: string) => `TRMC August 22,  1844, page ${page}`;

/** The refcode of a paragraph of the Advent Herald or Signs of the Times of a day. */
export const herald = (day: string, page: string) => `HST ${day}, page ${page}`;

/** The refcode of a paragraph of the Review and Herald of a day. */
export const review = (day: string, page: string) => `ARSH ${day}, page ${page}`;

export const MILLER = 'William Miller';
export const SNOW = 'Samuel S. Snow';
export const EGW = 'Ellen G. White';
export const EDSON = 'Hiram Edson';
export const LITCH = 'Josiah Litch';

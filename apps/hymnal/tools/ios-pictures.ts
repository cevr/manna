/* oxlint-disable effect/noGlobals, effect/noAsyncFunction -- the steps' pictures, a host boundary: it takes screenshots and converts them and films with sips and ffmpeg. */

import { $ } from 'bun';

/** The simulator's screen written to `png`. */
export const shotTo = (udid: string, png: string) =>
  $`xcrun simctl io ${udid} screenshot ${png}`.quiet();
/** `png` as a bitmap at `bmp`. */
export const asBitmap = (png: string, bmp: string) =>
  $`sips -s format bmp ${png} --out ${bmp}`.quiet();
/** The part of `png` `height` by `width` pixels at `y`, `x`, written to `out`. */
export const partOf = (
  png: string,
  part: { readonly x: number; readonly y: number; readonly width: number; readonly height: number },
  out: string,
) =>
  $`sips -c ${part.height} ${part.width} --cropOffset ${part.y} ${part.x} ${png} --out ${out}`.quiet();
/** The frames of `video` through ffmpeg's `filter`, written to `frames` (a numbered name); answers whether it had any. */
export const framesOf = async (video: string, filter: string, frames: string) =>
  (await $`ffmpeg -loglevel error -y -i ${video} -vf ${filter} ${frames}`.nothrow().quiet())
    .exitCode === 0;

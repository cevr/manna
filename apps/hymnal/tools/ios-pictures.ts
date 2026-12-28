/* oxlint-disable effect/noAsyncFunction -- the steps' pictures, a host boundary: it takes screenshots and converts them and films with sips and ffmpeg. */

import { fileIn, numeral, matching, simulator } from './ios-shapes';
import { run, tried } from './ios-spawn';

/** The simulator's screen written to `png`. */
export const shotTo = async (udid: string, png: string) =>
  run(['xcrun', 'simctl', 'io', simulator(udid), 'screenshot', fileIn(png)]);
/** `png` as a bitmap at `bmp`. */
export const asBitmap = async (png: string, bmp: string) =>
  run(['sips', '-s', 'format', 'bmp', fileIn(png), '--out', fileIn(bmp)]);
/** The part of `png` `height` by `width` pixels at `y`, `x`, written to `out`. */
export const partOf = async (
  png: string,
  part: { readonly x: number; readonly y: number; readonly width: number; readonly height: number },
  out: string,
) =>
  run([
    'sips',
    '-c',
    numeral(part.height),
    numeral(part.width),
    '--cropOffset',
    numeral(part.y),
    numeral(part.x),
    fileIn(png),
    '--out',
    fileIn(out),
  ]);

/** The filters a film is read through: frames a second, a part cut out, and a size. */
const filters = /^(fps|crop|scale)=[\w.*/:-]+(,(fps|crop|scale)=[\w.*/:-]+)*$/;
/**
 * The frames of `video` through ffmpeg's `filter`, written to `frames` (a
 * numbered name); answers whether it had any. Each is timed by when it was
 * shown and never by when it is decoded (`+igndts`): the recorder gives two
 * frames of a busy screen one time, and ffmpeg then takes the film's shown
 * times for faulty and goes on by its decode times, 200 ms behind, where
 * `fps` drops the frames it reads as late.
 */
export const framesOf = async (video: string, filter: string, frames: string) => {
  const through = matching("a film's filter", filters, filter);
  const out = await tried([
    'ffmpeg',
    '-loglevel',
    'error',
    '-y',
    '-fflags',
    '+igndts',
    '-i',
    fileIn(video),
    '-vf',
    through,
    fileIn(frames),
  ]);
  return out.exitCode === 0;
};

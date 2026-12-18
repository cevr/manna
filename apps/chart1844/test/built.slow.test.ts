/* oxlint-disable effect/noNodeBuiltinImport -- a check of the built files on disk, a host boundary: it reads dist/ and the sources with node:fs, as the browser test serves them. */

/**
 * The built page carries no byte of the 1850 scan. The holder labels its scan a protected view, so
 * the page draws the 1850 chart as its own redrawing: the only image built is the 1843 scan, byte
 * for byte, nothing in the build names the holder's host, and, where the scan has been fetched
 * into `sources/charts/local/`, no slice of it appears in any built file. It needs `bun run build` first.
 */

import { describe, expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const app = join(import.meta.dir, '..');
const dist = join(app, 'dist');
const charts = join(app, 'sources', 'charts');

const files = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));

const contains = (haystack: Uint8Array, needle: Uint8Array) =>
  Buffer.from(haystack).indexOf(Buffer.from(needle)) >= 0;

describe('the built page', () => {
  test('builds one image, the 1843 scan byte for byte', () => {
    const images = files.filter((file) => /\.(?:jpe?g|png|webp|gif|avif)$/i.test(file));
    expect(images.length).toBe(1);
    expect(images.every((file) => /1843/.test(file))).toBe(true);
    expect(
      images.map((file) =>
        Buffer.from(readFileSync(file)).equals(readFileSync(join(charts, '1843.jpg'))),
      ),
    ).toEqual([true]);
  });

  test('names no host or path of the 1850 scan and inlines no image', () => {
    const named = files.filter((file) => {
      const text = readFileSync(file, 'latin1');
      return /centerforadventistresearch|full-image\.php|local\/1850|1850\.jpg|data:image\/(?:jpe?g|png|webp)/i.test(
        text,
      );
    });
    expect(named).toEqual([]);
  });

  test('holds no slice of the 1850 scan, where it has been fetched', () => {
    const scan = join(charts, 'local', '1850.jpg');
    const slices = [scan]
      .filter((file) => existsSync(file))
      .map((file) => readFileSync(file))
      .flatMap((bytes) =>
        [0.25, 0.5, 0.75]
          .map((at) => Math.floor(bytes.length * at))
          .filter((start) => start + 4096 <= bytes.length)
          .map((start) => bytes.subarray(start, start + 4096)),
      );
    const holding = files.filter((file) => {
      const built = readFileSync(file);
      return slices.some((slice) => contains(built, slice));
    });
    expect(holding).toEqual([]);
  });
});

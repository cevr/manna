/**
 * `bun art/pixel-stack/olive.ts views|strip`: the olive tree's route through
 * the sprite-stacking slicer (github.com/danielwh2/sprite-stacking, MIT).
 *
 * - `views` writes the tree's four pixel views (`olive-views.ts` of the pixel
 *   look) at 8× to `art/pixel-stack/olive.views.png`.
 * - The slicer, run by hand where its Python lives (Pillow and NumPy, never a
 *   dependency of this repo), carves them into `olive.slices.png`:
 *   `uv run --with pillow --with numpy python3 <sprite-stacking>/skills/sprite-stacking/scripts/views_to_slices.py olive.views.png olive.slices.png --slices 46 --round --top-nose down --order reading --shade 0.15`.
 * - `strip` takes that strip into the look's palette and writes it as the
 *   look's data, `src/films/cold-studies/looks/pixel-stack/olive.strip.ts`,
 *   so the film draws the tree with no image to load.
 */
import { BunRuntime, BunServices } from '@effect/platform-bun';
import { Console, Effect, FileSystem, Path, Schema } from 'effect';
import { Command } from 'effect/cli';
import sharp from 'sharp';
import { oliveViews } from '../../src/films/cold-studies/looks/pixel-stack/olive-views.ts';
import { stripOf } from '../../src/films/cold-studies/looks/pixel-stack/strip.ts';

/** How many slices the slicer carves the tree into, and how many pixels a cell of a view is drawn at. */
const SLICES = 46;
const SCALE = 8;

/** The image work failed: sharp could not read or write a file. */
class ImageFailed extends Schema.TaggedError<ImageFailed>()('ImageFailed', {
  file: Schema.String,
  reason: Schema.String,
}) {
  override get message() {
    return `${this.file}: ${this.reason}`;
  }
}

/** The strip is not `SLICES` slices of one width. */
class UnevenStrip extends Schema.TaggedError<UnevenStrip>()('UnevenStrip', {
  width: Schema.Finite,
}) {
  override get message() {
    return `${this.width} px is not ${SLICES} slices of one width`;
  }
}

/** This script's folder, where the views and the slices are kept. */
const HERE = import.meta.dir;

const views = Command.make(
  'views',
  {},
  Effect.fn('art.oliveViews')(function* () {
    const path = yield* Path.Path;
    const out = path.join(HERE, 'olive.views.png');
    const sheet = oliveViews();
    yield* Effect.tryPromise({
      try: () =>
        sharp(sheet.rgb, { raw: { width: sheet.width, height: sheet.height, channels: 3 } })
          .resize(sheet.width * SCALE, sheet.height * SCALE, { kernel: 'nearest' })
          .png()
          .toFile(out),
      catch: (e) => ImageFailed.make({ file: out, reason: String(e) }),
    });
    yield* Console.log(`olive views ${sheet.width * SCALE}x${sheet.height * SCALE} -> ${out}`);
  }),
).pipe(Command.withDescription("Write the olive tree's four pixel views for the slicer"));

const strip = Command.make(
  'strip',
  {},
  Effect.fn('art.oliveStrip')(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const dir = HERE;
    const file = path.join(dir, 'olive.slices.png');
    const { data, info } = yield* Effect.tryPromise({
      try: () => sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true }),
      catch: (e) => ImageFailed.make({ file, reason: String(e) }),
    });
    if (info.width % SLICES !== 0) return yield* UnevenStrip.make({ width: info.width });
    const s = stripOf(
      new Uint8Array(data.buffer, data.byteOffset, data.byteLength),
      info.width,
      info.height,
      SLICES,
    );
    const out = path.join(dir, '../../src/films/cold-studies/looks/pixel-stack/olive.strip.ts');
    yield* fs.writeFileString(
      out,
      [
        `/** The olive tree: ${s.h} slices of ${s.w} × ${s.d}, carved by the sprite-stacking slicer from \`art/pixel-stack/olive.views.png\` and taken into the palette by \`bun art/pixel-stack/olive.ts strip\`. */`,
        `export const OLIVE_STRIP = { w: ${s.w}, d: ${s.d}, h: ${s.h}, runs: '${s.runs}' } as const;`,
        '',
      ].join('\n'),
    );
    yield* Console.log(`olive: ${s.h} slices of ${s.w}x${s.d} -> ${out}`);
  }),
).pipe(
  Command.withDescription(
    "Take the slicer's strip of the olive tree into the pixel look's palette",
  ),
);

const olive = Command.make('olive').pipe(
  Command.withDescription("The olive tree's route through the sprite-stacking slicer"),
  Command.withSubcommands([views, strip]),
);

if (import.meta.main)
  Command.run(olive, { version: '0.1.0' }).pipe(
    Effect.provide(BunServices.layer),
    BunRuntime.runMain,
  );

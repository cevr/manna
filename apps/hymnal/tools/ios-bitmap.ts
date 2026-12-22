/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNullish, effect/noTernary -- the steps' pixels, a host boundary: it reads a picture's file. */

type Rgb = readonly [number, number, number];

/** A BMP's pixels (as `ffmpeg` and `sips` write them), read at device pixels. */
export const bitmap = async (path: string) => {
  const b = Buffer.from(await Bun.file(path).arrayBuffer());
  const offset = b.readUInt32LE(10);
  const width = b.readInt32LE(18);
  const rawHeight = b.readInt32LE(22);
  const height = Math.abs(rawHeight);
  const bpp = b.readUInt16LE(28) / 8;
  const stride = Math.ceil((width * bpp) / 4) * 4;
  const at = (px: number, py: number): Rgb => {
    const x = Math.min(width - 1, Math.max(0, Math.round(px)));
    const y = Math.min(height - 1, Math.max(0, Math.round(py)));
    const row = rawHeight > 0 ? height - 1 - y : y;
    const i = offset + row * stride + x * bpp;
    return [b[i + 2] ?? 0, b[i + 1] ?? 0, b[i] ?? 0];
  };
  return { width, height, at };
};
export type Bitmap = Awaited<ReturnType<typeof bitmap>>;

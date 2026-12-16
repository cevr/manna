/**
 * Where the book's text comes from, pinned: the two scans by URL and
 * SHA-256, archive.org's ABBYY text of copy B, and the commands that turn
 * each scanned page into its readings in a cache folder. A file already in
 * the cache with the right checksum is used as it is; a page already read is
 * not read again.
 *
 * Copy A is the Adventist Archives scan of the Battle Creek 1889 printing;
 * copy B is archive.org's scan of the Toronto 1889 copy (the images of
 * `biblereadingsfor00tororich`, uploaded again as
 * `BibleReadingsForTheHomeCircle1844Edition`), the same plates, with the
 * plates and pages A lacks.
 */

import { Effect, FileSystem, Path, Schema } from 'effect';
import { HttpClient, HttpClientResponse } from 'effect/http';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

/** One pinned file. */
export interface PinnedFile {
  readonly name: string;
  readonly url: string;
  readonly sha256: string;
  readonly file: string;
}

/** A scan and how many pages its PDF has. */
export interface Scan extends PinnedFile {
  readonly copy: 'A' | 'B';
  readonly pages: number;
}

export const SCAN_A: Scan = {
  copy: 'A',
  name: 'Adventist Archives BR1889 (Battle Creek, 1889)',
  url: 'https://documents.adventistarchives.org/Books/BR1889.pdf',
  sha256: 'a80d136c3e1a57f6442b42134234a4e6f7d5c4a52e169b0e3457fe80c98c4a27',
  file: 'A.pdf',
  pages: 593,
};

export const SCAN_B: Scan = {
  copy: 'B',
  name: 'archive.org, the Toronto 1889 copy (biblereadingsfor00tororich)',
  url: 'https://archive.org/download/BibleReadingsForTheHomeCircle1844Edition/biblereadingsforthehomecircle1844.pdf',
  sha256: '8a2b410c327b1c2640b308f2c5a3ee0ccf2794081eb8b88c719dcbfd71a357c0',
  file: 'B.pdf',
  pages: 744,
};

export const ABBYY_B: PinnedFile = {
  name: "archive.org's ABBYY text of copy B",
  url: 'https://archive.org/download/BibleReadingsForTheHomeCircle1844Edition/biblereadingsforthehomecircle1844_djvu.txt',
  sha256: 'a8819336523a85bf305c73258a65526d547f8337ef44b085f61607c00b1f8fbd',
  file: 'B-abbyy.txt',
};

export class SourceError extends Schema.TaggedError<SourceError>()('SourceError', {
  message: Schema.String,
}) {}

/** The cache's file for one reading of one page: `tess`, `vision` or `png`. */
export const pageFile = (
  cache: string,
  copy: 'A' | 'B',
  kind: 'tess' | 'vision' | 'png' | 'tsv',
  pdfPage: number,
) => `${cache}/${copy}/${kind}/p-${String(pdfPage).padStart(3, '0')}.${EXTENSIONS[kind]}`;

const EXTENSIONS = { tess: 'txt', vision: 'txt', png: 'png', tsv: 'tsv' } as const;

export const run = (command: string, args: readonly string[], env: Record<string, string> = {}) =>
  Effect.flatMap(ChildProcessSpawner, (spawner) =>
    spawner.string(
      ChildProcess.make(command, args, { env, extendEnv: true, forceKillAfter: '5 seconds' }),
    ),
  ).pipe(
    Effect.mapError((cause) =>
      SourceError.make({ message: `${command} ${args.join(' ')}: ${String(cause)}` }),
    ),
  );

const sha256Of = (path: string) =>
  run('shasum', ['-a', '256', path]).pipe(Effect.map((out) => out.split(/\s/)[0] ?? ''));

/** The pinned file in `folder`, downloaded when absent; its checksum is
 *  checked either way. */
export const pinned = Effect.fn('br1889.pinned')(function* (folder: string, source: PinnedFile) {
  const fs = yield* FileSystem.FileSystem;
  const path = `${folder}/${source.file}`;
  if (!(yield* fs.exists(path).pipe(Effect.orElseSucceed(() => false)))) {
    const client = yield* HttpClient.HttpClient;
    const bytes = yield* client.get(source.url).pipe(
      Effect.flatMap(HttpClientResponse.filterStatusOk),
      Effect.flatMap((response) => response.arrayBuffer),
      Effect.mapError((cause) => SourceError.make({ message: `${source.url}: ${String(cause)}` })),
    );
    yield* fs.makeDirectory(folder, { recursive: true }).pipe(Effect.orDie);
    yield* fs.writeFile(path, new Uint8Array(bytes)).pipe(Effect.orDie);
  }
  const sha256 = yield* sha256Of(path);
  if (sha256 !== source.sha256)
    return yield* SourceError.make({
      message: `${path}: sha256 ${sha256}, pinned ${source.sha256}`,
    });
  return { path, sha256 };
});

/** Copy A's own OmniPage text layer, as `pdftotext` prints it: one page per
 *  form feed. */
export const omnipageOf = Effect.fn('br1889.omnipage')(function* (pdf: string, cache: string) {
  const fs = yield* FileSystem.FileSystem;
  const out = `${cache}/A-omnipage.txt`;
  if (!(yield* fs.exists(out).pipe(Effect.orElseSucceed(() => false))))
    yield* run('pdftotext', [pdf, out]);
  return yield* fs.readFileString(out).pipe(Effect.orDie);
});

/** Renders and reads every page of `scan` not yet in the cache: `pdftoppm
 *  -r 300 -gray`, then tesseract, then the Vision reader, four pages at a
 *  time. Each file is written under a `.part` name and renamed when whole,
 *  so a run stopped halfway leaves no cut image or empty reading that a
 *  later run would take as read. */
export const readScan = Effect.fn('br1889.readScan')(function* (
  scan: Scan,
  pdf: string,
  cache: string,
  visionReader: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  for (const kind of ['png', 'tess', 'vision'] as const)
    yield* fs
      .makeDirectory(`${cache}/${scan.copy}/${kind}`, { recursive: true })
      .pipe(Effect.orDie);
  const exists = (file: string) => fs.exists(file).pipe(Effect.orElseSucceed(() => false));
  const pages = Array.from({ length: scan.pages }, (_, index) => index + 1);
  yield* Effect.forEach(
    pages,
    (pdfPage) =>
      Effect.gen(function* () {
        const png = pageFile(cache, scan.copy, 'png', pdfPage);
        const tess = pageFile(cache, scan.copy, 'tess', pdfPage);
        const vision = pageFile(cache, scan.copy, 'vision', pdfPage);
        if ((yield* exists(tess)) && (yield* exists(vision))) return;
        if (!(yield* exists(png))) {
          const stem = `${png.slice(0, -4)}.part`;
          yield* run('pdftoppm', [
            '-f',
            String(pdfPage),
            '-l',
            String(pdfPage),
            '-r',
            '300',
            '-gray',
            '-png',
            '-singlefile',
            pdf,
            stem,
          ]);
          yield* fs.rename(`${stem}.png`, png).pipe(Effect.orDie);
        }
        if (!(yield* exists(tess))) {
          const stem = `${tess.slice(0, -4)}.part`;
          yield* run('tesseract', [png, stem], { OMP_THREAD_LIMIT: '1' });
          yield* fs.rename(`${stem}.txt`, tess).pipe(Effect.orDie);
        }
        if (!(yield* exists(vision))) yield* run(visionReader, [path.dirname(vision), png]);
      }),
    { concurrency: 4, discard: true },
  );
});

/** The Vision reader built from `vision-ocr.swift` into the cache (macOS
 *  only). */
export const visionReaderOf = Effect.fn('br1889.visionReader')(function* (
  cache: string,
  source: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const binary = `${cache}/vision-ocr`;
  yield* fs.makeDirectory(cache, { recursive: true }).pipe(Effect.orDie);
  if (!(yield* fs.exists(binary).pipe(Effect.orElseSucceed(() => false))))
    yield* run('swiftc', ['-O', source, '-o', binary]);
  return binary;
});

/** The text of a cached page reading, or '' for a page not read. */
export const cachedText = (
  cache: string,
  copy: 'A' | 'B',
  kind: 'tess' | 'vision',
  pdfPage: number,
) =>
  Effect.flatMap(FileSystem.FileSystem, (fs) =>
    fs.readFileString(pageFile(cache, copy, kind, pdfPage)),
  ).pipe(Effect.orElseSucceed(() => ''));

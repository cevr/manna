/* oxlint-disable effect/noGlobals, effect/noAsyncFunction -- the simulator drive's text reader, a host boundary: it runs a Swift tool over a screenshot, as tools/ios-pilot.ts runs simctl. */

import { fileIn } from './ios-shapes';
import { run } from './ios-spawn';

/** Where the reader is built: the one place `tools/ios-spawn.ts` runs it from. */
const readerPlace = new URL('../node_modules/.cache/ios-words', import.meta.url).pathname;

/**
 * Vision's text recognition over a picture: each line found, its box in the
 * picture's pixels and its words. The accurate model runs on the Neural
 * Engine whatever device the request names, and under load now and then does
 * not load (e5rt error 13); tried three times, it gives way to the fast
 * recognizer, which needs no model. When neither runs the tool fails, so
 * words left unread are never a blank screen.
 */
const source = `import Foundation
import Vision
import AppKit
let url = URL(fileURLWithPath: CommandLine.arguments[1])
guard let image = NSImage(contentsOf: url), let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { exit(2) }
let request = VNRecognizeTextRequest()
request.recognitionLevel = .accurate
request.usesLanguageCorrection = false
func recognized() -> Bool {
  do { try VNImageRequestHandler(cgImage: cg).perform([request]); return true } catch { FileHandle.standardError.write("\\(error)\\n".data(using: .utf8)!); return false }
}
var done = recognized()
for _ in 0..<2 where !done { sleep(1); done = recognized() }
if !done { request.recognitionLevel = .fast; done = recognized() }
if !done { exit(3) }
let h = Double(cg.height), w = Double(cg.width)
for o in request.results ?? [] {
  guard let t = o.topCandidates(1).first else { continue }
  let b = o.boundingBox
  print("\\(Int(b.minX * w)) \\(Int((1 - b.maxY) * h)) \\(Int(b.width * w)) \\(Int(b.height * h))\\t\\(t.string)")
}
`;

/** The reader, built in its own place, outside the steps' folders: a picture's lines, one a row as `x y width height\ttext`. */
export const wordReader = async () => {
  const text = `${readerPlace}/words.swift`;
  const program = `${readerPlace}/words`;
  await Bun.write(text, source);
  await run(['xcrun', 'swiftc', '-O', text, '-o', program]);
  return async (png: string) => (await run([`${readerPlace}/words`, fileIn(png)])).stdout;
};

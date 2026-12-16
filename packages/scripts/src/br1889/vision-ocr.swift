// The second reading of copy A: macOS Vision's text recognition over each
// page image, written as <out>/<name>.txt, one recognised line per line, top
// to bottom. Usage: vision-ocr <out dir> <page.png>...
import AppKit
import Foundation
import Vision

let args = CommandLine.arguments
let out = args[1]
for path in args.dropFirst(2) {
  guard let image = NSImage(contentsOfFile: path),
    let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil)
  else {
    FileHandle.standardError.write("cannot read \(path)\n".data(using: .utf8)!)
    exit(1)
  }
  let request = VNRecognizeTextRequest()
  request.recognitionLevel = .accurate
  request.usesLanguageCorrection = false
  request.recognitionLanguages = ["en-US"]
  try VNImageRequestHandler(cgImage: cg, options: [:]).perform([request])
  let lines = (request.results ?? []).sorted { a, b in
    let ay = a.boundingBox.midY
    let by = b.boundingBox.midY
    if abs(ay - by) > 0.006 { return ay > by }
    return a.boundingBox.minX < b.boundingBox.minX
  }
  let text = lines.compactMap { $0.topCandidates(1).first?.string }.joined(separator: "\n")
  let name = URL(fileURLWithPath: path).deletingPathExtension().lastPathComponent
  try (text + "\n").write(toFile: "\(out)/\(name).txt", atomically: true, encoding: .utf8)
}

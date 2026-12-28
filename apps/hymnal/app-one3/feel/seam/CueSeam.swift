import Foundation
import UIKit

/// The cue log a simulator step reads, and VoiceOver's step on an
/// adjustable element, which no simulator tool gives. Both are in a
/// simulator build alone, and there only while the app's documents hold
/// `hymnal-cue-log` as the app starts, a file only the simulator drive
/// writes; a build for a phone answers `false` and does nothing.
@MainActor final class CueSeam: PeachModule {
  init() {}

  /// Whether the drive reads the cues: the log is there. From then on the
  /// steps it asks of VoiceOver are taken as they come.
  func watched() -> Bool {
    #if targetEnvironment(simulator)
      guard FileManager.default.fileExists(atPath: CueSeam.log.path) else { return false }
      if steps == nil {
        steps = Timer.scheduledTimer(withTimeInterval: 0.2, repeats: true) { _ in
          MainActor.assumeIsolated { CueSeam.step() }
        }
      }
      return true
    #else
      return false
    #endif
  }

  /// Adds `line` to the log.
  func told(_ line: String) {
    #if targetEnvironment(simulator)
      CueSeam.append(line)
    #endif
  }

  #if targetEnvironment(simulator)
    private var steps: Timer?

    private static let documents = FileManager.default
      .urls(for: .documentDirectory, in: .userDomainMask)[0]
    private static let log = documents.appendingPathComponent("hymnal-cue-log")
    private static let asked = documents.appendingPathComponent("hymnal-voiceover-step")

    private static func append(_ line: String) {
      guard let file = try? FileHandle(forWritingTo: log) else { return }
      defer { try? file.close() }
      _ = try? file.seekToEnd()
      try? file.write(contentsOf: Data((line + "\n").utf8))
    }

    /// The step asked for, `<label> up` or `<label> down`, given to the
    /// adjustable element of that label by the call VoiceOver makes.
    private static func step() {
      guard let text = try? String(contentsOf: asked, encoding: .utf8), !text.isEmpty else { return }
      try? FileManager.default.removeItem(at: asked)
      let words = text.split(separator: " ")
      guard words.count == 2 else { return append("voiceover unread \(text)") }
      let windows = UIApplication.shared.connectedScenes
        .compactMap { $0 as? UIWindowScene }
        .flatMap(\.windows)
      guard let element = windows.lazy.compactMap({ adjustable(String(words[0]), in: $0) }).first
      else { return append("voiceover finds no \(words[0])") }
      append("voiceover \(text)")
      if words[1] == "up" { element.accessibilityIncrement() } else { element.accessibilityDecrement() }
    }

    /// The element of `label` in `item`: a view, or one of the elements a
    /// SwiftUI view gives VoiceOver in place of views.
    private static func adjustable(_ label: String, in item: NSObject) -> NSObject? {
      if item.accessibilityLabel == label, item.accessibilityTraits.contains(.adjustable) {
        return item
      }
      let elements = (item.accessibilityElements ?? []).compactMap { $0 as? NSObject }
      let views = (item as? UIView)?.subviews ?? []
      return (elements + views).lazy.compactMap { adjustable(label, in: $0) }.first
    }
  #endif
}

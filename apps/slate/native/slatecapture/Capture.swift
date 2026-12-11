import AVFoundation
import AppKit
import Foundation

/// A camera or microphone as the pickers list it. `kind` is `iphone`,
/// `builtin`, `external` or `sample`.
struct Source: Codable {
  var id: String
  var name: String
  var kind: String
}

/// Every camera and microphone connected now.
struct Sources: Codable {
  var cameras: [Source]
  var microphones: [Source]
}

/// What the launch asked for: the test sample in place of the devices, a
/// scratch inbox, and a script of presses (`record:<ms>,quit`). A normal
/// launch sets none of them.
struct Launch: Codable {
  var sample: String? = nil
  var inbox: String? = nil
  var script: String? = nil
}

/// Whether the camera and the microphone may be used: `granted`, `denied` or `undetermined`.
struct Access: Codable {
  var camera: String
  var microphone: String
}

/// How a recording ended: written whole or not, its length, and why not.
struct Finished: Codable {
  var ok: Bool
  var seconds: Double
  var error: String? = nil
}

/// Slate's native side: the capture devices, the frame path (`Engine`), and
/// the few file and Finder acts the window needs. It reaches no network.
@MainActor final class Capture: PeachModule {
  init() {}

  private var levelTimer: Timer?
  private static var ending: [Any] = []

  /// Finishes an open take when the app ends: on quit (Cmd-Q, a terminate) and on SIGTERM.
  private static func finishOnExit() {
    guard ending.isEmpty else { return }
    let quitting = NotificationCenter.default.addObserver(
      forName: NSApplication.willTerminateNotification, object: nil, queue: nil
    ) { _ in Engine.shared.finishNow() }
    signal(SIGTERM, SIG_IGN)
    let term = DispatchSource.makeSignalSource(signal: SIGTERM, queue: .main)
    term.setEventHandler {
      Engine.shared.finishNow()
      exit(0)
    }
    term.resume()
    ending = [quitting, term]
  }
  private var observers: [NSObjectProtocol] = []

  func launch() -> Launch {
    Capture.finishOnExit()
    let environment = ProcessInfo.processInfo.environment
    return Launch(
      sample: environment["SLATE_SAMPLE"], inbox: environment["SLATE_INBOX"],
      script: environment["SLATE_SCRIPT"])
  }

  /// The camera and microphone permission as it stands; never asks.
  func access() -> Access {
    Access(
      camera: Capture.word(AVCaptureDevice.authorizationStatus(for: .video)),
      microphone: Capture.word(AVCaptureDevice.authorizationStatus(for: .audio)))
  }

  /// Asks for the camera and then the microphone where neither was answered yet.
  func authorize() async -> Access {
    if AVCaptureDevice.authorizationStatus(for: .video) == .notDetermined {
      _ = await AVCaptureDevice.requestAccess(for: .video)
    }
    if AVCaptureDevice.authorizationStatus(for: .audio) == .notDetermined {
      _ = await AVCaptureDevice.requestAccess(for: .audio)
    }
    return access()
  }

  private static func word(_ status: AVAuthorizationStatus) -> String {
    switch status {
    case .authorized: return "granted"
    case .notDetermined: return "undetermined"
    default: return "denied"
    }
  }

  /// Every camera (the iPhone's Continuity Camera among them) and microphone.
  func sources() -> Sources {
    let cameras = AVCaptureDevice.DiscoverySession(
      deviceTypes: [.builtInWideAngleCamera, .continuityCamera, .external, .deskViewCamera],
      mediaType: .video, position: .unspecified
    ).devices.filter { $0.deviceType != .deskViewCamera }
    let microphones = AVCaptureDevice.DiscoverySession(
      deviceTypes: [.microphone, .external], mediaType: .audio, position: .unspecified
    ).devices
    return Sources(cameras: cameras.map(Capture.source), microphones: microphones.map(Capture.source))
  }

  private static func source(_ device: AVCaptureDevice) -> Source {
    let kind: String
    if device.isContinuityCamera || device.deviceType == .continuityCamera
      || device.localizedName.localizedCaseInsensitiveContains("iphone")
    {
      kind = "iphone"
    } else if device.deviceType == .external {
      kind = "external"
    } else {
      kind = "builtin"
    }
    return Source(id: device.uniqueID, name: device.localizedName, kind: kind)
  }

  /// Calls back each time a capture device connects or disconnects.
  func onSources(_ callback: @escaping () -> Void) {
    observers.forEach(NotificationCenter.default.removeObserver)
    observers = [AVCaptureDevice.wasConnectedNotification, AVCaptureDevice.wasDisconnectedNotification].map {
      NotificationCenter.default.addObserver(forName: $0, object: nil, queue: .main) { _ in callback() }
    }
  }

  /// Runs the camera and microphone with these ids in the preview; answers the format.
  func open(_ camera: String, _ microphone: String) throws -> String {
    try Engine.shared.openDevices(camera: camera, microphone: microphone)
  }

  /// Runs the test sample at `path` in the preview in place of the devices.
  func openSample(_ path: String) throws -> String {
    try Engine.shared.openSample(path: path)
  }

  /// Stops the preview's source.
  func close() {
    Engine.shared.stopSources()
  }

  /// Starts recording into `path` (a partial name in the inbox); `final` is the take's name should the app end mid-take.
  func record(_ path: String, _ final: String) throws {
    try Engine.shared.record(path: path, final: final)
  }

  /// Takes the owner lock of the partial at `path`; false while its writer (another Slate) is alive.
  func claim(_ path: String) -> Bool {
    Owners.claim(path)
  }

  /// Lets go of the partial's owner lock and removes its lock file.
  func release(_ path: String) {
    Owners.release(path)
  }

  /// Whether the file at `path` reads as a movie with a video track and some length.
  func readable(_ path: String) async -> Bool {
    let asset = AVURLAsset(url: URL(fileURLWithPath: path))
    guard let (duration, tracks) = try? await asset.load(.duration, .tracks) else { return false }
    return duration.seconds > 0 && tracks.contains { $0.mediaType == .video }
  }

  /// Stops recording; answers once the file is written whole, or why not.
  func stop() async -> Finished {
    await Engine.shared.stop()
  }

  /// Calls back with the microphone's level in dBFS, 15 times a second.
  func onLevel(_ callback: @escaping (Double) -> Void) {
    levelTimer?.invalidate()
    levelTimer = Timer.scheduledTimer(withTimeInterval: 1.0 / 15, repeats: true) { _ in
      callback(Engine.shared.level)
    }
  }

  /// The bytes free for new files on the volume holding `path`.
  func freeBytes(_ path: String) -> Double {
    let url = URL(fileURLWithPath: path)
    let values = try? url.resourceValues(forKeys: [.volumeAvailableCapacityForImportantUsageKey])
    return Double(values?.volumeAvailableCapacityForImportantUsage ?? 0)
  }

  /// Shows a folder chooser starting at `start`; answers the folder chosen, or nil.
  func chooseFolder(_ start: String) async -> String? {
    let panel = NSOpenPanel()
    panel.canChooseDirectories = true
    panel.canChooseFiles = false
    panel.canCreateDirectories = true
    panel.allowsMultipleSelection = false
    panel.prompt = "Use for Takes"
    panel.directoryURL = URL(fileURLWithPath: start)
    let answer = await panel.begin()
    return answer == .OK ? panel.url?.path : nil
  }

  func makeFolder(_ path: String) throws {
    try FileManager.default.createDirectory(atPath: path, withIntermediateDirectories: true)
  }

  func list(_ dir: String) throws -> [String] {
    try FileManager.default.contentsOfDirectory(atPath: dir)
  }

  /// Moves `from` to `to`; answers false, moving nothing, when `to` exists.
  func place(_ from: String, _ to: String) throws -> Bool {
    if link(from, to) == 0 {
      try FileManager.default.removeItem(atPath: from)
      return true
    }
    if errno == EEXIST { return false }
    throw CaptureError(String(cString: strerror(errno)))
  }

  /// Removes a partial recording a failed writer left.
  func remove(_ path: String) throws {
    if FileManager.default.fileExists(atPath: path) { try FileManager.default.removeItem(atPath: path) }
  }

  /// Moves a take to the Trash.
  func trash(_ path: String) throws {
    try FileManager.default.trashItem(at: URL(fileURLWithPath: path), resultingItemURL: nil)
  }

  /// Shows `path` selected in a Finder window.
  func reveal(_ path: String) {
    NSWorkspace.shared.activateFileViewerSelecting([URL(fileURLWithPath: path)])
  }

  func quit() {
    Engine.shared.stopSources()
    NSApp.terminate(nil)
  }
}

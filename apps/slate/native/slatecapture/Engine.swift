import AVFoundation
import CoreMedia
import Foundation

/// The one frame path every source feeds: the camera and microphone through
/// an AVCaptureSession's data outputs, or the test sample read from a file.
/// Each video frame goes to the preview layer and, while recording, to the
/// asset writer; each audio buffer to the level meter and the writer. So the
/// test sample is recorded exactly as the camera is.
final class Engine: NSObject, @unchecked Sendable, AVCaptureVideoDataOutputSampleBufferDelegate,
  AVCaptureAudioDataOutputSampleBufferDelegate
{
  static let shared = Engine()

  let queue = DispatchQueue(label: "im.cvr.slate.capture")
  let display = AVSampleBufferDisplayLayer()

  private var session: AVCaptureSession?
  private let videoOutput = AVCaptureVideoDataOutput()
  private let audioOutput = AVCaptureAudioDataOutput()
  private var feed: SampleFeed?

  private var writer: AVAssetWriter?
  private var partialPath: String?
  private var finalPath: String?
  private var videoInput: AVAssetWriterInput?
  private var audioInput: AVAssetWriterInput?
  private var first = CMTime.invalid
  private var last = CMTime.invalid
  private var audioFormat: AudioStreamBasicDescription?

  private let lock = NSLock()
  private var levelValue: Double = -160

  /// The microphone's last level in dBFS, -160 for silence.
  var level: Double {
    lock.lock()
    defer { lock.unlock() }
    return levelValue
  }

  /// Whether a recording is open.
  var recording: Bool { queue.sync { writer != nil } }

  override init() {
    super.init()
    display.videoGravity = .resizeAspect
    videoOutput.alwaysDiscardsLateVideoFrames = true
    videoOutput.videoSettings = [
      kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange
    ]
    audioOutput.audioSettings = Engine.pcm
    videoOutput.setSampleBufferDelegate(self, queue: queue)
    audioOutput.setSampleBufferDelegate(self, queue: queue)
  }

  /// Interleaved 32-bit float PCM, the format the meter reads.
  static let pcm: [String: Any] = [
    AVFormatIDKey: kAudioFormatLinearPCM,
    AVLinearPCMBitDepthKey: 32,
    AVLinearPCMIsFloatKey: true,
    AVLinearPCMIsNonInterleaved: false,
    AVLinearPCMIsBigEndianKey: false,
  ]

  // MARK: Sources

  /// Runs the camera and microphone with these unique ids, the camera at its
  /// best format up to 3840×2160 at 30 fps. Answers the format, as words.
  func openDevices(camera: String, microphone: String) throws -> String {
    stopSources()
    guard let video = AVCaptureDevice(uniqueID: camera) else { throw CaptureError("camera not found") }
    guard let audio = AVCaptureDevice(uniqueID: microphone) else {
      throw CaptureError("microphone not found")
    }
    let session = AVCaptureSession()
    session.beginConfiguration()
    let videoIn = try AVCaptureDeviceInput(device: video)
    let audioIn = try AVCaptureDeviceInput(device: audio)
    guard session.canAddInput(videoIn), session.canAddInput(audioIn) else {
      throw CaptureError("the session refused the devices")
    }
    session.addInput(videoIn)
    session.addInput(audioIn)
    guard session.canAddOutput(videoOutput), session.canAddOutput(audioOutput) else {
      throw CaptureError("the session refused its outputs")
    }
    session.addOutput(videoOutput)
    session.addOutput(audioOutput)
    let format = try Engine.configure(video)
    session.commitConfiguration()
    self.session = session
    queue.async { session.startRunning() }
    return format
  }

  /// Sets `device` to its largest format up to 4K that runs at 30 fps, at 30 fps.
  static func configure(_ device: AVCaptureDevice) throws -> String {
    let thirty = CMTime(value: 1, timescale: 30)
    let fits = device.formats.filter { format in
      let size = CMVideoFormatDescriptionGetDimensions(format.formatDescription)
      return size.width <= 3840 && size.height <= 2160
        && format.videoSupportedFrameRateRanges.contains { $0.minFrameRate <= 30 && $0.maxFrameRate >= 29.9 }
    }
    let area = { (format: AVCaptureDevice.Format) -> Int32 in
      let size = CMVideoFormatDescriptionGetDimensions(format.formatDescription)
      return size.width * size.height
    }
    guard let best = fits.max(by: { area($0) < area($1) }) else {
      let size = CMVideoFormatDescriptionGetDimensions(device.activeFormat.formatDescription)
      return "\(size.width)×\(size.height)"
    }
    try device.lockForConfiguration()
    device.activeFormat = best
    if best.videoSupportedFrameRateRanges.contains(where: { $0.minFrameRate <= 30 && $0.maxFrameRate >= 30 }) {
      device.activeVideoMinFrameDuration = thirty
      device.activeVideoMaxFrameDuration = thirty
    }
    device.unlockForConfiguration()
    let size = CMVideoFormatDescriptionGetDimensions(best.formatDescription)
    return "\(size.width)×\(size.height) 30 fps"
  }

  /// Runs the test sample at `path` in place of the devices, looping it in real time.
  func openSample(path: String) throws -> String {
    stopSources()
    let feed = try SampleFeed(url: URL(fileURLWithPath: path), engine: self)
    self.feed = feed
    feed.start()
    return "sample \(feed.size)"
  }

  /// Stops the devices or the sample.
  func stopSources() {
    if let session {
      session.stopRunning()
      session.inputs.forEach(session.removeInput)
      session.outputs.forEach(session.removeOutput)
    }
    session = nil
    feed?.stop()
    feed = nil
  }

  func captureOutput(
    _ output: AVCaptureOutput, didOutput sampleBuffer: CMSampleBuffer, from connection: AVCaptureConnection
  ) {
    if output === videoOutput { video(sampleBuffer) } else { audio(sampleBuffer) }
  }

  // MARK: The frame path (on `queue`)

  func video(_ buffer: CMSampleBuffer) {
    if let attachments = CMSampleBufferGetSampleAttachmentsArray(buffer, createIfNecessary: true),
      CFArrayGetCount(attachments) > 0
    {
      let first = unsafeBitCast(CFArrayGetValueAtIndex(attachments, 0), to: CFMutableDictionary.self)
      CFDictionarySetValue(
        first, Unmanaged.passUnretained(kCMSampleAttachmentKey_DisplayImmediately).toOpaque(),
        Unmanaged.passUnretained(kCFBooleanTrue).toOpaque())
    }
    let renderer = display.sampleBufferRenderer
    if renderer.status == .failed { renderer.flush() }
    renderer.enqueue(buffer)
    guard let writer else { return }
    let time = CMSampleBufferGetPresentationTimeStamp(buffer)
    if videoInput == nil {
      guard let format = CMSampleBufferGetFormatDescription(buffer) else { return }
      let size = CMVideoFormatDescriptionGetDimensions(format)
      let video = Engine.videoInput(for: writer, width: Int(size.width), height: Int(size.height))
      let sound = Engine.audioInput(for: audioFormat)
      guard writer.canAdd(video), writer.canAdd(sound) else { return }
      writer.add(video)
      writer.add(sound)
      videoInput = video
      audioInput = sound
      guard writer.startWriting() else { return }
      writer.startSession(atSourceTime: time)
      first = time
    }
    if let videoInput, videoInput.isReadyForMoreMediaData, writer.status == .writing {
      if videoInput.append(buffer) { last = time }
    }
  }

  func audio(_ buffer: CMSampleBuffer) {
    if let format = CMSampleBufferGetFormatDescription(buffer),
      let description = CMAudioFormatDescriptionGetStreamBasicDescription(format)
    {
      audioFormat = description.pointee
    }
    let measured = Engine.dbfs(buffer)
    lock.lock()
    levelValue = measured
    lock.unlock()
    guard writer != nil, let audioInput, first.isValid, writer?.status == .writing else { return }
    if CMSampleBufferGetPresentationTimeStamp(buffer) < first { return }
    if audioInput.isReadyForMoreMediaData { _ = audioInput.append(buffer) }
  }

  static func videoInput(for writer: AVAssetWriter, width: Int, height: Int) -> AVAssetWriterInput {
    let bits = max(1_000_000, Int(Double(width * height) * 4.5))
    var settings: [String: Any] = [
      AVVideoCodecKey: AVVideoCodecType.hevc,
      AVVideoWidthKey: width,
      AVVideoHeightKey: height,
      AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: bits],
    ]
    if !writer.canApply(outputSettings: settings, forMediaType: .video) {
      settings[AVVideoCodecKey] = AVVideoCodecType.h264
    }
    let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
    input.expectsMediaDataInRealTime = true
    return input
  }

  static func audioInput(for format: AudioStreamBasicDescription?) -> AVAssetWriterInput {
    let channels = min(2, max(1, Int(format?.mChannelsPerFrame ?? 1)))
    let rate = format?.mSampleRate ?? 48_000
    let input = AVAssetWriterInput(
      mediaType: .audio,
      outputSettings: [
        AVFormatIDKey: kAudioFormatMPEG4AAC,
        AVSampleRateKey: rate,
        AVNumberOfChannelsKey: channels,
        AVEncoderBitRateKey: channels == 1 ? 128_000 : 192_000,
      ])
    input.expectsMediaDataInRealTime = true
    return input
  }

  /// The RMS level of interleaved float PCM in dBFS.
  static func dbfs(_ buffer: CMSampleBuffer) -> Double {
    guard let block = CMSampleBufferGetDataBuffer(buffer) else { return -160 }
    let length = CMBlockBufferGetDataLength(block)
    let count = length / MemoryLayout<Float>.size
    guard count > 0 else { return -160 }
    var samples = [Float](repeating: 0, count: count)
    let status = samples.withUnsafeMutableBytes { bytes in
      CMBlockBufferCopyDataBytes(block, atOffset: 0, dataLength: length, destination: bytes.baseAddress!)
    }
    guard status == kCMBlockBufferNoErr else { return -160 }
    let sum = samples.reduce(Float(0)) { $0 + $1 * $1 }
    let rms = sqrt(Double(sum) / Double(count))
    return rms > 0 ? max(-160, 20 * log10(rms)) : -160
  }

  // MARK: Recording

  /// Opens a recording into `path`, a .mov the writer creates; it starts at the next video frame.
  /// The movie is written in one-second fragments, so a file cut off (a kill, a crash, power loss)
  /// still reads up to its last fragment. `final` is where the take goes if the app ends mid-take.
  func record(path: String, final: String) throws {
    guard Owners.claim(path) else { throw CaptureError("another Slate holds \(path)") }
    let url = URL(fileURLWithPath: path)
    let writer: AVAssetWriter
    do {
      writer = try AVAssetWriter(outputURL: url, fileType: .mov)
    } catch {
      Owners.release(path)
      throw error
    }
    writer.shouldOptimizeForNetworkUse = false
    writer.movieFragmentInterval = CMTime(value: 1, timescale: 1)
    queue.sync {
      self.partialPath = path
      self.finalPath = final
      self.videoInput = nil
      self.audioInput = nil
      self.first = .invalid
      self.last = .invalid
      self.writer = writer
    }
  }

  /// Closes the recording and answers how it ended, once the file is written whole.
  func stop() async -> Finished {
    await withCheckedContinuation { (done: CheckedContinuation<Finished, Never>) in
      queue.async {
        guard let writer = self.writer else {
          done.resume(returning: Finished(ok: false, seconds: 0, error: "not recording"))
          return
        }
        let video = self.videoInput
        let audio = self.audioInput
        let seconds = self.first.isValid && self.last.isValid ? (self.last - self.first).seconds : 0
        self.writer = nil
        self.videoInput = nil
        self.audioInput = nil
        self.partialPath = nil
        self.finalPath = nil
        guard writer.status == .writing else {
          writer.cancelWriting()
          done.resume(returning: Finished(ok: false, seconds: 0, error: writer.error?.localizedDescription ?? "no frames came"))
          return
        }
        video?.markAsFinished()
        audio?.markAsFinished()
        writer.endSession(atSourceTime: self.last)
        writer.finishWriting {
          let ok = writer.status == .completed
          done.resume(returning: Finished(ok: ok, seconds: seconds, error: ok ? nil : writer.error?.localizedDescription))
        }
      }
    }
  }
}

extension Engine {
  /// Ends a take as the app ends: finishes the writer (waiting up to 10 s) and moves the
  /// file to the name chosen when the take began, never over another file. A take
  /// that cannot be moved stays as a partial, which the next launch recovers.
  func finishNow() {
    let open: (AVAssetWriter, AVAssetWriterInput?, AVAssetWriterInput?, CMTime, String?, String?)? = queue.sync {
      guard let writer = self.writer else { return nil }
      let taken = (writer, self.videoInput, self.audioInput, self.last, self.partialPath, self.finalPath)
      self.writer = nil
      self.videoInput = nil
      self.audioInput = nil
      self.partialPath = nil
      self.finalPath = nil
      return taken
    }
    guard let (writer, video, audio, last, partial, final) = open else { return }
    guard writer.status == .writing, last.isValid else {
      writer.cancelWriting()
      if let partial {
        try? FileManager.default.removeItem(atPath: partial)
        Owners.release(partial)
      }
      return
    }
    video?.markAsFinished()
    audio?.markAsFinished()
    writer.endSession(atSourceTime: last)
    let done = DispatchSemaphore(value: 0)
    writer.finishWriting { done.signal() }
    _ = done.wait(timeout: .now() + 10)
    guard writer.status == .completed, let partial, let final else { return }
    if link(partial, final) == 0 {
      unlink(partial)
      Owners.release(partial)
    }
    NSLog("%@", "[slate] take.finished-at-exit final=\(final)")
  }
}

/// Each partial's owner: an advisory lock (flock) on `<partial>.lock` beside it, held
/// while its writer lives. The kernel drops the lock when the process ends however it
/// ends, so a held lock means a live writer, and a pid that is reused means nothing.
enum Owners {
  private static var held: [String: Int32] = [:]
  private static let guardLock = NSLock()

  static func lockPath(_ partial: String) -> String { partial + ".lock" }

  /// Takes the partial's lock for this process; false when another live process holds it.
  static func claim(_ partial: String) -> Bool {
    guardLock.lock()
    defer { guardLock.unlock() }
    if held[partial] != nil { return true }
    let fd = open(lockPath(partial), O_CREAT | O_RDWR | O_CLOEXEC, 0o644)
    if fd < 0 { return false }
    if flock(fd, LOCK_EX | LOCK_NB) != 0 {
      close(fd)
      return false
    }
    held[partial] = fd
    return true
  }

  /// Removes the partial's lock file and lets the lock go.
  static func release(_ partial: String) {
    guardLock.lock()
    defer { guardLock.unlock() }
    guard let fd = held.removeValue(forKey: partial) else { return }
    unlink(lockPath(partial))
    close(fd)
  }
}

struct CaptureError: LocalizedError {
  let message: String
  init(_ message: String) { self.message = message }
  var errorDescription: String? { message }
}

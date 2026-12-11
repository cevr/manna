import AVFoundation
import CoreMedia
import Foundation

/// The test source: a short movie decoded once, then played into the engine's
/// frame path in real time, looping, each buffer stamped with the host clock
/// as the camera's are. It touches no capture device, so it never asks for
/// the camera or the microphone.
final class SampleFeed: @unchecked Sendable {
  private let frames: [CMSampleBuffer]
  private let sounds: [CMSampleBuffer]
  private weak var engine: Engine?
  private var timer: DispatchSourceTimer?
  private var began = CMTime.invalid
  private var shown = -1
  private var heard = CMTime.zero
  private var nextSound = 0
  let size: String

  init(url: URL, engine: Engine) throws {
    let asset = AVURLAsset(url: url)
    let reader = try AVAssetReader(asset: asset)
    guard let videoTrack = asset.tracks(withMediaType: .video).first else {
      throw CaptureError("the sample has no video")
    }
    let video = AVAssetReaderTrackOutput(
      track: videoTrack,
      outputSettings: [
        kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange
      ])
    reader.add(video)
    var audio: AVAssetReaderTrackOutput?
    if let audioTrack = asset.tracks(withMediaType: .audio).first {
      let output = AVAssetReaderTrackOutput(track: audioTrack, outputSettings: Engine.pcm)
      reader.add(output)
      audio = output
    }
    guard reader.startReading() else { throw CaptureError("the sample cannot be read") }
    var frames: [CMSampleBuffer] = []
    var sounds: [CMSampleBuffer] = []
    var reading = true
    while reading {
      reading = false
      if let buffer = video.copyNextSampleBuffer() {
        frames.append(buffer)
        reading = true
      }
      if let audio, let buffer = audio.copyNextSampleBuffer() {
        sounds.append(buffer)
        reading = true
      }
    }
    guard !frames.isEmpty else { throw CaptureError("the sample has no frames") }
    self.frames = frames
    self.sounds = sounds
    self.engine = engine
    let dimensions = videoTrack.naturalSize
    size = "\(Int(dimensions.width))×\(Int(dimensions.height))"
  }

  func start() {
    guard let engine else { return }
    let timer = DispatchSource.makeTimerSource(queue: engine.queue)
    timer.schedule(deadline: .now(), repeating: .milliseconds(33), leeway: .milliseconds(2))
    timer.setEventHandler { [weak self] in self?.tick() }
    self.timer = timer
    timer.resume()
  }

  func stop() {
    timer?.cancel()
    timer = nil
  }

  private func tick() {
    guard let engine else { return }
    let now = CMClockGetTime(CMClockGetHostTimeClock())
    if !began.isValid { began = now }
    let elapsed = now - began
    let index = Int(elapsed.seconds * 30)
    if index != shown {
      shown = index
      if let frame = SampleFeed.retimed(frames[index % frames.count], at: now) { engine.video(frame) }
    }
    guard !sounds.isEmpty else { return }
    let ahead = elapsed + CMTime(value: 1, timescale: 20)
    while heard < ahead {
      let sound = sounds[nextSound % sounds.count]
      nextSound += 1
      if let stamped = SampleFeed.retimed(sound, at: began + heard) { engine.audio(stamped) }
      let length = CMSampleBufferGetDuration(sound)
      heard = heard + (length.isValid && length > .zero ? length : CMTime(value: 1, timescale: 50))
    }
  }

  /// A copy of `buffer` whose first sample is presented at `time`.
  static func retimed(_ buffer: CMSampleBuffer, at time: CMTime) -> CMSampleBuffer? {
    var count: CMItemCount = 0
    CMSampleBufferGetSampleTimingInfoArray(buffer, entryCount: 0, arrayToFill: nil, entriesNeededOut: &count)
    var timings = [CMSampleTimingInfo](repeating: CMSampleTimingInfo(), count: count)
    CMSampleBufferGetSampleTimingInfoArray(
      buffer, entryCount: count, arrayToFill: &timings, entriesNeededOut: &count)
    let offset = time - CMSampleBufferGetPresentationTimeStamp(buffer)
    for index in timings.indices {
      timings[index].presentationTimeStamp = timings[index].presentationTimeStamp + offset
      timings[index].decodeTimeStamp = .invalid
    }
    var copy: CMSampleBuffer?
    let status = CMSampleBufferCreateCopyWithNewTiming(
      allocator: nil, sampleBuffer: buffer, sampleTimingEntryCount: count, sampleTimingArray: &timings,
      sampleBufferOut: &copy)
    return status == noErr ? copy : nil
  }
}

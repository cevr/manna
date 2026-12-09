import CoreAudio
import Darwin
import Foundation

/// sim-mute: keeps the iOS Simulator's sound off every real output through a Core Audio process tap
/// that mutes the Simulator's processes, while the tap still reads what they play.

func fail(_ message: String, _ status: OSStatus = 0) -> Never {
  FileHandle.standardError.write(Data("sim-mute: \(message)\(status == 0 ? "" : " (OSStatus \(status) '\(fourCC(status))')")\n".utf8))
  exit(1)
}

func fourCC(_ status: OSStatus) -> String {
  let n = UInt32(bitPattern: status)
  let bytes = [24, 16, 8, 0].map { UInt8((n >> UInt32($0)) & 0xFF) }
  return bytes.allSatisfy({ $0 >= 32 && $0 < 127 }) ? String(bytes: bytes, encoding: .ascii) ?? "" : String(status)
}

func address(_ selector: AudioObjectPropertySelector, _ scope: AudioObjectPropertyScope = kAudioObjectPropertyScopeGlobal) -> AudioObjectPropertyAddress {
  AudioObjectPropertyAddress(mSelector: selector, mScope: scope, mElement: kAudioObjectPropertyElementMain)
}

func readArray(_ object: AudioObjectID, _ selector: AudioObjectPropertySelector) -> [AudioObjectID] {
  var addr = address(selector)
  var size: UInt32 = 0
  guard AudioObjectGetPropertyDataSize(object, &addr, 0, nil, &size) == noErr, size > 0 else { return [] }
  var ids = [AudioObjectID](repeating: 0, count: Int(size) / MemoryLayout<AudioObjectID>.size)
  guard AudioObjectGetPropertyData(object, &addr, 0, nil, &size, &ids) == noErr else { return [] }
  return ids
}

func readValue<T>(_ object: AudioObjectID, _ selector: AudioObjectPropertySelector, _ initial: T, scope: AudioObjectPropertyScope = kAudioObjectPropertyScopeGlobal) -> T? {
  var addr = address(selector, scope)
  var value = initial
  var size = UInt32(MemoryLayout<T>.size)
  let status = withUnsafeMutablePointer(to: &value) { AudioObjectGetPropertyData(object, &addr, 0, nil, &size, $0) }
  return status == noErr ? value : nil
}

func readString(_ object: AudioObjectID, _ selector: AudioObjectPropertySelector) -> String? {
  var addr = address(selector)
  var size = UInt32(MemoryLayout<CFString?>.size)
  var value: Unmanaged<CFString>?
  let status = AudioObjectGetPropertyData(object, &addr, 0, nil, &size, &value)
  guard status == noErr, let value else { return nil }
  return value.takeRetainedValue() as String
}

let system = AudioObjectID(kAudioObjectSystemObject)

func executablePath(_ pid: pid_t) -> String {
  var buffer = [CChar](repeating: 0, count: 4096)
  return proc_pidpath(pid, &buffer, UInt32(buffer.count)) > 0 ? String(cString: buffer) : ""
}

func parent(_ pid: pid_t) -> pid_t {
  var info = proc_bsdinfo()
  let size = Int32(MemoryLayout<proc_bsdinfo>.size)
  return proc_pidinfo(pid, PROC_PIDTBSDINFO, 0, &info, size) == size ? pid_t(info.pbi_ppid) : 0
}

/// A process belongs to the Simulator when it is the Simulator app, a CoreSimulator service,
/// or runs under a simulated device's launchd_sim (the simulated apps and daemons).
func simulatorReason(_ pid: pid_t) -> String? {
  var current = pid
  var depth = 0
  while current > 1 && depth < 32 {
    let path = executablePath(current)
    if path.contains("/Simulator.app/") { return current == pid ? "Simulator app" : "child of Simulator app" }
    if path.hasSuffix("/launchd_sim") { return current == pid ? "launchd_sim" : "under launchd_sim" }
    if path.contains("/CoreSimulator/") || path.contains("CoreSimulator.framework") { return current == pid ? "CoreSimulator" : "under CoreSimulator" }
    current = parent(current)
    depth += 1
  }
  return nil
}

struct AudioProcess {
  let object: AudioObjectID
  let pid: pid_t
  let bundle: String
  let path: String
  let runningOutput: Bool
  let reason: String?
}

func audioProcesses() -> [AudioProcess] {
  readArray(system, kAudioHardwarePropertyProcessObjectList).compactMap { object in
    guard let pid: pid_t = readValue(object, kAudioProcessPropertyPID, pid_t(0)) else { return nil }
    let running: UInt32 = readValue(object, kAudioProcessPropertyIsRunningOutput, UInt32(0)) ?? 0
    return AudioProcess(object: object, pid: pid, bundle: readString(object, kAudioProcessPropertyBundleID) ?? "", path: executablePath(pid), runningOutput: running != 0, reason: simulatorReason(pid))
  }
}

/// Extra pids to mute beside the Simulator's, from --pid flags.
var extraPids: Set<pid_t> = []

func simulatorProcesses() -> [AudioProcess] {
  audioProcesses().compactMap { p in
    if p.reason != nil { return p }
    guard extraPids.contains(p.pid) else { return nil }
    return AudioProcess(object: p.object, pid: p.pid, bundle: p.bundle, path: p.path, runningOutput: p.runningOutput, reason: "--pid")
  }
}

func describe(_ p: AudioProcess) -> String {
  "pid=\(p.pid) object=\(p.object) output=\(p.runningOutput ? "running" : "idle") reason=\(p.reason ?? "-") bundle=\(p.bundle.isEmpty ? "-" : p.bundle) path=\(p.path)"
}

/// Peak and non-zero sample count read from a tap's input buffers, reset on each take.
final class Meter: @unchecked Sendable {
  private var lock = os_unfair_lock()
  private var peak: Float = 0
  private var nonZero = 0
  private var frames = 0
  func add(_ list: UnsafePointer<AudioBufferList>) {
    var p: Float = 0
    var n = 0
    var f = 0
    for buffer in UnsafeMutableAudioBufferListPointer(UnsafeMutablePointer(mutating: list)) {
      guard let data = buffer.mData else { continue }
      let count = Int(buffer.mDataByteSize) / MemoryLayout<Float>.size
      let samples = data.assumingMemoryBound(to: Float.self)
      for i in 0..<count {
        let v = abs(samples[i])
        if v > p { p = v }
        if v > 0 { n += 1 }
      }
      f += count
    }
    os_unfair_lock_lock(&lock)
    peak = max(peak, p)
    nonZero += n
    frames += f
    os_unfair_lock_unlock(&lock)
  }
  func take() -> (peak: Float, nonZero: Int, samples: Int) {
    os_unfair_lock_lock(&lock)
    defer { peak = 0; nonZero = 0; frames = 0; os_unfair_lock_unlock(&lock) }
    return (peak, nonZero, frames)
  }
}

func dbfs(_ peak: Float) -> String { peak > 0 ? String(format: "%.1f dBFS", 20 * log10(peak)) : "silence" }

/// One process tap and the private aggregate device that reads it.
final class Tap {
  let description: CATapDescription
  var tap = AudioObjectID(kAudioObjectUnknown)
  var device = AudioObjectID(kAudioObjectUnknown)
  var proc: AudioDeviceIOProcID?
  let meter = Meter()

  init(description: CATapDescription) { self.description = description }

  func start() {
    var status = AudioHardwareCreateProcessTap(description, &tap)
    guard status == noErr else { fail("AudioHardwareCreateProcessTap failed", status) }
    let config: [String: Any] = [
      kAudioAggregateDeviceNameKey: "sim-mute \(getpid())",
      kAudioAggregateDeviceUIDKey: "sim-mute-\(getpid())-\(UUID().uuidString)",
      kAudioAggregateDeviceIsPrivateKey: false,
      kAudioAggregateDeviceIsStackedKey: false,
      kAudioAggregateDeviceTapAutoStartKey: true,

      kAudioAggregateDeviceTapListKey: [[kAudioSubTapUIDKey: description.uuid.uuidString, kAudioSubTapDriftCompensationKey: true]],
    ]
    status = AudioHardwareCreateAggregateDevice(config as CFDictionary, &device)
    guard status == noErr else { stop(); fail("AudioHardwareCreateAggregateDevice failed", status) }
    let meter = self.meter
    status = AudioDeviceCreateIOProcIDWithBlock(&proc, device, nil) { _, input, _, _, _ in meter.add(input) }
    guard status == noErr else { stop(); fail("AudioDeviceCreateIOProcIDWithBlock failed", status) }
    status = AudioDeviceStart(device, proc)
    guard status == noErr else { stop(); fail("AudioDeviceStart failed", status) }
  }

  /// Points the tap at a new set of processes without tearing it down.
  func retarget(_ objects: [AudioObjectID]) {
    description.processes = objects
    var addr = address(kAudioTapPropertyDescription)
    var value: CATapDescription = description
    let status = withUnsafeMutablePointer(to: &value) { AudioObjectSetPropertyData(tap, &addr, 0, nil, UInt32(MemoryLayout<CATapDescription>.size), $0) }
    if status != noErr { FileHandle.standardError.write(Data("sim-mute: retarget failed (OSStatus \(status))\n".utf8)) }
  }

  func stop() {
    if device != kAudioObjectUnknown {
      if let proc { AudioDeviceStop(device, proc); AudioDeviceDestroyIOProcID(device, proc) }
      AudioHardwareDestroyAggregateDevice(device)
      device = AudioObjectID(kAudioObjectUnknown)
    }
    if tap != kAudioObjectUnknown {
      AudioHardwareDestroyProcessTap(tap)
      tap = AudioObjectID(kAudioObjectUnknown)
    }
  }
}

func simulatorTap(mute: Bool) -> (Tap, Set<AudioObjectID>) {
  let found = simulatorProcesses()
  let objects = found.map(\.object)
  let description = CATapDescription(stereoMixdownOfProcesses: objects)
  description.name = "sim-mute \(getpid())"
  description.isPrivate = false
  description.muteBehavior = mute ? .muted : .unmuted
  let tap = Tap(description: description)
  tap.start()
  return (tap, Set(objects))
}

func log(_ line: String) {
  let stamp = ISO8601DateFormatter.string(from: Date(), timeZone: .current, formatOptions: [.withTime, .withColonSeparatorInTime, .withFractionalSeconds])
  print("[sim-mute] \(stamp) \(line)")
  fflush(stdout)
}

func listObjects() {
  let output: AudioObjectID = readValue(system, kAudioHardwarePropertyDefaultOutputDevice, AudioObjectID(0)) ?? 0
  log("default output: \(readString(output, kAudioObjectPropertyName) ?? "?") id=\(output)")
  let taps = readArray(system, kAudioHardwarePropertyTapList)
  log("taps: \(taps.count)\(taps.isEmpty ? "" : " " + taps.map { "\($0):\(readString($0, kAudioTapPropertyUID) ?? "?")" }.joined(separator: " "))")
  let aggregates = readArray(system, kAudioHardwarePropertyDevices).filter { (readValue($0, kAudioObjectPropertyClass, AudioClassID(0)) ?? 0) == kAudioAggregateDeviceClassID }
  log("aggregate devices: \(aggregates.count)\(aggregates.isEmpty ? "" : " " + aggregates.map { readString($0, kAudioObjectPropertyName) ?? "?" }.joined(separator: ", "))")
  let mine = aggregates.filter { (readString($0, kAudioObjectPropertyName) ?? "").hasPrefix("sim-mute") }
  log("sim-mute aggregate devices: \(mine.count)")
}

/// Destroys the taps and aggregate devices a sim-mute left behind when it was killed (SIGKILL
/// cannot be caught); with `all` false only those whose process is gone.
func clean(all: Bool) {
  func ownerGone(_ name: String) -> Bool {
    guard let pid = name.split(separator: " ").last.flatMap({ pid_t($0) }) else { return true }
    return all || (pid != getpid() && kill(pid, 0) != 0 && errno == ESRCH)
  }
  for device in readArray(system, kAudioHardwarePropertyDevices) where (readValue(device, kAudioObjectPropertyClass, AudioClassID(0)) ?? 0) == kAudioAggregateDeviceClassID {
    let name = readString(device, kAudioObjectPropertyName) ?? ""
    guard name.hasPrefix("sim-mute "), ownerGone(name) else { continue }
    let status = AudioHardwareDestroyAggregateDevice(device)
    log("removed stale aggregate device '\(name)' status=\(status)")
  }
  for tap in readArray(system, kAudioHardwarePropertyTapList) {
    var addr = address(kAudioTapPropertyDescription)
    var size = UInt32(MemoryLayout<CATapDescription?>.size)
    var value: Unmanaged<CATapDescription>?
    guard AudioObjectGetPropertyData(tap, &addr, 0, nil, &size, &value) == noErr, let description = value?.takeRetainedValue() else { continue }
    guard description.name == "sim-mute" || description.name.hasPrefix("sim-mute "), ownerGone(description.name) else { continue }
    let status = AudioHardwareDestroyProcessTap(tap)
    log("removed stale tap '\(description.name)' status=\(status)")
  }
}

func report(_ tap: Tap, seconds: Double, label: String) {
  let end = Date().addingTimeInterval(seconds)
  while Date() < end {
    Thread.sleep(forTimeInterval: 0.5)
    let r = tap.meter.take()
    log("\(label) peak=\(dbfs(r.peak)) nonzero=\(r.nonZero)/\(r.samples)")
  }
}

func probe() {
  let found = simulatorProcesses()
  log("simulator audio processes: \(found.count)")
  for p in found { log("  " + describe(p)) }
  guard !found.isEmpty else { log("nothing to tap; is a simulator booted?"); return }
  let (tap, _) = simulatorTap(mute: false)
  report(tap, seconds: 3, label: "simulator")
  tap.stop()
}

/// A tap of every process's stream to the default output, unmuted. It reads each process before
/// any tap's mute (Core Audio offers no post-mute reader), so it shows what plays, not what is heard.
func meter(seconds: Double) {
  let output: AudioObjectID = readValue(system, kAudioHardwarePropertyDefaultOutputDevice, AudioObjectID(0)) ?? 0
  guard let outputUID = readString(output, kAudioDevicePropertyDeviceUID) else { fail("no default output device") }
  let description = CATapDescription(processes: [], deviceUID: outputUID, stream: 0)
  description.isExclusive = true
  description.name = "sim-mute meter \(getpid())"
  description.isPrivate = false
  description.muteBehavior = .unmuted
  let tap = Tap(description: description)
  tap.start()
  report(tap, seconds: seconds, label: "system")
  tap.stop()
}

func run(_ command: [String]) -> Int32 {
  guard !command.isEmpty else { fail("usage: sim-mute run -- <command> [args...]") }
  clean(all: false)
  let (tap, initial) = simulatorTap(mute: true)
  var tapped = initial
  log("muting \(tapped.count) simulator processes")
  for p in simulatorProcesses() { log("  " + describe(p)) }

  let queue = DispatchQueue(label: "sim-mute")
  var listAddr = address(kAudioHardwarePropertyProcessObjectList)
  let update = {
    let found = simulatorProcesses()
    let objects = Set(found.map(\.object))
    guard objects != tapped else { return }
    tapped = objects
    tap.retarget(Array(objects))
    log("retargeted to \(objects.count) simulator processes: " + found.map { "\($0.pid)" }.joined(separator: " "))
  }
  let refresh: AudioObjectPropertyListenerBlock = { _, _ in update() }
  AudioObjectAddPropertyListenerBlock(system, &listAddr, queue, refresh)
  let timer = DispatchSource.makeTimerSource(queue: queue)
  timer.schedule(deadline: .now() + 0.25, repeating: 0.25)
  timer.setEventHandler { update() }
  timer.resume()

  var lastLevel = Date()
  var wasSounding = false
  var total = (peak: Float(0), nonZero: 0, samples: 0)
  let levels = DispatchSource.makeTimerSource(queue: queue)
  levels.schedule(deadline: .now() + 1, repeating: 1)
  levels.setEventHandler {
    let r = tap.meter.take()
    total = (max(total.peak, r.peak), total.nonZero + r.nonZero, total.samples + r.samples)
    if r.nonZero > 0 || wasSounding || Date().timeIntervalSince(lastLevel) > 10 {
      wasSounding = r.nonZero > 0
      log("tapped peak=\(dbfs(r.peak)) nonzero=\(r.nonZero)/\(r.samples)")
      lastLevel = Date()
    }
  }
  levels.resume()

  let child = Process()
  child.executableURL = URL(fileURLWithPath: "/usr/bin/env")
  child.arguments = command
  var exitCode: Int32 = 0
  let finished = DispatchSemaphore(value: 0)
  child.terminationHandler = { p in exitCode = p.terminationStatus; finished.signal() }

  var sources: [DispatchSourceSignal] = []
  for sig in [SIGINT, SIGTERM, SIGHUP] {
    signal(sig, SIG_IGN)
    let source = DispatchSource.makeSignalSource(signal: sig, queue: .main)
    source.setEventHandler {
      log("signal \(sig): ending the command, then the tap")
      if child.isRunning { kill(child.processIdentifier, sig) }
    }
    source.resume()
    sources.append(source)
  }

  do { try child.run() } catch {
    tap.stop()
    fail("cannot start \(command[0]): \(error)")
  }
  DispatchQueue.global().async {
    finished.wait()
    queue.sync {
      timer.cancel()
      levels.cancel()
      AudioObjectRemovePropertyListenerBlock(system, &listAddr, queue, refresh)
    }
    let r = tap.meter.take()
    total = (max(total.peak, r.peak), total.nonZero + r.nonZero, total.samples + r.samples)
    tap.stop()
    log("tap ended; whole run peak=\(dbfs(total.peak)) nonzero=\(total.nonZero)/\(total.samples); command exited \(exitCode)")
    exit(exitCode)
  }
  dispatchMain()
}

var args: [String] = []
var rawArgs = Array(CommandLine.arguments.dropFirst())
while let first = rawArgs.first, first != "--" {
  rawArgs.removeFirst()
  if first == "--pid", let value = rawArgs.first, let pid = pid_t(value) { extraPids.insert(pid); rawArgs.removeFirst() } else { args.append(first) }
}
args += rawArgs
switch args.first {
case "probe": probe()
case "list": listObjects()
case "clean": clean(all: false)
case "meter": meter(seconds: Double(args.dropFirst().first ?? "3") ?? 3)
case "run":
  let rest = Array(args.dropFirst())
  _ = run(rest.first == "--" ? Array(rest.dropFirst()) : rest)
default:
  print("usage: sim-mute run -- <command> [args...] | sim-mute probe | sim-mute list | sim-mute clean | sim-mute meter [seconds]")
  exit(args.isEmpty ? 0 : 2)
}

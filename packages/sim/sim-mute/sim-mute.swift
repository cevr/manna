import CoreAudio
import Darwin
import Foundation

/// sim-mute: keeps the iOS Simulator's sound off every real output through a Core Audio process tap
/// that mutes the Simulator's processes, while the tap still reads what they play.

func fail(_ message: String, _ status: OSStatus = 0) -> Never {
  let line = "sim-mute: \(message)\(status == 0 ? "" : " (OSStatus \(status) '\(fourCC(status))')")"
  FileHandle.standardError.write(Data((line + "\n").utf8))
  said?(line)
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
    guard status == noErr else { fail("macOS refused the tap; allow this terminal under System Settings, Privacy & Security, Screen & System Audio Recording, then start again", status) }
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

/// Where a holder's first lines also go: the run that asked for it.
var said: ((String) -> Void)?

func log(_ line: String) {
  let stamp = ISO8601DateFormatter.string(from: Date(), timeZone: .current, formatOptions: [.withTime, .withColonSeparatorInTime, .withFractionalSeconds])
  print("[sim-mute] \(stamp) \(line)")
  fflush(stdout)
  said?("[sim-mute] \(stamp) \(line)")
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
    log("removed stale aggregate device '\(name)', left by a sim-mute that was killed (SIGKILL); status=\(status)")
  }
  for tap in readArray(system, kAudioHardwarePropertyTapList) {
    var addr = address(kAudioTapPropertyDescription)
    var size = UInt32(MemoryLayout<CATapDescription?>.size)
    var value: Unmanaged<CATapDescription>?
    guard AudioObjectGetPropertyData(tap, &addr, 0, nil, &size, &value) == noErr, let description = value?.takeRetainedValue() else { continue }
    guard description.name == "sim-mute" || description.name.hasPrefix("sim-mute "), ownerGone(description.name) else { continue }
    let status = AudioHardwareDestroyProcessTap(tap)
    log("removed stale tap '\(description.name)', left by a sim-mute that was killed (SIGKILL); status=\(status)")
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

/// The Simulator's processes muted from `init` to `end`: the tap follows every process that starts
/// or stops, is made again if Core Audio dropped it, and what it reads is logged each second.
final class Muting {
  private var tap: Tap
  private var tapped: Set<AudioObjectID>
  private let queue = DispatchQueue(label: "sim-mute")
  private var listAddr = address(kAudioHardwarePropertyProcessObjectList)
  private var refresh: AudioObjectPropertyListenerBlock = { _, _ in }
  private var timers: [DispatchSourceTimer] = []
  private var lastLevel = Date()
  private var wasSounding = false
  private var total = (peak: Float(0), nonZero: 0, samples: 0)

  init() {
    clean(all: false)
    (tap, tapped) = simulatorTap(mute: true)
    log("muting \(tapped.count) simulator processes")
    for p in simulatorProcesses() { log("  " + describe(p)) }
    refresh = { [unowned self] _, _ in self.update() }
    AudioObjectAddPropertyListenerBlock(system, &listAddr, queue, refresh)
    every(0.25) { [unowned self] in self.update() }
    every(1) { [unowned self] in self.level() }
  }

  private func every(_ seconds: Double, _ act: @escaping () -> Void) {
    let timer = DispatchSource.makeTimerSource(queue: queue)
    timer.schedule(deadline: .now() + seconds, repeating: seconds)
    timer.setEventHandler(handler: act)
    timer.resume()
    timers.append(timer)
  }

  private func update() {
    if !readArray(system, kAudioHardwarePropertyTapList).contains(tap.tap) {
      log("Core Audio dropped the tap; making it again")
      count(tap.meter.take())
      tap.stop()
      (tap, tapped) = simulatorTap(mute: true)
    }
    let found = simulatorProcesses()
    let objects = Set(found.map(\.object))
    guard objects != tapped else { return }
    tapped = objects
    tap.retarget(Array(objects))
    log("retargeted to \(objects.count) simulator processes: " + found.map { "\($0.pid)" }.joined(separator: " "))
  }

  private func count(_ r: (peak: Float, nonZero: Int, samples: Int)) {
    total = (max(total.peak, r.peak), total.nonZero + r.nonZero, total.samples + r.samples)
  }

  private func level() {
    let r = tap.meter.take()
    count(r)
    guard r.nonZero > 0 || wasSounding || Date().timeIntervalSince(lastLevel) > 10 else { return }
    wasSounding = r.nonZero > 0
    log("tapped peak=\(dbfs(r.peak)) nonzero=\(r.nonZero)/\(r.samples)")
    lastLevel = Date()
  }

  /// Destroys the tap and answers what the whole run played into it.
  func end() -> String {
    queue.sync {
      timers.forEach { $0.cancel() }
      AudioObjectRemovePropertyListenerBlock(system, &listAddr, queue, refresh)
      count(tap.meter.take())
      tap.stop()
      return "whole run peak=\(dbfs(total.peak)) nonzero=\(total.nonZero)/\(total.samples)"
    }
  }
}

func run(_ command: [String]) -> Int32 {
  guard !command.isEmpty else { fail("usage: sim-mute run -- <command> [args...]") }
  let muting = Muting()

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
    _ = muting.end()
    fail("cannot start \(command[0]): \(error)")
  }
  DispatchQueue.global().async {
    finished.wait()
    let heard = muting.end()
    log("tap ended; \(heard); command exited \(exitCode)")
    exit(exitCode)
  }
  dispatchMain()
}

/// The simulators booted now, by UDID: each has a `launchd_sim` whose arguments name its data folder.
func bootedDevices() -> Set<String> {
  var pids = [pid_t](repeating: 0, count: 16384)
  let bytes = proc_listallpids(&pids, Int32(pids.count * MemoryLayout<pid_t>.size))
  guard bytes > 0 else { return [] }
  let found = pids.prefix(Int(bytes)).filter { $0 > 1 && executablePath($0).hasSuffix("/launchd_sim") }
  return Set(found.compactMap(deviceOf))
}

func deviceOf(_ pid: pid_t) -> String? {
  var mib: [Int32] = [CTL_KERN, KERN_PROCARGS2, pid]
  var size = 0
  guard sysctl(&mib, 3, nil, &size, nil, 0) == 0, size > 0 else { return nil }
  var buffer = [UInt8](repeating: 0, count: size)
  guard sysctl(&mib, 3, &buffer, &size, nil, 0) == 0 else { return nil }
  let text = String(decoding: buffer.prefix(size), as: UTF8.self)
  guard let at = text.range(of: "/Devices/[0-9A-F-]{36}/", options: .regularExpression) else { return nil }
  return String(text[at].dropFirst(9).dropLast())
}

/// A simulator's name by its UDID, from the record CoreSimulator keeps beside its data.
func deviceName(_ udid: String) -> String? {
  guard let home = getpwuid(getuid())?.pointee.pw_dir else { return nil }
  let file = String(cString: home) + "/Library/Developer/CoreSimulator/Devices/\(udid)/device.plist"
  return NSDictionary(contentsOfFile: file)?["name"] as? String
}

/// `held`'s simulator is booted; `any` is every simulator.
func isBooted(_ held: String) -> Bool {
  let booted = bootedDevices()
  if held == "any" { return !booted.isEmpty }
  return booted.contains { $0 == held || deviceName($0) == held }
}

/// The files of one simulator's holder, in the user's own cache folder, which no variable moves.
struct Hold {
  let simulator: String
  let stem: String
  init(_ named: String) {
    simulator = deviceName(named) ?? named
    var folder = [CChar](repeating: 0, count: Int(PATH_MAX))
    guard confstr(_CS_DARWIN_USER_CACHE_DIR, &folder, folder.count) > 0 else { fail("no cache folder for this user") }
    let dir = String(cString: folder) + "manna-sim-mute"
    try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
    stem = dir + "/" + String(simulator.map { $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "-") ? $0 : "_" })
  }
  var lock: String { stem + ".lock" }
  var claim: String { stem + ".claim" }
  var logFile: String { stem + ".log" }

  /// The lock taken by this process until it ends; none while a holder has it.
  func take() -> Int32? {
    let fd = open(lock, O_RDWR | O_CREAT | O_CLOEXEC, 0o600)
    guard fd >= 0 else { fail("cannot open \(lock)") }
    if flock(fd, LOCK_EX | LOCK_NB) == 0 { return fd }
    close(fd)
    return nil
  }
  func isFree() -> Bool {
    guard let fd = take() else { return false }
    close(fd)
    return true
  }
  func pid() -> pid_t { (try? String(contentsOfFile: lock, encoding: .utf8)).flatMap { pid_t($0.trimmingCharacters(in: .whitespacesAndNewlines)) } ?? 0 }
}

func until(_ seconds: Double, _ done: () -> Bool) -> Bool {
  let end = Date().addingTimeInterval(seconds)
  while !done() {
    if Date() > end { return false }
    usleep(50_000)
  }
  return true
}

/// How long a holder waits for its simulator's first boot (a build may come first), and how long the
/// simulator must have been gone before the holder ends by itself (it may be starting again, or a
/// driver's daemon may boot it to finish what a killed run asked).
let bootWait = 3600.0
let goneWait = 30.0

/// The holder: a process of its own that keeps the mute from before its simulator boots until it is
/// down, whatever became of the run that asked. It answers that run on descriptor 3.
func holder(_ named: String) -> Never {
  let hold = Hold(named)
  func answer(_ line: String) { _ = (line + "\n").withCString { write(3, $0, strlen($0)) } }
  guard let lock = hold.take() else { answer("busy"); exit(0) }
  let me = "\(getpid())\n"
  ftruncate(lock, 0)
  _ = me.withCString { write(lock, $0, strlen($0)) }
  said = answer
  let muting = Muting()
  said = nil
  unlink(hold.claim)
  answer("held")
  close(3)

  var seen = false
  var since = Date()
  var checked = Date.distantPast
  func end(_ why: String) -> Never {
    log("\(why); tap ended; \(muting.end())")
    exit(0)
  }
  let timer = DispatchSource.makeTimerSource(queue: .main)
  timer.schedule(deadline: .now(), repeating: 0.05)
  timer.setEventHandler {
    if unlink(hold.claim) == 0 { seen = false; since = Date() }
    guard Date().timeIntervalSince(checked) > 0.5 else { return }
    checked = Date()
    if isBooted(hold.simulator) { seen = true; since = Date(); return }
    if Date().timeIntervalSince(since) > (seen ? goneWait : bootWait) { end("\(hold.simulator) is \(seen ? "down" : "not booted")") }
  }
  timer.resume()
  var sources: [DispatchSourceSignal] = []
  for sig in [SIGINT, SIGTERM, SIGHUP] {
    signal(sig, SIG_IGN)
    let source = DispatchSource.makeSignalSource(signal: sig, queue: .main)
    source.setEventHandler { end("released") }
    source.resume()
    sources.append(source)
  }
  dispatchMain()
}

/// Starts the holder in a session of its own and answers the lines it said.
func startHolder(_ hold: Hold) -> [String] {
  var pipes: [Int32] = [0, 0]
  guard pipe(&pipes) == 0 else { fail("no pipe") }
  var actions: posix_spawn_file_actions_t?
  posix_spawn_file_actions_init(&actions)
  posix_spawn_file_actions_addopen(&actions, 0, "/dev/null", O_RDONLY, 0)
  posix_spawn_file_actions_addopen(&actions, 1, hold.logFile, O_WRONLY | O_CREAT | O_APPEND, 0o600)
  posix_spawn_file_actions_adddup2(&actions, 1, 2)
  posix_spawn_file_actions_adddup2(&actions, pipes[1], 3)
  var attributes: posix_spawnattr_t?
  posix_spawnattr_init(&attributes)
  posix_spawnattr_setflags(&attributes, Int16(POSIX_SPAWN_SETSID | POSIX_SPAWN_CLOEXEC_DEFAULT))
  let path = executablePath(getpid())
  var argv: [UnsafeMutablePointer<CChar>?] = [path, "holder", hold.simulator].map { strdup($0) } + [nil]
  var pid: pid_t = 0
  let status = posix_spawn(&pid, path, &actions, &attributes, &argv, environ)
  close(pipes[1])
  guard status == 0 else { fail("cannot start the holder: \(String(cString: strerror(status)))") }
  let text = String(decoding: FileHandle(fileDescriptor: pipes[0], closeOnDealloc: true).readDataToEndOfFile(), as: UTF8.self)
  return text.split(separator: "\n").map(String.init)
}

/// Returns once a holder mutes the simulator and has seen this ask, or fails.
func hold(_ named: String) {
  let hold = Hold(named)
  let end = Date().addingTimeInterval(20)
  while Date() < end {
    if hold.isFree() {
      if (try? FileManager.default.attributesOfItem(atPath: hold.logFile)[.size] as? Int) ?? 0 > 1_000_000 { unlink(hold.logFile) }
      let lines = startHolder(hold)
      for line in lines where line.hasPrefix("[sim-mute]") { print(line) }
      if lines.last == "held" { return log("holding \(hold.simulator) muted until it is shut down (pid \(hold.pid()), log \(hold.logFile))") }
      if lines.last == "busy" { continue }
      fail(lines.last(where: { !$0.hasPrefix("[sim-mute]") })?.replacingOccurrences(of: "sim-mute: ", with: "") ?? "the holder ended without an answer; see \(hold.logFile)")
    }
    close(open(hold.claim, O_WRONLY | O_CREAT, 0o600))
    if until(5, { access(hold.claim, F_OK) != 0 }) { return log("\(hold.simulator) is held muted already (pid \(hold.pid()))") }
  }
  fail("the holder of \(hold.simulator) (pid \(hold.pid())) does not answer; end that process, then start again")
}

/// How long a simulator must stay down before its mute is released: a driver's daemon may boot it
/// again to finish what a stopped run asked.
let downFor = 3.0

/// Ends the simulator's holder once the simulator stays down. While it is booted its app may still
/// play, so the mute stays, ends by itself when the simulator does, and this exits with 3.
func release(_ named: String) {
  let hold = Hold(named)
  guard !hold.isFree() else { return log("\(hold.simulator) is not held") }
  var lastBooted = Date()
  let down = until(downFor * 2) {
    if isBooted(hold.simulator) { lastBooted = Date() }
    return Date().timeIntervalSince(lastBooted) > downFor
  }
  guard down else {
    log("\(hold.simulator) is still booted: its mute stays until it is shut down (pid \(hold.pid()))")
    exit(3)
  }
  let pid = hold.pid()
  if pid > 1, !hold.isFree() { kill(pid, SIGTERM) }
  guard until(5, { hold.isFree() }) else { fail("the holder of \(hold.simulator) (pid \(pid)) did not end") }
  let last = (try? String(contentsOfFile: hold.logFile, encoding: .utf8))?.split(separator: "\n").last.map(String.init) ?? ""
  print(last)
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
case "hold", "release", "holder":
  guard args.count == 2 else { fail("usage: sim-mute \(args[0]) <simulator name or UDID> | any") }
  if args[0] == "hold" { hold(args[1]) } else if args[0] == "release" { release(args[1]) } else { holder(args[1]) }
case "run":
  let rest = Array(args.dropFirst())
  _ = run(rest.first == "--" ? Array(rest.dropFirst()) : rest)
default:
  print("usage: sim-mute hold <simulator> | sim-mute release <simulator> | sim-mute run -- <command> [args...] | sim-mute probe | sim-mute list | sim-mute clean | sim-mute meter [seconds]")
  exit(args.isEmpty ? 0 : 2)
}

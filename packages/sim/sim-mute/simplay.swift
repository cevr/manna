import AVFoundation
import Foundation

/// Plays an audio file inside an iOS simulator (run with `xcrun simctl spawn`), looping it for the given seconds.
let url = URL(fileURLWithPath: CommandLine.arguments[1])
let seconds = Double(CommandLine.arguments.dropFirst(2).first ?? "0") ?? 0
try? AVAudioSession.sharedInstance().setCategory(.playback)
try? AVAudioSession.sharedInstance().setActive(true)
let player = try AVAudioPlayer(contentsOf: url)
player.numberOfLoops = seconds > player.duration ? -1 : 0
let length = max(seconds, player.duration)
print("[simplay] playing \(url.lastPathComponent) for \(length)s ok=\(player.play())")
fflush(stdout)
RunLoop.main.run(until: Date().addingTimeInterval(length + 0.3))
player.stop()
print("[simplay] done")
fflush(stdout)

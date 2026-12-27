// swift-tools-version: 5.9

// The cue log's native side, a simulator build's alone (`CueSeam.swift`).
// One's prebuild makes this directory a local pod, as `native/feel`.

import PackageDescription

let package = Package(
  name: "feelseam",
  platforms: [.iOS(.v17)],
  targets: [.target(name: "feelseam", path: ".", exclude: ["Package.swift"])]
)

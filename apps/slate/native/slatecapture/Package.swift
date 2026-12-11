// swift-tools-version: 5.9

import PackageDescription

let package = Package(
  name: "slatecapture",
  platforms: [.macOS(.v14)],
  targets: [.target(name: "slatecapture", path: ".", exclude: ["Package.swift"])]
)

// swift-tools-version: 5.9

// Backup exclusion for the saved recordings. One's prebuild makes this
// directory a local pod (`OneSwiftPackages/backup`) that imports One, and the
// native bundle turns an import of `Backup.swift` into calls to the module it
// declares.

import PackageDescription

let package = Package(
  name: "backup",
  platforms: [.iOS(.v17)],
  targets: [.target(name: "backup", path: ".", exclude: ["Package.swift"])]
)

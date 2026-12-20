import Foundation

/// Keeps the saved recordings out of iCloud and device backups, as v2's
/// `src/offline/backup.ios.ts` does through Foundation, which One 3.2.1's
/// JavaScript cannot load (`E_SDK … unknown sdk symbol Foundation`).
@MainActor final class Backup: PeachModule {
  init() {}

  /// Marks the folder at `uri`, a `file://` URI, and everything in it,
  /// excluded from backup, and answers whether it reads back excluded once
  /// the cached value is dropped.
  func exclude(_ uri: String) throws -> Bool {
    guard var url = URL(string: uri) else { return false }
    var values = URLResourceValues()
    values.isExcludedFromBackup = true
    try url.setResourceValues(values)
    url.removeAllCachedResourceValues()
    return try url.resourceValues(forKeys: [.isExcludedFromBackupKey]).isExcludedFromBackup == true
  }
}

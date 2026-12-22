final class Voice {
  func stop() {
    try? await Task.sleep(nanoseconds: 20_000_000)
  }
}

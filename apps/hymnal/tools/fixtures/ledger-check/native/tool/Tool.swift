import SwiftUI

struct Tool: View {
  @State private var on = false
  @AppStorage("tool.on") private var kept = false
  @Environment(\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    Button("Listen") { withAnimation(.easeOut(duration: 0.2)) { on.toggle() } }
      .accessibilityLabel("Listen")
      .onTapGesture { on = true }
  }
}

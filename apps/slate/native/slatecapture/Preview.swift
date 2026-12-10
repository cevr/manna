import AVFoundation
import AppKit
import SwiftUI

/// The live picture: the engine's display layer, filling the view and keeping its aspect.
public struct Preview: View {
  let rounded: Bool?

  public var body: some View {
    PreviewHost().clipShape(RoundedRectangle(cornerRadius: rounded == false ? 0 : 10))
  }
}

struct PreviewHost: NSViewRepresentable {
  func makeNSView(context: Context) -> PreviewSurface { PreviewSurface() }
  func updateNSView(_ view: PreviewSurface, context: Context) {}
}

final class PreviewSurface: NSView {
  override init(frame: NSRect) {
    super.init(frame: frame)
    wantsLayer = true
    layer?.backgroundColor = NSColor.black.cgColor
    layer?.addSublayer(Engine.shared.display)
  }

  required init?(coder: NSCoder) { nil }

  override func layout() {
    super.layout()
    CATransaction.begin()
    CATransaction.setDisableActions(true)
    Engine.shared.display.frame = bounds
    CATransaction.commit()
  }
}

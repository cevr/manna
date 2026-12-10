import AVFoundation
import AVKit
import SwiftUI

/// Plays the take at `path` in the window, with the system's inline controls; it waits for a press to start.
public struct Player: View {
  let path: String

  public var body: some View {
    PlayerHost(path: path)
  }
}

struct PlayerHost: NSViewRepresentable {
  let path: String

  func makeNSView(context: Context) -> AVPlayerView {
    let view = AVPlayerView()
    view.controlsStyle = .inline
    view.player = AVPlayer(url: URL(fileURLWithPath: path))
    return view
  }

  func updateNSView(_ view: AVPlayerView, context: Context) {
    let showing = (view.player?.currentItem?.asset as? AVURLAsset)?.url.path
    if showing != path {
      view.player?.pause()
      view.player = AVPlayer(url: URL(fileURLWithPath: path))
    }
  }

  static func dismantleNSView(_ view: AVPlayerView, coordinator: ()) {
    view.player?.pause()
  }
}

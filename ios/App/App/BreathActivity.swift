import Foundation
#if canImport(ActivityKit)
import ActivityKit

/// Shared by the app (starts/updates the Live Activity) and the DuckyLive widget extension (draws it).
/// This file belongs to BOTH targets.
@available(iOS 16.1, *)
struct BreathAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        var title: String        // "Hold 3/8"
        var subtitle: String     // "same hold, relax into it"
        var kind: String         // breathe | in | out | hold | empty | rest | move | stretch
        var start: Date          // when the current step started
        var end: Date?           // nil = open step (counts up until you tap)
        var step: String         // "hold 3/8"
        var next: String?        // title of the next step
        var paused: Bool
        var shown: Double        // seconds to show while paused
    }
    var exercise: String         // "CO₂ table"
    var emoji: String            // "🟡"
}
#endif

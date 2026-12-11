import ActivityKit
import WidgetKit
import SwiftUI

/// Lock Screen banner + Dynamic Island for a running breath-training session.
/// The countdown runs natively (Text(timerInterval:)), so it stays exact even while the app sleeps.
struct BreathLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: BreathAttributes.self) { context in
            LockScreenView(attributes: context.attributes, state: context.state)
                .activityBackgroundTint(Color(red: 0.06, green: 0.16, blue: 0.27))
                .activitySystemActionForegroundColor(.white)
        } dynamicIsland: { context in
            let s = context.state
            return DynamicIsland {
                DynamicIslandExpandedRegion(.leading) {
                    Text(context.attributes.emoji).font(.title)
                }
                DynamicIslandExpandedRegion(.trailing) {
                    TimerLabel(state: s)
                        .font(.system(size: 30, weight: .heavy, design: .rounded).monospacedDigit())
                        .foregroundColor(phaseColor(s.kind))
                        .frame(maxWidth: 96, alignment: .trailing)
                }
                DynamicIslandExpandedRegion(.center) {
                    VStack(spacing: 2) {
                        Text(s.title).font(.headline).lineLimit(1)
                        Text(s.step).font(.caption).foregroundColor(.secondary).lineLimit(1)
                    }
                }
                DynamicIslandExpandedRegion(.bottom) {
                    VStack(spacing: 6) {
                        PhaseBar(state: s)
                        if let next = s.next {
                            Text("Next: \(next)").font(.caption).foregroundColor(.secondary).lineLimit(1)
                        }
                    }
                }
            } compactLeading: {
                Text(context.attributes.emoji)
            } compactTrailing: {
                TimerLabel(state: s)
                    .monospacedDigit()
                    .foregroundColor(phaseColor(s.kind))
                    .frame(maxWidth: 46)
            } minimal: {
                Text(context.attributes.emoji)
            }
            .keylineTint(phaseColor(s.kind))
        }
    }
}

private struct LockScreenView: View {
    let attributes: BreathAttributes
    let state: BreathAttributes.ContentState

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .center, spacing: 12) {
                Text(attributes.emoji).font(.system(size: 34))
                VStack(alignment: .leading, spacing: 2) {
                    Text(state.title).font(.title3.bold()).foregroundColor(.white).lineLimit(1)
                    Text(state.paused ? "Paused" : (state.subtitle.isEmpty ? attributes.exercise : state.subtitle))
                        .font(.footnote).foregroundColor(.white.opacity(0.75)).lineLimit(1)
                }
                Spacer(minLength: 8)
                TimerLabel(state: state)
                    .font(.system(size: 40, weight: .heavy, design: .rounded).monospacedDigit())
                    .foregroundColor(phaseColor(state.kind))
                    .frame(maxWidth: 130, alignment: .trailing)
            }
            PhaseBar(state: state)
            HStack {
                Text(state.step).font(.caption.weight(.semibold)).foregroundColor(.white.opacity(0.8))
                Spacer()
                if let next = state.next {
                    Text("Next: \(next)").font(.caption).foregroundColor(.white.opacity(0.7)).lineLimit(1)
                }
            }
        }
        .padding(16)
    }
}

/// Counts down a timed step, counts up an open step (hold until you tap), frozen while paused.
private struct TimerLabel: View {
    let state: BreathAttributes.ContentState

    var body: some View {
        if state.paused {
            Text(clock(state.shown))
        } else if let end = state.end, end > state.start {
            Text(timerInterval: state.start...end, countsDown: true)
                .multilineTextAlignment(.trailing)
        } else {
            Text(state.start, style: .timer)
                .multilineTextAlignment(.trailing)
        }
    }
}

private struct PhaseBar: View {
    let state: BreathAttributes.ContentState

    var body: some View {
        if let end = state.end, end > state.start, !state.paused {
            ProgressView(timerInterval: state.start...end, countsDown: false) {
                EmptyView()
            } currentValueLabel: {
                EmptyView()
            }
            .tint(phaseColor(state.kind))
        } else {
            Capsule().fill(phaseColor(state.kind).opacity(0.35)).frame(height: 4)
        }
    }
}

private func clock(_ seconds: Double) -> String {
    let s = max(0, Int(seconds.rounded()))
    return "\(s / 60):" + String(format: "%02d", s % 60)
}

/// Same colours as the app's training screen (train.js COL).
func phaseColor(_ kind: String) -> Color {
    switch kind {
    case "hold", "move": return Color(red: 0.965, green: 0.678, blue: 0.169)   // #f6ad2b
    case "empty": return Color(red: 0.663, green: 0.545, blue: 1.0)            // #a98bff
    case "rest", "stretch": return Color(red: 0.102, green: 0.659, blue: 0.420) // #1aa86b
    case "out": return Color(red: 0.235, green: 0.788, blue: 0.878)            // #3cc9e0
    default: return Color(red: 0.078, green: 0.663, blue: 0.788)               // #14a9c9
    }
}

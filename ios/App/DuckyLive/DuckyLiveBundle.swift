import WidgetKit
import SwiftUI

/// Widget extension of Ducky Dive. For now it only holds the breath-training Live Activity.
@main
struct DuckyLiveBundle: WidgetBundle {
    var body: some Widget {
        BreathLiveActivity()
    }
}

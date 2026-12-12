import Foundation
import UIKit
import Capacitor
import UserNotifications
import AVFoundation
#if canImport(ActivityKit)
import ActivityKit
#endif

/// Registers the app's own native plugin on the Capacitor bridge.
class DuckyBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(DuckyNativePlugin())
    }
}

/// Native features for the web app (see native.js):
/// keep the screen on, local notifications, haptics, and the Live Activity (Lock Screen + Dynamic Island timer).
@objc(DuckyNativePlugin)
public class DuckyNativePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "DuckyNativePlugin"
    public let jsName = "DuckyNative"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "keepAwake", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "haptic", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "notifPermission", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "schedule", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "cancel", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "liveStart", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "liveUpdate", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "liveEnd", returnType: CAPPluginReturnPromise)
    ]

    // MARK: audio session (voice lessons)

    /// Spoken-audio mode: when iOS reads a notification aloud or another app plays a short prompt,
    /// the lesson is paused instead of ducked. When the interruption ends, JS is told to resume.
    public override func load() {
        let session = AVAudioSession.sharedInstance()
        try? session.setCategory(.playback, mode: .spokenAudio, options: [])
        NotificationCenter.default.addObserver(self, selector: #selector(audioInterrupted(_:)),
                                               name: AVAudioSession.interruptionNotification, object: session)
    }

    @objc private func audioInterrupted(_ note: Notification) {
        guard let info = note.userInfo,
              let raw = info[AVAudioSessionInterruptionTypeKey] as? UInt,
              let type = AVAudioSession.InterruptionType(rawValue: raw) else { return }
        if type == .began {
            notifyListeners("audioInterruption", data: ["phase": "began"])
        } else {
            var resume = true
            if let o = info[AVAudioSessionInterruptionOptionKey] as? UInt {
                resume = AVAudioSession.InterruptionOptions(rawValue: o).contains(.shouldResume)
            }
            try? AVAudioSession.sharedInstance().setActive(true)
            notifyListeners("audioInterruption", data: ["phase": "ended", "resume": resume])
        }
    }

    /// JS numbers can arrive as Int, Double or NSNumber.
    private func num(_ value: Any?) -> Double? {
        if let n = value as? NSNumber { return n.doubleValue }
        if let d = value as? Double { return d }
        if let i = value as? Int { return Double(i) }
        return nil
    }

    // MARK: screen

    @objc func keepAwake(_ call: CAPPluginCall) {
        let on = call.getBool("on", false)
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = on
            call.resolve()
        }
    }

    @objc func haptic(_ call: CAPPluginCall) {
        let style = call.getString("style", "light")
        DispatchQueue.main.async {
            switch style {
            case "success": UINotificationFeedbackGenerator().notificationOccurred(.success)
            case "error": UINotificationFeedbackGenerator().notificationOccurred(.error)
            case "heavy": UIImpactFeedbackGenerator(style: .heavy).impactOccurred()
            case "medium": UIImpactFeedbackGenerator(style: .medium).impactOccurred()
            default: UIImpactFeedbackGenerator(style: .light).impactOccurred()
            }
            call.resolve()
        }
    }

    // MARK: local notifications
    // Identifiers are "<prefix>:<id>". "sess" = steps of the running session, "rem" = study reminders.
    // While the app is open iOS does not show them (no foreground delegate), which is what we want.

    @objc func notifPermission(_ call: CAPPluginCall) {
        let ask = call.getBool("ask", false)
        let center = UNUserNotificationCenter.current()
        center.getNotificationSettings { settings in
            switch settings.authorizationStatus {
            case .authorized, .provisional, .ephemeral:
                call.resolve(["state": "granted"])
            case .denied:
                call.resolve(["state": "denied"])
            default:
                guard ask else { call.resolve(["state": "prompt"]); return }
                center.requestAuthorization(options: [.alert, .sound, .badge]) { ok, _ in
                    call.resolve(["state": ok ? "granted" : "denied"])
                }
            }
        }
    }

    /// Replaces every pending notification of `prefix` with `items` [{id, title, body, at (ms since 1970), sound}].
    @objc func schedule(_ call: CAPPluginCall) {
        let prefix = call.getString("prefix", "x") + ":"
        let items = call.getArray("items", JSObject.self) ?? []
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { pending in
            let keep = Set(items.compactMap { $0["id"] as? String }.map { prefix + $0 })
            let old = pending.map(\.identifier).filter { $0.hasPrefix(prefix) && !keep.contains($0) }
            center.removePendingNotificationRequests(withIdentifiers: old)
            let now = Date()
            for item in items.prefix(60) {
                guard let id = item["id"] as? String, let at = self.num(item["at"]) else { continue }
                let wait = Date(timeIntervalSince1970: at / 1000).timeIntervalSince(now)
                if wait < 1 { continue }
                let content = UNMutableNotificationContent()
                content.title = item["title"] as? String ?? ""
                content.body = item["body"] as? String ?? ""
                if (item["sound"] as? Bool) ?? true { content.sound = .default }
                let trigger = UNTimeIntervalNotificationTrigger(timeInterval: wait, repeats: false)
                center.add(UNNotificationRequest(identifier: prefix + id, content: content, trigger: trigger))
            }
            call.resolve()
        }
    }

    @objc func cancel(_ call: CAPPluginCall) {
        let prefix = call.getString("prefix", "x") + ":"
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { pending in
            center.removePendingNotificationRequests(withIdentifiers: pending.map(\.identifier).filter { $0.hasPrefix(prefix) })
            center.getDeliveredNotifications { delivered in
                center.removeDeliveredNotifications(withIdentifiers: delivered.map { $0.request.identifier }.filter { $0.hasPrefix(prefix) })
                call.resolve()
            }
        }
    }

    // MARK: Live Activity

    private var activity: Any?

    #if canImport(ActivityKit)
    @available(iOS 16.2, *)
    private func state(_ call: CAPPluginCall) -> BreathAttributes.ContentState {
        let start = Date(timeIntervalSince1970: (num(call.options["start"]) ?? Date().timeIntervalSince1970 * 1000) / 1000)
        let end = num(call.options["end"]).map { Date(timeIntervalSince1970: $0 / 1000) }
        return BreathAttributes.ContentState(
            title: call.getString("title", ""),
            subtitle: call.getString("subtitle", ""),
            kind: call.getString("kind", "breathe"),
            start: start,
            end: end,
            step: call.getString("step", ""),
            next: call.getString("next"),
            paused: call.getBool("paused", false),
            shown: num(call.options["shown"]) ?? 0
        )
    }
    #endif

    @objc func liveStart(_ call: CAPPluginCall) {
        #if canImport(ActivityKit)
        guard #available(iOS 16.2, *), ActivityAuthorizationInfo().areActivitiesEnabled else {
            call.resolve(["ok": false]); return
        }
        let attributes = BreathAttributes(exercise: call.getString("exercise", "Breath training"), emoji: call.getString("emoji", "🫁"))
        let content = ActivityContent(state: state(call), staleDate: nil)
        Task {
            for old in Activity<BreathAttributes>.activities { await old.end(nil, dismissalPolicy: .immediate) }
            do {
                self.activity = try Activity.request(attributes: attributes, content: content, pushType: nil)
                call.resolve(["ok": true])
            } catch {
                call.resolve(["ok": false, "error": error.localizedDescription])
            }
        }
        #else
        call.resolve(["ok": false])
        #endif
    }

    @objc func liveUpdate(_ call: CAPPluginCall) {
        #if canImport(ActivityKit)
        guard #available(iOS 16.2, *), let current = activity as? Activity<BreathAttributes> else { call.resolve(); return }
        let content = ActivityContent(state: state(call), staleDate: nil)
        Task {
            await current.update(content)
            call.resolve()
        }
        #else
        call.resolve()
        #endif
    }

    @objc func liveEnd(_ call: CAPPluginCall) {
        #if canImport(ActivityKit)
        guard #available(iOS 16.2, *) else { call.resolve(); return }
        activity = nil
        Task {
            for old in Activity<BreathAttributes>.activities { await old.end(nil, dismissalPolicy: .immediate) }
            call.resolve()
        }
        #else
        call.resolve()
        #endif
    }
}

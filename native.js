// Bridge to the iOS app's own native plugin (ios/App/App/DuckyNativePlugin.swift).
// On the web (GitHub Pages, PWA) Native.ok is false and every call does nothing.
(function(){
const C=window.Capacitor;
const ok=!!(C&&C.isNativePlatform&&C.isNativePlatform()&&C.nativePromise);
const call=(m,o)=>{if(!ok)return Promise.resolve(null);try{return C.nativePromise("DuckyNative",m,o||{}).catch(()=>null);}catch(e){return Promise.resolve(null);}};
window.Native={ok,
  keepAwake:on=>call("keepAwake",{on:!!on}),
  haptic:style=>call("haptic",{style}),
  // "granted" | "denied" | "prompt" | "unsupported"; ask=true shows the iOS permission prompt if never asked
  notifState:ask=>call("notifPermission",{ask:!!ask}).then(r=>(r&&r.state)||"unsupported"),
  // replaces all pending notifications of this prefix: items [{id,title,body,at(ms),sound}]
  schedule:(prefix,items)=>call("schedule",{prefix,items}),
  cancel:prefix=>call("cancel",{prefix}),
  live:{start:o=>call("liveStart",o),update:o=>call("liveUpdate",o),end:()=>call("liveEnd")},
  // cb({phase:"began"|"ended", resume:bool}) when iOS interrupts the voice lesson (call, Siri reading a notification…)
  onAudio:cb=>{if(!ok||!C.registerPlugin)return;try{C.registerPlugin("DuckyNative").addListener("audioInterruption",cb);}catch(e){}}};
})();

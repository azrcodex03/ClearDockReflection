// Clear Dock Reflection — experimental Jinsb source tweak.
// Uses the icon's own UIImage, flips it vertically, and places a passive copy below it.
const TAG = 0x43445231; // "CDR1"
let active = true;

function removeReflections(root) {
  if (!root || !root.subviews) return;
  for (const v of root.subviews()) {
    try {
      if (v.tag && v.tag() === TAG) v.removeFromSuperview();
    } catch (_) {}
  }
}

function refresh() {
  const enabled = active && !!pref("enabled");
  const opacity = Math.max(0.1, Math.min(0.7, Number(pref("opacity") || 38) / 100));
  const scale = Math.max(0.25, Math.min(1, Number(pref("scale") || 70) / 100));
  const gap = Math.max(0, Number(pref("gap") || 2));

  for (const list of views("SBFloatingDockIconListView")) {
    removeReflections(list);
    if (!enabled) continue;

    // First prototype: only direct UIImageView children are considered.
    for (const icon of list.subviews()) {
      try {
        if (String(icon.class()) !== "UIImageView") continue;
        const image = icon.image();
        if (!image) continue;

        const f = icon.frame();
        const h = f[3] * scale;
        const reflection = cls("UIImageView").alloc().initWithImage_(image);
        reflection.setTag_(TAG);
        reflection.setUserInteractionEnabled_(false);
        reflection.setContentMode_(icon.contentMode());
        reflection.setClipsToBounds_(true);
        reflection.setFrame_([f[0], f[1] + f[3] + gap, f[2], h]);
        reflection.setTransform_([1, 0, 0, -1, 0, 0]);
        reflection.setAlpha_(opacity);
        reflection.layer().setAllowsHitTesting_(false);
        list.addSubview_(reflection);
      } catch (e) {
        log("Clear Dock Reflection: skipped icon", String(e));
      }
    }
  }
}

function apply() { refresh(); }
apply();
onPrefs(apply);
onSwitch(state => {
  active = state;
  apply();
});
every(3, apply); // rebuild after Dock layout/rotation changes

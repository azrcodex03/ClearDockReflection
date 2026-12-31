// Clear Dock Reflection — Jinsb prototype.
// SpringBoard icons are SBIconView objects; their artwork is exposed by _iconImageView().
const TAG = 0x43445231; // "CDR1"
let active = true;
let lastStats = "";

function isDockIcon(icon) {
  let parent = icon.superview();
  for (let depth = 0; parent && depth < 10; depth++) {
    try {
      if (String(parent.class()) === "SBFloatingDockIconListView") return true;
    } catch (_) {}
    parent = parent.superview();
  }
  return false;
}

function removeReflection(icon) {
  try {
    const old = icon.viewWithTag_(TAG);
    if (old) old.removeFromSuperview();
  } catch (_) {}
}

function refresh() {
  const enabled = active && !!pref("enabled");
  const opacity = Math.max(0.1, Math.min(0.7, Number(pref("opacity") || 38) / 100));
  const scale = Math.max(0.25, Math.min(1, Number(pref("scale") || 70) / 100));
  const gap = Math.max(0, Number(pref("gap") || 2));
  let seen = 0, dock = 0, rendered = 0, errors = 0;

  const icons = views("SBIconView");
  seen = icons.length;

  for (const icon of icons) {
    try {
      if (!isDockIcon(icon)) {
        removeReflection(icon);
        continue;
      }
      dock++;
      removeReflection(icon);
      if (!enabled) continue;

      const imageView = icon._iconImageView();
      if (!imageView) continue;
      const image = imageView.image();
      if (!image) continue;

      const f = imageView.frame();
      const h = f[3] * scale;
      const reflection = cls("UIImageView").alloc().initWithImage_(image);
      reflection.setTag_(TAG);
      reflection.setUserInteractionEnabled_(false);
      reflection.setContentMode_(imageView.contentMode());
      reflection.setClipsToBounds_(true);
      reflection.setFrame_([f[0], f[1] + f[3] + gap, f[2], h]);
      reflection.setTransform_([1, 0, 0, -1, 0, 0]);
      reflection.setAlpha_(opacity);
      icon.setClipsToBounds_(false);
      icon.addSubview_(reflection);
      rendered++;
    } catch (e) {
      errors++;
      log("Clear Dock Reflection: icon error", String(e));
    }
  }

  const stats = "SBIconView=" + seen + ", dock=" + dock + ", reflections=" + rendered + ", errors=" + errors;
  if (stats !== lastStats) {
    log("Clear Dock Reflection: " + stats);
    lastStats = stats;
  }
}

function apply() { refresh(); }
apply();
onPrefs(apply);
onSwitch(state => {
  active = state;
  apply();
});
every(3, apply);

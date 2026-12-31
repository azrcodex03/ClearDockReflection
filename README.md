# Clear Dock Reflection — Jinsb prototype 0.1.0

An experimental Jinsb tweak that creates a vertically mirrored, semi-transparent copy of Dock icon images.

## Status

**Prototype only — not yet device-tested.** The first implementation assumes that `UIImageView` icon views are direct children of `SBFloatingDockIconListView`. Some iPadOS builds use nested private view containers, so reflections may not appear on every device/build. A proper fade mask and robust icon-container discovery are still future work.

This tweak does not modify kernel memory or private kernel offsets. It uses Jinsb's SpringBoard JavaScript bridge.

## Files

- `source.json` — source metadata
- `tweaks/ClearDockReflection/package.json` — tweak metadata and preferences
- `tweaks/ClearDockReflection/tweak.js` — experimental implementation

## Preferences

- Enable reflections
- Reflection opacity (10–70%)
- Reflection height (25–100%)
- Gap below icon (0–12 points)

## Build as a Jinsb source

Use the `tools/make_source.py` script from the [Jinsb repository](https://github.com/34306/jinsb) to build the source package. Host the generated `public` directory (for example, with GitHub Pages), then add the published source URL in Jinsb.

## Compatibility

No compatibility claim is made for iPadOS 27.2 or any other specific build until tested on-device. Private UIKit/SpringBoard view hierarchies can change between releases.

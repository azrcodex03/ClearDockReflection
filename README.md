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

## Add this source to Jinsb

The generated Jinsb source is in `docs/`. To publish it with GitHub Pages:

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/docs**, then save.
4. After GitHub Pages finishes publishing, add this source URL in Jinsb:

`https://azrcodex03.github.io/ClearDockReflection/`

The source index is `docs/repo.json`; Jinsb resolves the package JSON beneath `docs/packages/`.

**Experimental:** this tweak is a prototype and has not been validated on a physical iPad running iPadOS 27.2. It may not detect every Dock icon view or render correctly. Back up your device and be prepared to disable/remove the tweak if SpringBoard becomes unstable.

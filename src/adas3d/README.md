# ADAS 3D experiment

Original generic electric fastback generated on the cloud computer with the upstream Sculta v0.5.1 WASM CLI (upstream source revision `6b63c235f32a2a57ebeb0b914f04cd6b4e669208`). The 132 modeled parts include body lofts, four cut wheel openings, glazing, wheels, brake calipers, alloy spokes, lamps and rear-view mirrors. The .glb is generated at build time and committed as a static file. Sculta is not shipped with the website or used at runtime; its upstream GPL-3.0-or-later license governs the tool. Three.js is bundled with its MIT notice.

Reproduce from repository root:

```sh
cd src/adas3d
npm ci
npm run model
npm run bundle
cd ../..
node src/build.mjs
python -m http.server 8080 --directory docs
```

The existing site builder still runs with Node built-ins only. Models download immediately on the home pages in all nine locales. Rendering is client-side WebGL 2; no external runtime dependencies, tracking, backend, or vehicle data. All 132 authored parts have watertight geometry in the Sculta strict build, and the renderer groups compatible opaque meshes into 9 material meshes. The approximately 24k triangles and capped 1.7 device pixel ratio keep frame work bounded, with offscreen/hidden rendering stopped. The studio and schematic perception modes, camera presets, keyboard arrow orbit, responsive touch controls, static poster fallback and reduced-motion behavior are provided.

The visualization is not a calibrated sensor-range simulation; the geometry and illustrative coverage sectors are synthetic. No proprietary vehicle CAD or real measurements are included.

Validation: local Linux Chromium with software WebGL, desktop 1440×1000 and mobile emulation 390×844, direct model request on page load, successful GLTF load, state and mode button selection, front/top/side and keyboard interactions, no JavaScript page errors, no mobile horizontal overflow. Actual phone hardware frame rate and Safari remain unverified. Separate branch only; do not merge without review.

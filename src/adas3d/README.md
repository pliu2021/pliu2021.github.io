# Neue Klasse iX3 — ADAS 3D experiment

Photo-derived reconstruction from the six exterior views supplied by the site owner, targeting BMW's published 4.782 m length, 1.895 m width, 1.635 m height, 2.897 m wheelbase ([BMW media information, 5 September 2025, p. 5](https://www.press.bmwgroup.com/united-kingdom/article/attachment/T0452406EN_GB/637336#page=5)). The photos are reference material only; none of them are committed, embedded, or served. This is independently modeled, not a factory CAD or photogrammetry asset.

## Refined exterior and surface treatments

The Sculta v0.5.1 strict WASM evaluation outputs nine individually watertight solids, with densely lofted sculpted body sections, boolean wheel wells, tinted glazing, roof, sills, and tires. In the Three.js detail-generation pass, the iX3 has contoured body-color wheel brows, a refined and bounded bumper surface/air curtains, separate projector optics and lighting signatures, depth-layered kidney grilles and roundels, three-dimensional wheel barrels, diamond-cut five double-spokes, brake discs and calipers, panel gaps, flush handles, charge hatch, realistic tinted transparent glass, roof and seat/headrest geometry, steering wheel, console and dash. The glass is translucent rather than solid black. Clearcoat and an original procedural HDR softbox environment produce paint and glazing reflections.

The original 574 authored components (182,826 source triangles) are consolidated by material and optimized using gltfpack meshopt compression, retaining 16-bit position precision, 12-bit normals and all sensor metadata. The browser renders the indexed, quantized buffers directly, retaining node transforms. Final GLB about 1.00 MB (978 KiB), 182,466 rendered triangles and 23 material meshes. No photos, paid model, textures, proprietary CAD, or cloud rendering service needed.

## Actual mounting locations and 3D signals

The sensor count and layout follow the owner-supplied descriptions. Vehicle axes are +X right, +Y up, -Z forward.

- **5 radar units:** four hidden short-range units facing outward at the bumper corners, one forward medium-range radar at the right front grille.
- **3 conventional cameras:** paired forward wide-angle and telephoto cameras in the upper windshield and rear wide-angle camera at the upper rear window.
- **4 ultra-wide fisheye cameras:** left/right outward-facing mirror cameras and center front grille/rear tailgate handle cameras.

All seven camera lenses are modeled physically. Lens positions are ray-projected onto the modeled surfaces; the radar mounts are represented behind the real bumper locations as described. The exact model-frame positions live in GLB extras. In perception mode the renderer reads these rather than repositioning emitters on the ground: the apex of every 3D radar curved lobe, rectangular camera frustum and ellipsoidal fisheye volume is precisely its model-space mounting point and orientation. The moving cross-sections expand from each mount independently. Click the three legend categories to isolate cameras, radar or fisheye; use front/rear/top/side, rotate, zoom or reset to the elevated 3D view. Display coverage parameters are schematic, not calibrated field-of-view, range, detection or BMW validation metrics.

## Reproduction

```sh
cd src/adas3d
npm ci
npm run model
npm run validate
npm run bundle
cd ../..
node src/build.mjs
python -m http.server 8080 --directory docs
```

Sculta is a build-only upstream tool (GPL-3.0-or-later). gltfpack and MeshoptDecoder optimize and decode the GLB; the static viewer uses Three.js with included MIT notice. The multilingual homepage outside this section is preserved. Direct GLB loading begins at homepage load. Render work pauses offscreen/hidden; reduced-motion, touch, keyboard orbit, poster fallback are retained. The model-validation script checks the exact 12 GLB mount origins and headings, 3D geometry, filters, motion and reduced motion. Linux Chromium desktop/mobile emulated views and interactions were exercised; actual iPhone/Safari hardware frame rate remains unverified. Separate experimental branch only.

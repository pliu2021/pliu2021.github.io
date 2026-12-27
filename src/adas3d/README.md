# Neue Klasse iX3 — ADAS 3D experiment

Photo-derived exterior reconstruction based on the six views provided by the site owner, with official dimensional targets of 4.782 m length, 1.895 m width, 1.635 m height, 2.897 m wheelbase ([BMW press information, 5 September 2025, p. 5](https://www.press.bmwgroup.com/united-kingdom/article/attachment/T0452406EN_GB/637336#page=5)). The images are reference material only; they are not packaged, committed, or served. Geometry is independently modeled, not a factory CAD asset.

The Sculta v0.5.1 strict WASM evaluation outputs nine individually watertight solid components (lofted body with boolean-cut wheel openings, glazing, roof, sills, four tires). An indexed Three.js GLB authoring pass adds the vertical kidney grille and inset chrome outlines, angular front lights, slanted rear lighting signatures, lower intakes/diffuser, panel gaps, flush handles, charge hatch, panoramic top and pillars, two-tone mirrors, machined wheels, brake/hub details, and camera optics. It groups the authored geometry by material: 314 parts, 86,692 triangles and 17 material meshes; about 1.81 MB before transport compression. The GLB contains the photo-derived mount coordinates for rendering and an independent sensor count.

## Sensors supplied by the site owner

- **5 radar units:** four short-range units facing out from each front/rear bumper corner and one forward medium-range radar at the right front grille (vehicle-relative right).
- **3 conventional cameras:** paired wide-angle and telephoto forward cameras at the upper windshield and a wide-angle rear camera at the upper rear window.
- **4 ultra-wide fisheye cameras:** outward on both mirrors, centre front grille and tailgate handle.

The seven camera lens locations are also modeled physically. Radar modules are shown as markers in perception mode rather than placed visibly outside the bumpers. The front/rear and side sector angles, dimensions, and animation are purely illustrative display parameters, not measured sensor specifications, calibrated extrinsics, actual detection ranges, or BMW validation data. No proprietary CAD or logs are used.

## Reproduction

```sh
cd src/adas3d
npm ci
npm run model
npm run bundle
cd ../..
node src/build.mjs
python -m http.server 8080 --directory docs
```

Sculta is used only during model generation under its upstream GPL-3.0-or-later license. The deployed GLB and JS are static, with no runtime Sculta dependency. Three.js is bundled with its MIT notice. The original multilingual homepage and site build remain unchanged outside the ADAS showcase. Models load immediately when opening a homepage, with a rendered poster as fallback. Studio mode offers orbit, zoom and front/rear/top/side views; perception mode displays independently animated sector overlays and the 3 + 5 + 4 legend. Render work is paused offscreen or hidden; reduced-motion and keyboard orbit are retained. The final model is approximate exterior visualization, not photogrammetry.

Validation is performed in Linux Chromium software WebGL and mobile emulation; physical Safari/iPhone frame rate remains unverified. Separate experimental branch only.
